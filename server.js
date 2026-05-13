const http = require("http");
const fs = require("fs");
const path = require("path");

const host = process.env.HOST || "0.0.0.0";
const port = Number(process.env.PORT || 5173);
const root = __dirname;
const dataDir = process.env.DATA_DIR || path.join(root, "data");
const leaderboardFile = process.env.LEADERBOARD_FILE || path.join(dataDir, "leaderboard.json");
const types = {
  ".html": "text/html;charset=utf-8",
  ".css": "text/css;charset=utf-8",
  ".js": "text/javascript;charset=utf-8",
  ".json": "application/json;charset=utf-8",
};

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json;charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 65536) {
        reject(new Error("Request body too large"));
        req.destroy();
      }
    });

    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });

    req.on("error", reject);
  });
}

function emptyStore() {
  return { players: {} };
}

function readStore() {
  try {
    return JSON.parse(fs.readFileSync(leaderboardFile, "utf8"));
  } catch {
    return emptyStore();
  }
}

function writeStore(store) {
  fs.mkdirSync(dataDir, { recursive: true });
  const tempFile = `${leaderboardFile}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(store, null, 2));
  fs.renameSync(tempFile, leaderboardFile);
}

function sanitizePlayerName(name) {
  const clean = String(name || "Guest")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[<>&"']/g, "")
    .slice(0, 16);
  return clean || "Guest";
}

function createPlayerStats() {
  return {
    attempts: 0,
    correct: 0,
    streak: 0,
    bestStreak: 0,
    leaks: {},
    updatedAt: null,
  };
}

function toLeaderboard(store) {
  return Object.entries(store.players || {})
    .map(([name, stats]) => ({
      name,
      attempts: stats.attempts || 0,
      correct: stats.correct || 0,
      accuracy: stats.attempts ? Math.round((stats.correct / stats.attempts) * 100) : 0,
      bestStreak: stats.bestStreak || 0,
      updatedAt: stats.updatedAt || null,
    }))
    .sort((a, b) => b.accuracy - a.accuracy || b.attempts - a.attempts || b.bestStreak - a.bestStreak)
    .slice(0, 20);
}

async function handleAttempt(req, res) {
  try {
    const body = await readJson(req);
    const player = sanitizePlayerName(body.player);
    const isCorrect = Boolean(body.correct);
    const leak = String(body.leak || "").trim().slice(0, 80);
    const store = readStore();

    store.players = store.players || {};
    const stats = store.players[player] || createPlayerStats();
    stats.attempts += 1;

    if (isCorrect) {
      stats.correct += 1;
      stats.streak += 1;
      stats.bestStreak = Math.max(stats.bestStreak, stats.streak);
    } else {
      stats.streak = 0;
      if (leak) stats.leaks[leak] = (stats.leaks[leak] || 0) + 1;
    }

    stats.updatedAt = new Date().toISOString();
    store.players[player] = stats;
    writeStore(store);
    sendJson(res, 200, { players: toLeaderboard(store) });
  } catch {
    sendJson(res, 400, { error: "Invalid attempt payload" });
  }
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${host}:${port}`);

  if (url.pathname === "/api/leaderboard" && req.method === "GET") {
    sendJson(res, 200, { players: toLeaderboard(readStore()) });
    return;
  }

  if (url.pathname === "/api/attempt" && req.method === "POST") {
    handleAttempt(req, res);
    return;
  }

  if (url.pathname.startsWith("/api/")) {
    sendJson(res, 404, { error: "Not found" });
    return;
  }

  const requested = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
  const filePath = path.normalize(path.join(root, requested));
  const relativePath = path.relative(root, filePath);

  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }

    res.writeHead(200, { "Content-Type": types[path.extname(filePath)] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(port, host, () => {
  const localHost = host === "0.0.0.0" ? "127.0.0.1" : host;
  console.log(`RiverMind AI running at http://${localHost}:${port}`);
});

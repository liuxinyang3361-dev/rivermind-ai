const scenarios = [
  {
    id: "btn-cbet-a72r",
    street: "flop",
    streetLabel: "翻牌",
    title: "BTN 单挑干燥 A 高牌面",
    stakes: "NL50 6-max",
    stack: "100bb",
    pot: "5.5bb",
    spr: "16.8",
    heroPosition: "BTN",
    heroHand: ["Ks", "Qs"],
    board: ["Ah", "7c", "2d"],
    prompt: "BB 过牌。你在 BTN 应该怎么做？",
    actionLine: "翻前 BTN open 2.5bb，BB 跟注。翻牌 A♥ 7♣ 2♦，BB check。",
    villains: [
      { pos: "BB", style: "VPIP 32 / PFR 12 / Fold CBet 58", stack: "100bb" },
    ],
    seats: {
      utg: { label: "UTG", detail: "弃牌" },
      hj: { label: "HJ", detail: "弃牌" },
      co: { label: "CO", detail: "弃牌" },
      btn: { label: "Hero BTN", detail: "K♠ Q♠", hero: true, active: true },
      sb: { label: "SB", detail: "弃牌" },
      bb: { label: "BB", detail: "跟注翻前" },
    },
    options: [
      "过牌控池",
      "下注 1/3 池",
      "下注满池",
      "超池下注 150%",
    ],
    correct: 1,
    answerTitle: "下注 1/3 池",
    logic:
      "这是范围优势很明显的牌面。BTN 有更多强 A 和高张组合，BB 有大量错过的宽防守牌。小尺度能用很低风险攻击空气牌，同时保留被 7x、小口袋和后门牌跟注的价值。满池会让对手继续范围变强，KQs 这种无摊牌价值但有后门潜力的牌不需要把底池做大。",
    tags: ["范围优势", "小尺度高频", "剥削过度弃牌"],
    leak: "A 高干燥牌面过度控池",
  },
  {
    id: "bb-defend-987ss",
    street: "flop",
    streetLabel: "翻牌",
    title: "BB 防守湿润连接牌面",
    stakes: "NL25 6-max",
    stack: "95bb",
    pot: "5bb",
    spr: "18",
    heroPosition: "BB",
    heroHand: ["9h", "8h"],
    board: ["9s", "8s", "7d"],
    prompt: "CO 持续下注 1/3 池。你在 BB 应该怎么做？",
    actionLine: "翻前 CO open 2.3bb，BB 跟注。翻牌 9♠ 8♠ 7♦，你 check，CO c-bet 1.7bb。",
    villains: [
      { pos: "CO", style: "VPIP 24 / PFR 19 / CBet 70", stack: "95bb" },
    ],
    seats: {
      utg: { label: "UTG", detail: "弃牌" },
      hj: { label: "HJ", detail: "弃牌" },
      co: { label: "CO", detail: "下注 1/3" },
      btn: { label: "BTN", detail: "弃牌" },
      sb: { label: "SB", detail: "弃牌" },
      bb: { label: "Hero BB", detail: "9♥ 8♥", hero: true, active: true },
    },
    options: [
      "弃牌",
      "跟注",
      "加注到 6.5bb",
      "全下",
    ],
    correct: 2,
    answerTitle: "加注到约 6.5bb",
    logic:
      "顶两对在这个动态牌面需要保护和取价值。CO 的小下注给了你很好的 check-raise 价格，目标是向 overpair、T9、同花听牌、顺子听牌收费。直接全下会赶走太多次强牌，跟注则让大量转牌压低你的权益。",
    tags: ["顶两对", "保护价值", "湿润牌面加注"],
    leak: "强牌湿润牌面慢打过多",
  },
  {
    id: "sb-3bet-aqs",
    street: "preflop",
    streetLabel: "翻前",
    title: "SB 面对 BTN open",
    stakes: "NL100 6-max",
    stack: "100bb",
    pot: "4bb",
    spr: "-",
    heroPosition: "SB",
    heroHand: ["As", "Qd"],
    board: [],
    prompt: "BTN open 2.5bb。你在 SB 应该怎么做？",
    actionLine: "前面弃牌，BTN open 2.5bb，轮到 SB。",
    villains: [
      { pos: "BTN", style: "VPIP 31 / PFR 25 / Fold to 3Bet 55", stack: "110bb" },
      { pos: "BB", style: "VPIP 28 / PFR 10", stack: "100bb" },
    ],
    seats: {
      utg: { label: "UTG", detail: "弃牌" },
      hj: { label: "HJ", detail: "弃牌" },
      co: { label: "CO", detail: "弃牌" },
      btn: { label: "BTN", detail: "open 2.5bb" },
      sb: { label: "Hero SB", detail: "A♠ Q♦", hero: true, active: true },
      bb: { label: "BB", detail: "待行动" },
    },
    options: [
      "弃牌",
      "跟注 2.5bb",
      "3bet 到 11bb",
      "全下 100bb",
    ],
    correct: 2,
    answerTitle: "3bet 到 10.5-11bb",
    logic:
      "AQo 在 SB 对 BTN 是标准价值 3bet。你阻断 AA、QQ、AK、AQ，面对宽 open 有直接弃牌收益，被跟注后也有高牌强度。冷跟会让 BB 进入多路底池，位置和实现率都差；100bb 全下则风险远大于收益。",
    tags: ["翻前 3bet", "阻断牌", "位置劣势"],
    leak: "SB 冷跟过多",
  },
  {
    id: "turn-barrel-overcard",
    street: "turn",
    streetLabel: "转牌",
    title: "转牌高张压制范围",
    stakes: "NL50 6-max",
    stack: "100bb",
    pot: "13bb",
    spr: "7.3",
    heroPosition: "CO",
    heroHand: ["Ac", "Kc"],
    board: ["Qd", "7s", "3c", "Ah"],
    prompt: "BTN 翻牌跟注，转牌你应该怎么做？",
    actionLine: "CO open，BTN call。翻牌 Q♦ 7♠ 3♣ 你下注 1/3，BTN call。转牌 A♥。",
    villains: [
      { pos: "BTN", style: "VPIP 26 / PFR 18 / Turn Fold 48", stack: "100bb" },
    ],
    seats: {
      utg: { label: "UTG", detail: "弃牌" },
      hj: { label: "HJ", detail: "弃牌" },
      co: { label: "Hero CO", detail: "A♣ K♣", hero: true, active: true },
      btn: { label: "BTN", detail: "跟注翻牌" },
      sb: { label: "SB", detail: "弃牌" },
      bb: { label: "BB", detail: "弃牌" },
    },
    options: [
      "过牌",
      "下注 1/4 池",
      "下注 70% 池",
      "全下",
    ],
    correct: 2,
    answerTitle: "下注约 70% 池",
    logic:
      "转牌 A 对你的范围帮助很大，同时 AK 已经变成顶对顶踢脚。较大尺度能向 Qx、A 较弱踢脚、带后门的跟注牌取价值，也让 7x/小口袋难受。1/4 池给了太好价格，过牌会错失价值和压制。",
    tags: ["转牌范围优势", "价值下注", "第二枪"],
    leak: "转牌强顶对下注过小",
  },
  {
    id: "river-bluff-catcher",
    street: "river",
    streetLabel: "河牌",
    title: "河牌抓诈唬边界",
    stakes: "NL25 6-max",
    stack: "120bb",
    pot: "42bb",
    spr: "1.9",
    heroPosition: "BB",
    heroHand: ["Kc", "Qd"],
    board: ["Kh", "9s", "5c", "2d", "9c"],
    prompt: "BTN 河牌下注 75% 池。你应该怎么做？",
    actionLine: "BTN open，BB call。翻牌 K♥ 9♠ 5♣ check-call。转牌 2♦ check-check。河牌 9♣，你 check，BTN bet 31.5bb。",
    villains: [
      { pos: "BTN", style: "VPIP 21 / PFR 18 / River Agg 1.2", stack: "120bb" },
    ],
    seats: {
      utg: { label: "UTG", detail: "弃牌" },
      hj: { label: "HJ", detail: "弃牌" },
      co: { label: "CO", detail: "弃牌" },
      btn: { label: "BTN", detail: "河牌 75%" },
      sb: { label: "SB", detail: "弃牌" },
      bb: { label: "Hero BB", detail: "K♣ Q♦", hero: true, active: true },
    },
    options: [
      "弃牌",
      "跟注",
      "加注到 95bb",
      "全下",
    ],
    correct: 0,
    answerTitle: "偏剥削弃牌",
    logic:
      "KQ 是不错的抓诈唬牌，但对手河牌激进度低，且这条线自然价值牌很多。你需要约 30% 的胜率才能跟注，面对低诈唬池子通常不够。加注更糟，因为能继续的范围更强。",
    tags: ["河牌纪律", "人群低诈唬", "底池赔率"],
    leak: "河牌 bluff catcher 过度跟注",
  },
  {
    id: "iso-limper-aks",
    street: "preflop",
    streetLabel: "翻前",
    title: "隔离松弱 limper",
    stakes: "NL10 6-max",
    stack: "130bb",
    pot: "2.5bb",
    spr: "-",
    heroPosition: "CO",
    heroHand: ["Ah", "Ks"],
    board: [],
    prompt: "HJ limp，轮到你在 CO。最佳行动？",
    actionLine: "UTG 弃牌，HJ limp 1bb，CO 持 A♥ K♠。",
    villains: [
      { pos: "HJ", style: "VPIP 48 / PFR 6 / Limp-call 72", stack: "130bb" },
    ],
    seats: {
      utg: { label: "UTG", detail: "弃牌" },
      hj: { label: "HJ", detail: "limp" },
      co: { label: "Hero CO", detail: "A♥ K♠", hero: true, active: true },
      btn: { label: "BTN", detail: "待行动" },
      sb: { label: "SB", detail: "待行动" },
      bb: { label: "BB", detail: "待行动" },
    },
    options: [
      "跟注 1bb",
      "加注到 3bb",
      "加注到 5bb",
      "全下 130bb",
    ],
    correct: 2,
    answerTitle: "隔离加注到约 5bb",
    logic:
      "面对松弱 limper，AKs 是强价值牌。3bb 往往给后位和盲位太好价格，容易形成多人底池；5bb 能让弱范围付出更高代价，同时保持他们用差牌跟注的空间。",
    tags: ["隔离加注", "价值扩大", "降低多人池"],
    leak: "面对 limper 加注过小",
  },
  {
    id: "monotone-flop-aa",
    street: "flop",
    streetLabel: "翻牌",
    title: "单色翻牌持无花 AA",
    stakes: "NL100 6-max",
    stack: "100bb",
    pot: "22bb",
    spr: "4",
    heroPosition: "SB",
    heroHand: ["Ad", "As"],
    board: ["Kh", "8h", "4h"],
    prompt: "3bet 底池单色牌面，BB check。你应该怎么做？",
    actionLine: "BTN open，SB 3bet，BB cold call，BTN fold。翻牌 K♥ 8♥ 4♥，BB check。",
    villains: [
      { pos: "BB", style: "VPIP 23 / PFR 16 / 3Bet Call 9", stack: "100bb" },
    ],
    seats: {
      utg: { label: "UTG", detail: "弃牌" },
      hj: { label: "HJ", detail: "弃牌" },
      co: { label: "CO", detail: "弃牌" },
      btn: { label: "BTN", detail: "弃牌" },
      sb: { label: "Hero SB", detail: "A♦ A♠", hero: true, active: true },
      bb: { label: "BB", detail: "cold call" },
    },
    options: [
      "过牌",
      "下注 1/4 池",
      "下注满池",
      "全下",
    ],
    correct: 1,
    answerTitle: "小注 1/4 池",
    logic:
      "AA 仍有价值和保护需求，但没有红桃阻断，不能把自己隔离到同花和强 K。小注能向 Kx、QQ/JJ 带红桃、A高红桃抽牌收费，同时控制被加注后的损失。",
    tags: ["单色牌面", "无花 overpair", "小尺度"],
    leak: "单色面 overpair 下注过猛",
  },
  {
    id: "turn-donk-paired-board",
    street: "turn",
    streetLabel: "转牌",
    title: "转牌公共对面被 donk",
    stakes: "NL25 6-max",
    stack: "100bb",
    pot: "15bb",
    spr: "6",
    heroPosition: "BTN",
    heroHand: ["Jd", "Jh"],
    board: ["Tc", "6s", "2d", "Ts"],
    prompt: "BB 转牌突然下注 80% 池，你怎么办？",
    actionLine: "BTN open，BB call。翻牌 T♣ 6♠ 2♦，BB check，你下注 1/3，BB call。转牌 T♠，BB donk 12bb。",
    villains: [
      { pos: "BB", style: "VPIP 35 / PFR 8 / Donk Turn 低频", stack: "100bb" },
    ],
    seats: {
      utg: { label: "UTG", detail: "弃牌" },
      hj: { label: "HJ", detail: "弃牌" },
      co: { label: "CO", detail: "弃牌" },
      btn: { label: "Hero BTN", detail: "J♦ J♥", hero: true, active: true },
      sb: { label: "SB", detail: "弃牌" },
      bb: { label: "BB", detail: "donk 80%" },
    },
    options: [
      "弃牌",
      "跟注",
      "加注到 36bb",
      "全下",
    ],
    correct: 0,
    answerTitle: "剥削性弃牌",
    logic:
      "理论上 JJ 可防守一部分，但对手池读非常关键：被动玩家转牌公共对面突然大注，价值密度很高。你的牌阻断不够，也缺少改良空间；跟注后河牌还会面对压力。",
    tags: ["被动玩家大 donk", "公共对面", "剥削弃牌"],
    leak: "不尊重低频强线",
  },
  {
    id: "nut-flush-draw-raise",
    street: "flop",
    streetLabel: "翻牌",
    title: "坚果同花听牌半诈唬",
    stakes: "NL50 6-max",
    stack: "105bb",
    pot: "7bb",
    spr: "14",
    heroPosition: "BTN",
    heroHand: ["As", "Ts"],
    board: ["Qs", "7s", "3d"],
    prompt: "CO c-bet 1/2 池。你在 BTN 怎么打？",
    actionLine: "CO open，BTN call。翻牌 Q♠ 7♠ 3♦，CO bet 3.5bb。",
    villains: [
      { pos: "CO", style: "VPIP 28 / PFR 22 / CBet 76 / Fold Raise 52", stack: "105bb" },
    ],
    seats: {
      utg: { label: "UTG", detail: "弃牌" },
      hj: { label: "HJ", detail: "弃牌" },
      co: { label: "CO", detail: "c-bet 1/2" },
      btn: { label: "Hero BTN", detail: "A♠ T♠", hero: true, active: true },
      sb: { label: "SB", detail: "弃牌" },
      bb: { label: "BB", detail: "弃牌" },
    },
    options: [
      "弃牌",
      "跟注",
      "加注到 11bb",
      "全下",
    ],
    correct: 2,
    answerTitle: "加注到约 11bb",
    logic:
      "坚果同花听牌带 A 高有很好的半诈唬属性：有弃牌收益，被跟注也有大量权益，还阻断对手坚果同花。只跟注当然可行，但面对高 c-bet 且 fold raise 偏高的对手，加注 EV 更高。",
    tags: ["半诈唬", "坚果听牌", "弃牌收益"],
    leak: "强听牌攻击不足",
  },
  {
    id: "river-thin-value",
    street: "river",
    streetLabel: "河牌",
    title: "河牌薄价值下注",
    stakes: "NL50 6-max",
    stack: "100bb",
    pot: "28bb",
    spr: "2.5",
    heroPosition: "CO",
    heroHand: ["Qh", "Qs"],
    board: ["Jc", "7d", "4s", "2h", "2c"],
    prompt: "BTN 连续跟注两枪，河牌过牌给你。最佳行动？",
    actionLine: "CO open，BTN call。翻牌 J♣ 7♦ 4♠ bet 1/3 call。转牌 2♥ bet 60% call。河牌 2♣，BTN check。",
    villains: [
      { pos: "BTN", style: "VPIP 39 / PFR 14 / WTSD 34", stack: "100bb" },
    ],
    seats: {
      utg: { label: "UTG", detail: "弃牌" },
      hj: { label: "HJ", detail: "弃牌" },
      co: { label: "Hero CO", detail: "Q♥ Q♠", hero: true, active: true },
      btn: { label: "BTN", detail: "check" },
      sb: { label: "SB", detail: "弃牌" },
      bb: { label: "BB", detail: "弃牌" },
    },
    options: [
      "过牌摊牌",
      "下注 35% 池",
      "下注满池",
      "全下",
    ],
    correct: 1,
    answerTitle: "下注约 35% 池",
    logic:
      "QQ 领先大量 Jx 和中等口袋，对跟注站要榨取薄价值。小尺度让差牌更容易哭跟；满池会把继续范围压缩到更强的 J、慢打葫芦或陷阱，降低价值。",
    tags: ["薄价值", "对跟注站小注", "河牌尺度"],
    leak: "河牌错过薄价值",
  },
  {
    id: "bb-vs-sb-limp",
    street: "preflop",
    streetLabel: "翻前",
    title: "BB 面对 SB limp",
    stakes: "NL25 6-max",
    stack: "100bb",
    pot: "2bb",
    spr: "-",
    heroPosition: "BB",
    heroHand: ["Kd", "9d"],
    board: [],
    prompt: "SB limp，你在 BB 怎么做？",
    actionLine: "前面弃牌，SB limp，轮到 BB。",
    villains: [
      { pos: "SB", style: "VPIP 42 / PFR 13 / Limp Fold 46", stack: "100bb" },
    ],
    seats: {
      utg: { label: "UTG", detail: "弃牌" },
      hj: { label: "HJ", detail: "弃牌" },
      co: { label: "CO", detail: "弃牌" },
      btn: { label: "BTN", detail: "弃牌" },
      sb: { label: "SB", detail: "limp" },
      bb: { label: "Hero BB", detail: "K♦ 9♦", hero: true, active: true },
    },
    options: [
      "过牌免费看",
      "加注到 3.5bb",
      "加注到 8bb",
      "弃牌",
    ],
    correct: 1,
    answerTitle: "加注到 3.5-4bb",
    logic:
      "K9s 在位置上对 SB limp 范围有足够优势。标准隔离可以直接拿下底池，也能让你用更强范围进入单挑。8bb 尺度过大，容易只被更强范围继续；弃牌不成立。",
    tags: ["盲注战", "位置优势", "隔离 limp"],
    leak: "BB 过牌放弃主动权",
  },
  {
    id: "turn-probe-missed-cbet",
    street: "turn",
    streetLabel: "转牌",
    title: "对手放弃持续下注后的 probe",
    stakes: "NL20 6-max",
    stack: "100bb",
    pot: "6bb",
    spr: "15.5",
    heroPosition: "BB",
    heroHand: ["6c", "5c"],
    board: ["Qh", "8d", "3s", "4c"],
    prompt: "翻牌双方过牌，转牌你怎么做？",
    actionLine: "BTN open，BB call。翻牌 Q♥ 8♦ 3♠ 双方过牌。转牌 4♣，轮到 BB。",
    villains: [
      { pos: "BTN", style: "VPIP 29 / PFR 24 / Flop Missed CBet Fold 51", stack: "100bb" },
    ],
    seats: {
      utg: { label: "UTG", detail: "弃牌" },
      hj: { label: "HJ", detail: "弃牌" },
      co: { label: "CO", detail: "弃牌" },
      btn: { label: "BTN", detail: "翻牌过牌" },
      sb: { label: "SB", detail: "弃牌" },
      bb: { label: "Hero BB", detail: "6♣ 5♣", hero: true, active: true },
    },
    options: [
      "过牌",
      "下注 2/3 池",
      "下注 2bb",
      "全下",
    ],
    correct: 1,
    answerTitle: "下注约 2/3 池",
    logic:
      "你有开放顺听牌和较低摊牌价值，对手翻牌过牌后上限下降。2/3 池能攻击 A高和小对子，同时被跟注仍有 8 张明显 outs。2bb 太小，弃牌收益不足。",
    tags: ["probe bet", "开放顺听牌", "上限下降"],
    leak: "错过 probe 半诈唬",
  },
];

const state = {
  filter: "all",
  order: [],
  index: 0,
  answered: false,
  activeScenario: null,
  player: "Guest",
  stats: loadStats(),
  sharedLeaderboard: [],
  sharedMode: false,
};

const els = {
  playerName: document.getElementById("playerName"),
  savePlayer: document.getElementById("savePlayer"),
  scenarioStreet: document.getElementById("scenarioStreet"),
  scenarioTitle: document.getElementById("scenarioTitle"),
  stakes: document.getElementById("stakes"),
  stackDepth: document.getElementById("stackDepth"),
  potSize: document.getElementById("potSize"),
  spr: document.getElementById("spr"),
  actionLine: document.getElementById("actionLine"),
  villainGrid: document.getElementById("villainGrid"),
  centerPot: document.getElementById("centerPot"),
  boardCards: document.getElementById("boardCards"),
  heroCards: document.getElementById("heroCards"),
  accuracy: document.getElementById("accuracy"),
  streak: document.getElementById("streak"),
  attempts: document.getElementById("attempts"),
  decisionPrompt: document.getElementById("decisionPrompt"),
  options: document.getElementById("options"),
  answerPanel: document.getElementById("answerPanel"),
  answerStatus: document.getElementById("answerStatus"),
  answerTitle: document.getElementById("answerTitle"),
  answerLogic: document.getElementById("answerLogic"),
  logicTags: document.getElementById("logicTags"),
  nextHand: document.getElementById("nextHand"),
  repeatMisses: document.getElementById("repeatMisses"),
  resetStats: document.getElementById("resetStats"),
  leaderboard: document.getElementById("leaderboard"),
  leakList: document.getElementById("leakList"),
  sharedStatus: document.getElementById("sharedStatus"),
  shareLink: document.getElementById("shareLink"),
  copyShare: document.getElementById("copyShare"),
  shareStatus: document.getElementById("shareStatus"),
  filters: document.querySelectorAll(".filter-button"),
};

function loadStats() {
  const fallback = { players: {}, currentPlayer: "Guest" };
  try {
    return JSON.parse(localStorage.getItem("rivermind-stats")) || fallback;
  } catch {
    return fallback;
  }
}

function saveStats() {
  localStorage.setItem("rivermind-stats", JSON.stringify(state.stats));
}

function initializeShareLink() {
  if (!els.shareLink) return;
  els.shareLink.value = typeof window !== "undefined" && window.location ? window.location.href : "";
  renderSharedStatus();
}

function renderSharedStatus() {
  if (!els.sharedStatus) return;
  if (state.sharedMode) {
    els.sharedStatus.textContent = "共享排行榜在线";
    els.sharedStatus.className = "online";
    return;
  }

  if (canUseSharedApi()) {
    els.sharedStatus.textContent = "本地训练服务";
    els.sharedStatus.className = "local";
  } else {
    els.sharedStatus.textContent = "单机练习";
    els.sharedStatus.className = "local";
  }
}

async function copyShareLink() {
  if (!els.shareLink) return;
  const link = els.shareLink.value;

  try {
    if (typeof navigator !== "undefined" && navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(link);
    } else {
      els.shareLink.select();
      document.execCommand("copy");
    }
    els.shareStatus.textContent = "已复制";
  } catch {
    els.shareStatus.textContent = "请手动复制";
  }

  setTimeout(() => {
    els.shareStatus.textContent = "";
  }, 1800);
}

function canUseSharedApi() {
  return (
    typeof window !== "undefined" &&
    window.location &&
    window.location.protocol !== "file:" &&
    typeof fetch === "function"
  );
}

async function loadSharedLeaderboard() {
  if (!canUseSharedApi()) return;

  try {
    const response = await fetch("/api/leaderboard");
    if (!response.ok) throw new Error("Leaderboard unavailable");
    const data = await response.json();
    state.sharedLeaderboard = data.players || [];
    state.sharedMode = true;
    renderSharedStatus();
    renderLeaderboard();
  } catch {
    state.sharedMode = false;
    renderSharedStatus();
    renderLeaderboard();
  }
}

async function submitSharedAttempt(scenario, isCorrect) {
  if (!canUseSharedApi()) return;

  try {
    const response = await fetch("/api/attempt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        player: state.player,
        scenarioId: scenario.id,
        street: scenario.street,
        correct: isCorrect,
        leak: isCorrect ? "" : scenario.leak,
      }),
    });
    if (!response.ok) throw new Error("Attempt rejected");
    const data = await response.json();
    state.sharedLeaderboard = data.players || [];
    state.sharedMode = true;
    renderSharedStatus();
    renderLeaderboard();
  } catch {
    state.sharedMode = false;
    renderSharedStatus();
    renderLeaderboard();
  }
}

function ensurePlayer(name) {
  const safeName = name.trim() || "Guest";
  if (!state.stats.players[safeName]) {
    state.stats.players[safeName] = {
      attempts: 0,
      correct: 0,
      streak: 0,
      bestStreak: 0,
      misses: [],
      leaks: {},
    };
  }
  state.player = safeName;
  state.stats.currentPlayer = safeName;
  els.playerName.value = safeName;
  saveStats();
}

function currentPlayerStats() {
  ensurePlayer(state.player);
  return state.stats.players[state.player];
}

function buildOrder() {
  const filtered = scenarios.filter((scenario) => state.filter === "all" || scenario.street === state.filter);
  state.order = filtered.map((scenario) => scenario.id).sort(() => Math.random() - 0.5);
  state.index = 0;
}

function getScenarioById(id) {
  return scenarios.find((scenario) => scenario.id === id);
}

function currentScenario() {
  if (!state.order.length) {
    buildOrder();
  }
  return getScenarioById(state.order[state.index]);
}

function renderScenario() {
  const scenario = currentScenario();
  state.activeScenario = scenario;
  state.answered = false;

  els.scenarioStreet.textContent = scenario.streetLabel;
  els.scenarioTitle.textContent = scenario.title;
  els.stakes.textContent = scenario.stakes;
  els.stackDepth.textContent = scenario.stack;
  els.potSize.textContent = scenario.pot;
  els.spr.textContent = scenario.spr;
  els.actionLine.textContent = scenario.actionLine;
  els.centerPot.textContent = scenario.pot;
  els.decisionPrompt.textContent = scenario.prompt;

  renderVillains(scenario.villains);
  renderSeats(scenario.seats);
  renderCards(els.boardCards, scenario.board, 5);
  renderCards(els.heroCards, scenario.heroHand, 2);
  renderOptions(scenario);
  renderStats();

  els.answerPanel.classList.add("hidden");
}

function renderVillains(villains) {
  els.villainGrid.innerHTML = villains
    .map(
      (villain) => `
        <div class="villain">
          <strong>${villain.pos}</strong>
          <div>
            <span>${villain.stack}</span>
            <p>${villain.style}</p>
          </div>
        </div>
      `,
    )
    .join("");
}

function renderSeats(seats) {
  ["utg", "hj", "co", "btn", "sb", "bb"].forEach((pos) => {
    const seat = document.getElementById(`seat-${pos}`);
    const data = seats[pos] || { label: pos.toUpperCase(), detail: "空位" };
    seat.className = `seat seat-${pos}${data.hero ? " hero" : ""}${data.active ? " active" : ""}`;
    seat.innerHTML = `<strong>${data.label}</strong><span>${data.detail}</span>`;
  });
}

function renderCards(container, cards, minSlots) {
  const padded = [...cards];
  while (padded.length < minSlots) padded.push("");
  container.innerHTML = padded.map(cardTemplate).join("");
}

function cardTemplate(card) {
  if (!card) return '<div class="card empty">?</div>';
  const rank = card.slice(0, -1);
  const suit = card.slice(-1);
  const suitMap = { s: "♠", h: "♥", d: "♦", c: "♣" };
  const isRed = suit === "h" || suit === "d";
  return `<div class="card ${isRed ? "red" : ""}">${rank.toUpperCase()}${suitMap[suit]}</div>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return entities[char];
  });
}

function renderOptions(scenario) {
  els.options.innerHTML = scenario.options
    .map(
      (option, index) => `
        <button class="option-button" data-index="${index}" type="button">
          <span class="option-key">${index + 1}</span>
          <span>${option}</span>
        </button>
      `,
    )
    .join("");

  els.options.querySelectorAll(".option-button").forEach((button) => {
    button.addEventListener("click", () => handleAnswer(Number(button.dataset.index)));
  });
}

function handleAnswer(choice) {
  if (state.answered) return;
  const scenario = state.activeScenario;
  const playerStats = currentPlayerStats();
  const isCorrect = choice === scenario.correct;

  state.answered = true;
  playerStats.attempts += 1;
  if (isCorrect) {
    playerStats.correct += 1;
    playerStats.streak += 1;
    playerStats.bestStreak = Math.max(playerStats.bestStreak, playerStats.streak);
    playerStats.misses = playerStats.misses.filter((id) => id !== scenario.id);
  } else {
    playerStats.streak = 0;
    if (!playerStats.misses.includes(scenario.id)) playerStats.misses.push(scenario.id);
    playerStats.leaks[scenario.leak] = (playerStats.leaks[scenario.leak] || 0) + 1;
  }

  saveStats();
  revealAnswer(choice, isCorrect);
  renderStats();
  submitSharedAttempt(scenario, isCorrect);
}

function revealAnswer(choice, isCorrect) {
  const scenario = state.activeScenario;
  const buttons = els.options.querySelectorAll(".option-button");
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === scenario.correct) button.classList.add("correct");
    if (index === choice && !isCorrect) button.classList.add("wrong");
  });

  els.answerStatus.textContent = isCorrect ? "选择正确" : `本手推荐：${scenario.options[scenario.correct]}`;
  els.answerStatus.style.color = isCorrect ? "var(--green)" : "var(--red)";
  els.answerTitle.textContent = scenario.answerTitle;
  els.answerLogic.textContent = scenario.logic;
  els.logicTags.innerHTML = scenario.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
  els.answerPanel.classList.remove("hidden");
}

function renderStats() {
  const playerStats = currentPlayerStats();
  const accuracy = playerStats.attempts ? Math.round((playerStats.correct / playerStats.attempts) * 100) : 0;
  els.accuracy.textContent = `${accuracy}%`;
  els.streak.textContent = playerStats.streak;
  els.attempts.textContent = playerStats.attempts;
  renderLeaderboard();
  renderLeaks();
}

function renderLeaderboard() {
  if (state.sharedMode) {
    const sharedEntries = state.sharedLeaderboard.slice(0, 5);
    els.leaderboard.innerHTML = sharedEntries.length
      ? sharedEntries
          .map((entry) => `<li>${escapeHtml(entry.name)}：${entry.accuracy}% / ${entry.attempts} 手 / 最长连对 ${entry.bestStreak} / 共享</li>`)
          .join("")
      : "<li>共享排行榜暂无记录</li>";
    return;
  }

  const entries = Object.entries(state.stats.players)
    .map(([name, stats]) => ({
      name,
      accuracy: stats.attempts ? Math.round((stats.correct / stats.attempts) * 100) : 0,
      attempts: stats.attempts,
      bestStreak: stats.bestStreak,
    }))
    .sort((a, b) => b.accuracy - a.accuracy || b.attempts - a.attempts || b.bestStreak - a.bestStreak)
    .slice(0, 5);

  els.leaderboard.innerHTML = entries.length
    ? entries.map((entry) => `<li>${escapeHtml(entry.name)}：${entry.accuracy}% / ${entry.attempts} 手 / 最长连对 ${entry.bestStreak}</li>`).join("")
    : "<li>暂无记录</li>";
}

function renderLeaks() {
  const playerStats = currentPlayerStats();
  const leaks = Object.entries(playerStats.leaks)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  els.leakList.innerHTML = leaks.length
    ? leaks.map(([name, count]) => `<span class="tag">${name} × ${count}</span>`).join("")
    : '<span class="tag">还没有明显薄弱点</span>';
}

function nextScenario() {
  if (!state.order.length) buildOrder();
  state.index += 1;
  if (state.index >= state.order.length) {
    buildOrder();
  }
  renderScenario();
}

function repeatMisses() {
  const misses = currentPlayerStats().misses.filter((id) => {
    const scenario = getScenarioById(id);
    return scenario && (state.filter === "all" || scenario.street === state.filter);
  });
  if (!misses.length) return;
  state.order = misses.sort(() => Math.random() - 0.5);
  state.index = 0;
  renderScenario();
}

function resetStats() {
  state.stats.players[state.player] = {
    attempts: 0,
    correct: 0,
    streak: 0,
    bestStreak: 0,
    misses: [],
    leaks: {},
  };
  saveStats();
  renderStats();
}

els.savePlayer.addEventListener("click", () => {
  ensurePlayer(els.playerName.value);
  renderStats();
});

els.playerName.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    ensurePlayer(els.playerName.value);
    renderStats();
  }
});

els.nextHand.addEventListener("click", nextScenario);
els.repeatMisses.addEventListener("click", repeatMisses);
els.resetStats.addEventListener("click", resetStats);
if (els.copyShare) {
  els.copyShare.addEventListener("click", copyShareLink);
}

els.filters.forEach((button) => {
  button.addEventListener("click", () => {
    els.filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    state.filter = button.dataset.filter;
    buildOrder();
    renderScenario();
  });
});

document.addEventListener("keydown", (event) => {
  const numericChoice = Number(event.key);
  if (numericChoice >= 1 && numericChoice <= 4 && !state.answered) {
    handleAnswer(numericChoice - 1);
  }
  if (event.key === "Enter" && state.answered) {
    nextScenario();
  }
});

ensurePlayer(state.stats.currentPlayer || "Guest");
initializeShareLink();
buildOrder();
renderScenario();
loadSharedLeaderboard();

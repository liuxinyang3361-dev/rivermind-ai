const fs = require("fs");
const vm = require("vm");

class ClassList {
  constructor(initial = "") {
    this.values = new Set(initial.split(/\s+/).filter(Boolean));
  }

  add(...names) {
    names.forEach((name) => this.values.add(name));
  }

  remove(...names) {
    names.forEach((name) => this.values.delete(name));
  }

  contains(name) {
    return this.values.has(name);
  }

  toString() {
    return [...this.values].join(" ");
  }
}

class Element {
  constructor(id = "") {
    this.id = id;
    this.dataset = {};
    this.style = {};
    this.children = [];
    this.listeners = {};
    this.disabled = false;
    this._className = "";
    this.classList = new ClassList();
    this._innerHTML = "";
    this.textContent = "";
    this.value = "";
  }

  set className(value) {
    this._className = value;
    this.classList = new ClassList(value);
  }

  get className() {
    return this._className;
  }

  set innerHTML(value) {
    this._innerHTML = value;
    this.children = [];
    const matches = [...value.matchAll(/data-index="(\d+)"/g)];
    matches.forEach((match) => {
      const child = new Element();
      child.className = "option-button";
      child.dataset.index = match[1];
      this.children.push(child);
    });
  }

  get innerHTML() {
    return this._innerHTML;
  }

  addEventListener(type, handler) {
    this.listeners[type] = this.listeners[type] || [];
    this.listeners[type].push(handler);
  }

  querySelectorAll(selector) {
    if (selector === ".option-button") return this.children;
    return [];
  }
}

const elements = new Map();
const filterButtons = ["all", "preflop", "flop", "turn", "river"].map((filter) => {
  const button = new Element();
  button.className = filter === "all" ? "filter-button active" : "filter-button";
  button.dataset.filter = filter;
  return button;
});

const localStorage = {
  store: {},
  getItem(key) {
    return this.store[key] || null;
  },
  setItem(key, value) {
    this.store[key] = value;
  },
};

const document = {
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, new Element(id));
    return elements.get(id);
  },
  querySelectorAll(selector) {
    if (selector === ".filter-button") return filterButtons;
    return [];
  },
  addEventListener() {},
};

const context = {
  document,
  localStorage,
  console,
  URL,
  Math,
};

vm.createContext(context);
vm.runInContext(fs.readFileSync("app.js", "utf8"), context);

const options = elements.get("options");
if (!options || options.children.length !== 4) {
  throw new Error("Expected four answer options after initial render.");
}

options.children[0].listeners.click[0]();

const answerPanel = elements.get("answerPanel");
if (answerPanel.classList.contains("hidden")) {
  throw new Error("Expected answer panel to be visible after choosing an option.");
}

console.log("Smoke test passed");

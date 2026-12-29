(() => {
const BASE_SERVES = 2;
const GROUPS = window.FODMAP_GROUPS;
const FM = window.FODMAP;
const STAPLES = new Set(window.STAPLES);
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const slug = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// ── Prepare recipes: work out FODMAP groups from the ingredient amounts ──
function assess(q, u, name) {
  const f = FM[name];
  if (!f || f.lim === undefined) return null;
  if (f.lim === 0) return { level: "hi", groups: f.g };
  if (q == null || (f.u || "") !== u) return null;
  const per = q / BASE_SERVES;
  if (per > f.lim + 1e-9) return { level: "hi", groups: f.g, per, lim: f.lim, u };
  if (per >= f.lim * 0.75) return { level: "lim", groups: f.g, per, lim: f.lim, u };
  return { level: "ok", per, lim: f.lim, u };
}

const RECIPES = window.RECIPES.map(r => {
  const groups = new Set();
  const ing = r.i.map(([q, u, n, x]) => {
    const a = assess(q, u, n);
    if (a && a.level === "hi") a.groups.forEach(g => groups.add(g));
    return { q, u, n, x, a };
  });
  return {
    id: slug(r.n), name: r.n, cuisine: r.c, meal: r.m, time: r.t, vegan: !!r.v,
    ing, steps: r.s, tip: r.tip || "", groups: [...groups].sort(),
    names: new Set(ing.map(i => i.n)),
    text: (r.n + " " + r.c + " " + r.m).toLowerCase(),
  };
});
const byId = Object.fromEntries(RECIPES.map(r => [r.id, r]));

// Ingredient index for the pickers
const ingCount = new Map();
RECIPES.forEach(r => r.names.forEach(n => { if (!STAPLES.has(n)) ingCount.set(n, (ingCount.get(n) || 0) + 1); }));
const ALL_ING = [...ingCount.keys()].sort();

// ── State, kept in the URL hash so links are shareable ──
const state = { q: "", inc: [], exc: [], match: "all", phase: "elim", tol: [], meal: "", cuisine: "", vegan: false, r: "", view: "grid" };
const MEALS = ["Breakfast", "Lunch", "Dinner", "Snack", "Dessert"];

function readHash() {
  const p = new URLSearchParams(location.hash.slice(1));
  state.q = p.get("q") || "";
  state.inc = (p.get("inc") || "").split("|").filter(n => ingCount.has(n));
  state.exc = (p.get("exc") || "").split("|").filter(n => ingCount.has(n));
  state.match = p.get("match") === "any" ? "any" : "all";
  state.phase = ["elim", "custom", "all"].includes(p.get("phase")) ? p.get("phase") : "elim";
  state.tol = (p.get("tol") || "").split("|").filter(g => GROUPS.includes(g));
  state.meal = p.get("meal") || "";
  state.cuisine = p.get("cuisine") || "";
  state.vegan = p.get("vegan") === "1";
  state.r = p.get("r") || "";
  state.view = p.get("view") === "board" ? "board" : "grid";
}
function writeHash() {
  const p = new URLSearchParams();
  if (state.q) p.set("q", state.q);
  if (state.inc.length) p.set("inc", state.inc.join("|"));
  if (state.exc.length) p.set("exc", state.exc.join("|"));
  if (state.match !== "all") p.set("match", state.match);
  if (state.phase !== "elim") p.set("phase", state.phase);
  if (state.phase === "custom" && state.tol.length) p.set("tol", state.tol.join("|"));
  if (state.meal) p.set("meal", state.meal);
  if (state.cuisine) p.set("cuisine", state.cuisine);
  if (state.vegan) p.set("vegan", "1");
  if (state.view !== "grid") p.set("view", state.view);
  if (state.r) p.set("r", state.r);
  const h = p.toString();
  history.replaceState(null, "", h ? "#" + h : location.pathname + location.search);
}

// ── Filtering ──
function phaseOk(r) {
  if (state.phase === "all") return true;
  if (state.phase === "elim") return r.groups.length === 0;
  return r.groups.every(g => state.tol.includes(g));
}
function filtered() {
  const q = state.q.trim().toLowerCase();
  return RECIPES.filter(r => {
    if (!phaseOk(r)) return false;
    if (state.vegan && !r.vegan) return false;
    if (state.meal && r.meal !== state.meal) return false;
    if (state.cuisine && r.cuisine !== state.cuisine) return false;
    if (state.exc.some(n => r.names.has(n))) return false;
    if (state.inc.length) {
      const hits = state.inc.filter(n => r.names.has(n)).length;
      if (state.match === "all" ? hits < state.inc.length : hits === 0) return false;
    }
    if (q && !r.text.includes(q) && ![...r.names].some(n => n.includes(q))) return false;
    return true;
  }).sort((a, b) => {
    if (state.inc.length) {
      const d = state.inc.filter(n => b.names.has(n)).length - state.inc.filter(n => a.names.has(n)).length;
      if (d) return d;
    }
    return a.name.localeCompare(b.name);
  });
}

// ── Rendering ──
function badges(r) {
  let h = `<span class="badge veg">${r.vegan ? "Vegan" : "Vegetarian"}</span>`;
  h += r.groups.length
    ? `<span class="badge hi" title="Contains higher-FODMAP amounts">Contains: ${r.groups.join(", ")}</span>`
    : `<span class="badge ok">Elimination-safe</span>`;
  return h;
}
function card(r, showMeal = true) {
  const hits = state.inc.filter(n => r.names.has(n));
  return `<button class="card" data-id="${r.id}">
    <h3>${esc(r.name)}</h3>
    <p class="meta">${esc(r.cuisine)}${showMeal ? " · " + esc(r.meal) : ""} · ${r.time} min</p>
    <div class="badges">${badges(r)}</div>
    ${hits.length ? `<div class="hits">✓ ${hits.map(esc).join(", ")}</div>` : ""}
  </button>`;
}
function render() {
  const list = filtered();
  const grid = $("#grid");
  $("#count").textContent = `${list.length} of ${RECIPES.length} recipes`;
  if (!list.length) {
    grid.className = "grid";
    grid.innerHTML = `<p class="empty">No recipes match. Try removing a filter.</p>`;
  } else if (state.view === "board") {
    grid.className = "board";
    const cols = state.meal ? [state.meal] : MEALS;
    grid.innerHTML = cols.map(m => {
      const items = list.filter(r => r.meal === m);
      return `<div class="col"><h2>${m}<span>${items.length}</span></h2>
        ${items.length ? items.map(r => card(r, false)).join("") : `<p class="none">Nothing matches</p>`}</div>`;
    }).join("");
  } else {
    grid.className = "grid";
    grid.innerHTML = list.map(r => card(r)).join("");
  }
  writeHash();
}

// ── Ingredient pickers ──
function setupPicker(el) {
  const kind = el.dataset.kind;
  const input = el.querySelector("input[type=text]");
  const ul = el.querySelector(".suggest");
  let items = [], active = 0;

  const show = () => {
    const t = input.value.trim().toLowerCase();
    const taken = new Set([...state.inc, ...state.exc]);
    items = ALL_ING.filter(n => !taken.has(n) && (!t || n.includes(t)))
      .sort((a, b) => (b.startsWith(t) - a.startsWith(t)) || ingCount.get(b) - ingCount.get(a))
      .slice(0, 40);
    active = 0;
    ul.innerHTML = items.map((n, i) => `<li data-i="${i}" class="${i === 0 ? "active" : ""}">${esc(n)}<small>${ingCount.get(n)}</small></li>`).join("");
    ul.hidden = !items.length;
  };
  const pick = n => { state[kind].push(n); input.value = ""; ul.hidden = true; drawChips(); render(); input.focus(); };

  input.addEventListener("focus", show);
  input.addEventListener("input", show);
  input.addEventListener("blur", () => setTimeout(() => (ul.hidden = true), 150));
  input.addEventListener("keydown", e => {
    if (ul.hidden) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      active = (active + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      [...ul.children].forEach((li, i) => li.classList.toggle("active", i === active));
      ul.children[active].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && items[active]) { e.preventDefault(); pick(items[active]); }
    else if (e.key === "Escape") ul.hidden = true;
  });
  ul.addEventListener("mousedown", e => { const li = e.target.closest("li"); if (li) { e.preventDefault(); pick(items[+li.dataset.i]); } });
  el.querySelector(".chips").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    state[kind] = state[kind].filter(n => n !== b.dataset.n); drawChips(); render();
  });
}
function drawChips() {
  document.querySelectorAll(".picker").forEach(el => {
    el.querySelector(".chips").innerHTML = state[el.dataset.kind].map(n =>
      `<span class="chip">${esc(n)}<button data-n="${esc(n)}" aria-label="Remove ${esc(n)}">×</button></span>`).join("");
  });
}

// ── Quantity formatting ──
const FRAC = { 0.25: "¼", 0.5: "½", 0.75: "¾" };
const PLURAL_UNITS = ["stalk", "slice", "sheet", "sprig", "handful", "pod", "stick", "piece", "clove"];
function frac(v) {
  let r = Math.round(v * 4) / 4; if (r === 0) r = 0.25;
  const w = Math.floor(r), f = r - w;
  return { r, s: (w ? w : "") + (FRAC[f] || "") || "0" };
}
function plural(n) {
  if (/(s|\)|fruit|anise)$/.test(n)) return n;
  if (/chilli$/.test(n)) return n + "es";
  if (/o$/.test(n)) return n + "es";
  return n + "s";
}
function amount(q, u, scale) {
  const v = q * scale;
  if (u === "g" || u === "ml") {
    const r = v >= 50 ? Math.round(v / 5) * 5 : Math.max(1, Math.round(v));
    return { text: u === "ml" && r >= 1000 ? `${+(r / 1000).toFixed(2)} litre` : `${r} ${u}`, many: false };
  }
  const { r, s } = frac(v);
  let unit = u;
  if (r > 1 && PLURAL_UNITS.includes(u)) unit = u + "s";
  if (r > 1 && u === "pinch") unit = "pinches";
  return { text: unit ? `${s} ${unit}` : s, many: r > 1, bare: !u };
}
function ingLine(i, scale) {
  if (i.q == null) return `${esc(i.n)}${i.x ? ", " + esc(i.x) : ""}`;
  const a = amount(i.q, i.u, scale);
  const name = a.bare && a.many ? plural(i.n) : i.n;
  return `${a.text} ${esc(name)}${i.x ? ", " + esc(i.x) : ""}`;
}
function perServe(a) {
  const fmt = v => a.u === "g" || a.u === "ml" ? `${Math.round(v)} ${a.u}` : `${frac(v).s}${a.u ? " " + a.u : ""}`;
  return `${fmt(a.per)} per serve (limit ≈ ${fmt(a.lim)})`;
}

// ── Recipe dialog ──
const dlg = $("#dlg");
let current = null, serves = BASE_SERVES;
function openRecipe(id) {
  const r = byId[id]; if (!r) return;
  current = r; serves = BASE_SERVES; state.r = id; writeHash();
  $("#dName").textContent = r.name;
  $("#dMeta").textContent = `${r.cuisine} · ${r.meal} · ${r.time} min`;
  $("#dBadges").innerHTML = badges(r);
  $("#dSteps").innerHTML = r.steps.map(s => `<li>${esc(s)}</li>`).join("");
  $("#dTip").textContent = r.tip;
  const notes = [...new Set(r.ing.map(i => i.n))].filter(n => FM[n] && FM[n].note).map(n => `<li><b>${esc(n)}:</b> ${esc(FM[n].note)}</li>`);
  $("#dNotes").innerHTML = notes.join("");
  $("#dNotesWrap").hidden = !notes.length;
  drawServes(); drawIng();
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
function drawServes() {
  $("#dServes").innerHTML = [1, 2, 3, 4].map(n =>
    `<label><input type="radio" name="serves" value="${n}" ${n === serves ? "checked" : ""}><b>${n}</b></label>`).join("");
}
function drawIng() {
  const scale = serves / BASE_SERVES;
  $("#dIng").innerHTML = current.ing.map(i => {
    let tag = "";
    if (i.a && i.a.level === "hi") tag = `<span class="fm hi" title="${i.a.per != null ? esc(perServe(i.a)) : "High FODMAP"}">High: ${i.a.groups.join(", ")}</span>`;
    else if (i.a && i.a.level === "lim") tag = `<span class="fm lim">${esc(perServe(i.a))}</span>`;
    return `<li>${ingLine(i, scale)}${tag}</li>`;
  }).join("");
}
$("#dServes").addEventListener("change", e => { serves = +e.target.value; drawIng(); });
dlg.addEventListener("close", () => { state.r = ""; writeHash(); });
dlg.querySelector(".close").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
$("#dShare").addEventListener("click", async () => {
  const url = location.origin + location.pathname + "#r=" + current.id;
  try { await navigator.clipboard.writeText(url); $("#dShare").textContent = "Link copied!"; }
  catch { prompt("Copy this link:", url); }
  setTimeout(() => ($("#dShare").textContent = "Copy link to this recipe"), 2000);
});
$("#grid").addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openRecipe(c.dataset.id); });

// ── Wire up the filters ──
function syncControls() {
  $("#q").value = state.q;
  document.querySelector(`input[name=match][value=${state.match}]`).checked = true;
  document.querySelector(`input[name=phase][value=${state.phase}]`).checked = true;
  $("#tolerate").hidden = state.phase !== "custom";
  document.querySelectorAll("#tolGroups input").forEach(c => (c.checked = state.tol.includes(c.value)));
  document.querySelector(`input[name=view][value=${state.view}]`).checked = true;
  $("#meal").value = state.meal; $("#cuisine").value = state.cuisine; $("#vegan").checked = state.vegan;
  drawChips();
}
function init() {
  $("#meal").innerHTML += MEALS.filter(m => RECIPES.some(r => r.meal === m)).map(m => `<option>${m}</option>`).join("");
  document.querySelectorAll("input[name=view]").forEach(r => r.addEventListener("change", e => { state.view = e.target.value; render(); }));
  $("#cuisine").innerHTML += [...new Set(RECIPES.map(r => r.cuisine))].sort().map(c => `<option>${esc(c)}</option>`).join("");
  $("#tolGroups").innerHTML = GROUPS.map(g => `<label><input type="checkbox" value="${g}"> ${g}</label>`).join("");

  document.querySelectorAll(".picker").forEach(setupPicker);
  $("#q").addEventListener("input", e => { state.q = e.target.value; render(); });
  document.querySelectorAll("input[name=match]").forEach(r => r.addEventListener("change", e => { state.match = e.target.value; render(); }));
  document.querySelectorAll("input[name=phase]").forEach(r => r.addEventListener("change", e => {
    state.phase = e.target.value; $("#tolerate").hidden = state.phase !== "custom"; render();
  }));
  $("#tolGroups").addEventListener("change", () => {
    state.tol = [...document.querySelectorAll("#tolGroups input:checked")].map(c => c.value); render();
  });
  $("#meal").addEventListener("change", e => { state.meal = e.target.value; render(); });
  $("#cuisine").addEventListener("change", e => { state.cuisine = e.target.value; render(); });
  $("#vegan").addEventListener("change", e => { state.vegan = e.target.checked; render(); });
  $("#clear").addEventListener("click", () => {
    Object.assign(state, { q: "", inc: [], exc: [], match: "all", phase: "elim", tol: [], meal: "", cuisine: "", vegan: false });
    syncControls(); render();
  });

  readHash(); syncControls(); render();
  if (state.r) openRecipe(state.r);
}
init();
})();

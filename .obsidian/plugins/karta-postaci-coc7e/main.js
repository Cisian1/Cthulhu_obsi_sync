var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// main.ts
var main_exports = {};
__export(main_exports, {
  default: () => KartaPostaciPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");
var LANG = "coc7-karta";
var CHAR_KEYS = ["SIL", "KON", "WLK", "ZRC", "WYG", "INT", "MOC", "WYK"];
function defaultData() {
  const stats = {};
  CHAR_KEYS.forEach((k) => stats[k] = 50);
  return {
    name: "Nowa posta\u0107",
    kind: "enemy",
    stats,
    mov: 8,
    luck: 50,
    hpManual: null,
    mpManual: null,
    buildManual: null,
    dbManual: null,
    skills: [],
    attacksPerRound: 1,
    weapons: [],
    armor: { value: 0, desc: "" }
  };
}
function escapeHtml(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[c];
  });
}
function buildDbTable(sum) {
  if (sum <= 64)
    return { db: "-2", build: -2 };
  if (sum <= 84)
    return { db: "-1", build: -1 };
  if (sum <= 124)
    return { db: "0", build: 0 };
  if (sum <= 164)
    return { db: "+1D4", build: 1 };
  if (sum <= 204)
    return { db: "+1D6", build: 2 };
  if (sum <= 284)
    return { db: "+2D6", build: 3 };
  if (sum <= 364)
    return { db: "+3D6", build: 4 };
  if (sum <= 444)
    return { db: "+4D6", build: 5 };
  const extra = Math.ceil((sum - 444) / 80);
  return { db: "+" + (4 + extra) + "D6", build: 5 + extra };
}
var StatblockWidget = class {
  constructor(plugin, source, el, ctx) {
    this.plugin = plugin;
    this.ctx = ctx;
    this.el = el;
    let parsed = null;
    const trimmed = (source || "").trim();
    if (trimmed) {
      try {
        parsed = JSON.parse(trimmed);
      } catch (e) {
        parsed = null;
      }
    }
    this.data = parsed && parsed.stats ? Object.assign(defaultData(), parsed) : defaultData();
    CHAR_KEYS.forEach((k) => {
      if (typeof this.data.stats[k] !== "number")
        this.data.stats[k] = 50;
    });
    if (!Array.isArray(this.data.skills))
      this.data.skills = [];
    if (!Array.isArray(this.data.weapons))
      this.data.weapons = [];
    if (!this.data.armor)
      this.data.armor = { value: 0, desc: "" };
  }
  async persist(rerender = false) {
    const info = this.ctx.getSectionInfo(this.el);
    if (!info)
      return;
    const file = this.plugin.app.vault.getAbstractFileByPath(this.ctx.sourcePath);
    if (!(file instanceof import_obsidian.TFile))
      return;
    const content = await this.plugin.app.vault.read(file);
    const lines = content.split("\n");
    const jsonText = JSON.stringify(this.data, null, 2);
    const newLines = [...lines.slice(0, info.lineStart + 1), ...jsonText.split("\n"), ...lines.slice(info.lineEnd)];
    await this.plugin.app.vault.modify(file, newLines.join("\n"));
    if (rerender)
      this.render();
  }
  render() {
    const d = this.data;
    const sum = d.stats.SIL + d.stats.WLK;
    const auto = buildDbTable(sum);
    const hpAuto = Math.floor((d.stats.KON + d.stats.WLK) / 10);
    const mpAuto = Math.floor(d.stats.MOC / 5);
    const hp = d.hpManual !== null && d.hpManual !== void 0 ? d.hpManual : hpAuto;
    const mp = d.mpManual !== null && d.mpManual !== void 0 ? d.mpManual : mpAuto;
    const build = d.buildManual !== null && d.buildManual !== void 0 ? d.buildManual : auto.build;
    const db = d.dbManual !== null && d.dbManual !== void 0 ? d.dbManual : auto.db;
    const accent = d.kind === "ally" ? "var(--c-ally)" : d.kind === "neutral" ? "var(--c-neutral)" : "var(--c-enemy)";
    const el = this.el;
    el.empty();
    el.addClass("coc7-card-widget");
    el.innerHTML = `
      <div class="coc7-card-header" style="--accent-c:${accent}; border-bottom-color:${accent};">
        <input type="text" id="fName" value="${escapeHtml(d.name)}" placeholder="Imi\u0119 / nazwa">
        <select id="fKind">
          <option value="enemy" ${d.kind === "enemy" ? "selected" : ""}>Przeciwnik</option>
          <option value="ally" ${d.kind === "ally" ? "selected" : ""}>Sojusznik</option>
          <option value="neutral" ${d.kind === "neutral" ? "selected" : ""}>Neutralny</option>
        </select>
      </div>

      <div class="coc7-section"><div class="coc7-section-title">Charakterystyki</div><div class="coc7-stat-grid" id="charGrid"></div></div>

      <div class="coc7-section"><div class="coc7-section-title">Ruch, krzepa, wytrzyma\u0142o\u015B\u0107, magia, szcz\u0119\u015Bcie</div>
        <div class="coc7-stat-grid coc7-derived-grid" id="derivedGrid"></div>
      </div>

      <div class="coc7-section"><div class="coc7-section-title">Umiej\u0119tno\u015Bci</div>
        <div class="coc7-skills" id="skillsWrap"></div>
        <div class="coc7-addform">
          <div class="coc7-f"><label>Umiej\u0119tno\u015B\u0107</label><input type="text" id="skName" placeholder="np. Nas\u0142uchiwanie"></div>
          <div class="coc7-f"><label>%</label><input type="number" id="skVal" class="coc7-narrow" value="50"></div>
          <button id="skAddBtn">Dodaj</button>
        </div>
      </div>

      <div class="coc7-section"><div class="coc7-section-title">Walka</div>
        <div class="coc7-combat-top">
          <div class="coc7-stat-box"><label>Ataki/rund\u0119</label><input type="number" id="fAtkRound" value="${d.attacksPerRound}"></div>
        </div>
        <div class="coc7-weapon-row coc7-header"><span>Bro\u0144</span><span>Umiej.%</span><span>Obra\u017C.</span><span>Zasi\u0119g</span><span>Uwagi</span><span></span></div>
        <div id="weaponsWrap"></div>
        <div class="coc7-addform">
          <div class="coc7-f"><label>Bro\u0144</label><input type="text" id="wpName" placeholder="N\xF3\u017C"></div>
          <div class="coc7-f"><label>%</label><input type="number" id="wpSkill" class="coc7-narrow" value="50"></div>
          <div class="coc7-f"><label>Obra\u017C.</label><input type="text" id="wpDmg" class="coc7-narrow" placeholder="1D4+MO"></div>
          <div class="coc7-f"><label>Zasi\u0119g</label><input type="text" id="wpRange" class="coc7-narrow" placeholder="dotyk"></div>
          <div class="coc7-f"><label>Uwagi</label><input type="text" id="wpNotes" placeholder=""></div>
          <button id="wpAddBtn">Dodaj</button>
        </div>
        <div class="coc7-section-title" style="margin-top:8px;">Pancerz</div>
        <div class="coc7-armor-row">
          <label>Punkty:</label><input type="number" id="fArmorVal" value="${d.armor.value || 0}">
          <input type="text" id="fArmorDesc" value="${escapeHtml(d.armor.desc || "")}" placeholder="opis">
        </div>
      </div>
    `;
    const charGrid = el.querySelector("#charGrid");
    CHAR_KEYS.forEach((k) => {
      const box = document.createElement("div");
      box.className = "coc7-stat-box";
      box.innerHTML = `<label>${k}</label><input type="number" data-char="${k}" value="${d.stats[k]}">`;
      charGrid.appendChild(box);
    });
    el.querySelector("#derivedGrid").innerHTML = `
      <div class="coc7-stat-box"><label>RUCH</label><input type="number" id="fMov" value="${d.mov}"></div>
      <div class="coc7-stat-box"><label>Krzepa</label><input type="number" id="fBuild" value="${build}"></div>
      <div class="coc7-stat-box"><label>MO</label><input type="text" id="fDb" value="${escapeHtml(db)}"></div>
      <div class="coc7-stat-box"><label>PW</label><input type="number" id="fHp" value="${hp}"></div>
      <div class="coc7-stat-box"><label>PM</label><input type="number" id="fMp" value="${mp}"></div>
      <div class="coc7-stat-box"><label>Szcz\u0119\u015Bcie</label><input type="number" id="fLuck" value="${d.luck}"></div>
    `;
    const skillsWrap = el.querySelector("#skillsWrap");
    skillsWrap.innerHTML = "";
    if (!d.skills.length)
      skillsWrap.innerHTML = '<div class="coc7-hint">Brak umiej\u0119tno\u015Bci.</div>';
    d.skills.forEach((s, idx) => {
      const row = document.createElement("div");
      row.className = "coc7-skill-row";
      row.innerHTML = `<span class="coc7-sk-name">${escapeHtml(s.name)}</span><span class="coc7-sk-val">${s.value}%</span><button data-skidx="${idx}">\u2715</button>`;
      skillsWrap.appendChild(row);
    });
    const weaponsWrap = el.querySelector("#weaponsWrap");
    weaponsWrap.innerHTML = "";
    if (!d.weapons.length)
      weaponsWrap.innerHTML = '<div class="coc7-hint">Brak broni.</div>';
    d.weapons.forEach((w, idx) => {
      const row = document.createElement("div");
      row.className = "coc7-weapon-row";
      row.innerHTML = `
        <input type="text" data-wfield="name" data-widx="${idx}" value="${escapeHtml(w.name)}">
        <input type="text" data-wfield="skill" data-widx="${idx}" value="${escapeHtml(w.skill)}">
        <input type="text" data-wfield="damage" data-widx="${idx}" value="${escapeHtml(w.damage)}">
        <input type="text" data-wfield="range" data-widx="${idx}" value="${escapeHtml(w.range)}">
        <input type="text" data-wfield="notes" data-widx="${idx}" value="${escapeHtml(w.notes)}">
        <button data-delw="${idx}">\u2715</button>`;
      weaponsWrap.appendChild(row);
    });
    this.attachHandlers();
  }
  attachHandlers() {
    const el = this.el;
    const d = this.data;
    el.querySelector("#fName").addEventListener("change", (e) => {
      d.name = e.target.value.trim() || "Nowa posta\u0107";
      this.persist();
    });
    el.querySelector("#fKind").addEventListener("change", (e) => {
      d.kind = e.target.value;
      this.persist(true);
    });
    el.querySelectorAll("#charGrid input[data-char]").forEach((inp) => {
      inp.addEventListener("change", (e) => {
        const t = e.target;
        d.stats[t.dataset.char] = parseInt(t.value, 10) || 0;
        d.hpManual = null;
        d.mpManual = null;
        d.buildManual = null;
        d.dbManual = null;
        this.persist(true);
      });
    });
    el.querySelector("#fMov").addEventListener("change", (e) => {
      d.mov = parseInt(e.target.value, 10) || 0;
      this.persist();
    });
    el.querySelector("#fLuck").addEventListener("change", (e) => {
      d.luck = parseInt(e.target.value, 10) || 0;
      this.persist();
    });
    el.querySelector("#fBuild").addEventListener("change", (e) => {
      d.buildManual = parseInt(e.target.value, 10) || 0;
      this.persist();
    });
    el.querySelector("#fDb").addEventListener("change", (e) => {
      d.dbManual = e.target.value;
      this.persist();
    });
    el.querySelector("#fHp").addEventListener("change", (e) => {
      d.hpManual = parseInt(e.target.value, 10) || 0;
      this.persist();
    });
    el.querySelector("#fMp").addEventListener("change", (e) => {
      d.mpManual = parseInt(e.target.value, 10) || 0;
      this.persist();
    });
    el.querySelector("#skAddBtn").addEventListener("click", () => {
      const nameInput = el.querySelector("#skName");
      const name = nameInput.value.trim();
      if (!name)
        return;
      const val = parseInt(el.querySelector("#skVal").value, 10) || 0;
      d.skills.push({ name, value: val });
      nameInput.value = "";
      this.persist(true);
    });
    el.querySelector("#skillsWrap").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-skidx]");
      if (!btn)
        return;
      d.skills.splice(parseInt(btn.dataset.skidx, 10), 1);
      this.persist(true);
    });
    el.querySelector("#fAtkRound").addEventListener("change", (e) => {
      d.attacksPerRound = parseInt(e.target.value, 10) || 1;
      this.persist();
    });
    el.querySelector("#wpAddBtn").addEventListener("click", () => {
      const nameInput = el.querySelector("#wpName");
      const name = nameInput.value.trim();
      if (!name)
        return;
      d.weapons.push({
        name,
        skill: el.querySelector("#wpSkill").value.trim(),
        damage: el.querySelector("#wpDmg").value.trim(),
        range: el.querySelector("#wpRange").value.trim(),
        notes: el.querySelector("#wpNotes").value.trim()
      });
      ["wpName", "wpDmg", "wpRange", "wpNotes"].forEach((id) => el.querySelector("#" + id).value = "");
      this.persist(true);
    });
    el.querySelector("#weaponsWrap").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-delw]");
      if (!btn)
        return;
      d.weapons.splice(parseInt(btn.dataset.delw, 10), 1);
      this.persist(true);
    });
    el.querySelector("#weaponsWrap").addEventListener("change", (e) => {
      const t = e.target;
      if (!t.dataset || !t.dataset.wfield)
        return;
      const idx = parseInt(t.dataset.widx, 10);
      d.weapons[idx][t.dataset.wfield] = t.value;
      this.persist();
    });
    el.querySelector("#fArmorVal").addEventListener("change", (e) => {
      d.armor.value = parseInt(e.target.value, 10) || 0;
      this.persist();
    });
    el.querySelector("#fArmorDesc").addEventListener("change", (e) => {
      d.armor.desc = e.target.value;
      this.persist();
    });
  }
};
var KartaPostaciPlugin = class extends import_obsidian.Plugin {
  async onload() {
    this.registerMarkdownCodeBlockProcessor(LANG, (source, el, ctx) => {
      const widget = new StatblockWidget(this, source, el, ctx);
      widget.render();
    });
    this.addCommand({
      id: "insert-coc7-karta",
      name: "Wstaw kart\u0119 postaci (CoC7e)",
      editorCallback: (editor, view) => {
        const json = JSON.stringify(defaultData(), null, 2);
        const snippet = "```" + LANG + "\n" + json + "\n```\n";
        editor.replaceSelection(snippet);
      }
    });
    this.addRibbonIcon("user", "Wstaw kart\u0119 postaci CoC7e", () => {
      const view = this.app.workspace.getActiveViewOfType(import_obsidian.MarkdownView);
      if (!view)
        return;
      const json = JSON.stringify(defaultData(), null, 2);
      const snippet = "```" + LANG + "\n" + json + "\n```\n";
      view.editor.replaceSelection(snippet);
    });
  }
  onunload() {
  }
};

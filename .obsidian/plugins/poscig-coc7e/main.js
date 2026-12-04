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
  default: () => ChasePlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");
var VIEW_TYPE_CHASE = "coc7-chase-view";
var DEFAULT_POOL = [
  { label: "Niski p\u0142ot lub mur", barrier: false, category: "foot" },
  { label: "Zatrza\u015Bni\u0119te okno", barrier: false, category: "foot" },
  { label: "Rzeka, jezioro lub bagno", barrier: false, category: "foot" },
  { label: "Zat\u0142oczona ulica", barrier: false, category: "foot" },
  { label: "W\u0105ska uliczka", barrier: false, category: "foot" },
  { label: "Dach", barrier: false, category: "foot" },
  { label: "Dziura w \u015Bcianie", barrier: false, category: "foot" },
  { label: "Za\u015Bmiecony strych lub piwnica", barrier: false, category: "foot" },
  { label: "Kr\u0119cone schody", barrier: false, category: "foot" },
  { label: "Rega\u0142y biblioteki/muzeum", barrier: false, category: "foot" },
  { label: "Wysoki p\u0142ot lub mur", barrier: true, category: "foot" },
  { label: "Przepa\u015B\u0107", barrier: true, category: "foot" },
  { label: "Zamkni\u0119te na klucz drzwi", barrier: true, category: "foot" },
  { label: "Korek \u2014 da si\u0119 przecisn\u0105\u0107", barrier: false, category: "vehicle" },
  { label: "Zawracanie / gwa\u0142towny skr\u0119t", barrier: false, category: "vehicle" },
  { label: "Roboty drogowe", barrier: false, category: "vehicle" },
  { label: "Wypadek drogowy", barrier: false, category: "vehicle" },
  { label: "Przej\u015Bcie dla pieszych", barrier: false, category: "vehicle" },
  { label: "Ruchliwe skrzy\u017Cowanie", barrier: false, category: "vehicle" },
  { label: "Rowerzy\u015Bci na drodze", barrier: false, category: "vehicle" },
  { label: "Ostre zakr\u0119ty / dziury w drodze", barrier: false, category: "vehicle" },
  { label: "Zwierz\u0119ta na drodze", barrier: false, category: "vehicle" },
  { label: "Nagle wyje\u017Cd\u017Caj\u0105cy pojazd", barrier: false, category: "vehicle" },
  { label: "Gruz na drodze", barrier: false, category: "vehicle" },
  { label: "W\u0105ska droga przy urwisku", barrier: false, category: "vehicle" },
  { label: "Wolno jad\u0105ce pojazdy", barrier: false, category: "vehicle" },
  { label: "Strefa dla pieszych", barrier: false, category: "vehicle" },
  { label: "Targ / plac budowy", barrier: false, category: "vehicle" },
  { label: "Korek \u2014 bez miejsca na przeci\u015Bni\u0119cie", barrier: true, category: "vehicle" },
  { label: "Blokada policyjna", barrier: true, category: "vehicle" },
  { label: "Powalone drzewo", barrier: true, category: "vehicle" },
  { label: "Osuwisko", barrier: true, category: "vehicle" }
];
function defaultState() {
  return {
    round: 1,
    locCount: 10,
    hazards: {},
    participants: [
      { id: 1, name: "Uciekaj\u0105cy", kind: "person", role: "fleeing", mov: 6, dex: 55, build: null, loc: 2, used: 0 },
      { id: 2, name: "\u015Acigaj\u0105cy", kind: "person", role: "pursuer", mov: 7, dex: 50, build: null, loc: 0, used: 0 }
    ],
    turnIndex: 0,
    nextId: 3,
    pool: DEFAULT_POOL.map((x, i) => ({ id: i + 1, ...x }))
  };
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[c];
  });
}
var ChaseView = class extends import_obsidian.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.state = defaultState();
  }
  getViewType() {
    return VIEW_TYPE_CHASE;
  }
  getDisplayText() {
    return "Po\u015Bcig CoC7e";
  }
  getIcon() {
    return "footprints";
  }
  async onOpen() {
    const saved = await this.plugin.loadData();
    if (saved && Array.isArray(saved.participants)) {
      this.state = saved;
      if (!this.state.pool || !this.state.pool.length) {
        this.state.pool = DEFAULT_POOL.map((x, i) => ({ id: i + 1, ...x }));
      }
    }
    this.buildLayout();
    this.attachStaticHandlers();
    this.renderDynamic();
  }
  async onClose() {
  }
  async save() {
    await this.plugin.saveData(this.state);
  }
  minMov() {
    if (!this.state.participants.length)
      return 0;
    return Math.min(...this.state.participants.map((p) => p.mov));
  }
  actionsTotal(p) {
    return 1 + (p.mov - this.minMov());
  }
  roleColor(role) {
    if (role === "pursuer")
      return "var(--c-accent)";
    if (role === "fleeing")
      return "var(--c-accent2)";
    return "var(--c-sub)";
  }
  catLabel(c) {
    return c === "foot" ? "Piesza" : c === "vehicle" ? "Pojazdy" : "Dowolna";
  }
  findP(id) {
    return this.state.participants.find((p) => p.id === id);
  }
  buildLayout() {
    const container = this.contentEl;
    container.empty();
    container.addClass("coc7-chase-view");
    container.innerHTML = `
      <h1>\u{1F3C3} Po\u015Bcig \u2014 Zew Cthulhu 7ed</h1>
      <div class="coc7-sub">\u015Aledzenie lokacji, akcji ruchu, pojazd\xF3w i przeszk\xF3d zgodnie z zasadami po\u015Bcig\xF3w.</div>
      <div class="coc7-bar">
        <span class="coc7-round">Runda: <span id="coc7-roundNum"></span></span>
        <button class="coc7-primary" id="coc7-newRoundBtn">Nowa runda</button>
        <button id="coc7-addLocBtn">+ lokacja z prawej</button>
        <button id="coc7-resetBtn">Wyczy\u015B\u0107 wszystko</button>
      </div>
      <div class="coc7-panel">
        <h2>Tor po\u015Bcigu</h2>
        <div class="coc7-track-scroll"><div class="coc7-track" id="coc7-track"></div></div>
        <div class="coc7-hint">Kliknij odcinek mi\u0119dzy kropkami, aby szybko ustawi\u0107/usun\u0105\u0107 przeszkod\u0119 r\u0119cznie. Do losowania z puli u\u017Cyj panelu \u201EZagro\u017Cenia i przeszkody\u201D ni\u017Cej.</div>
      </div>
      <div class="coc7-panel">
        <h2>Kolejno\u015B\u0107 w rundzie (DEX malej\u0105co)</h2>
        <div class="coc7-order-list" id="coc7-orderList"></div>
        <div style="margin-top:8px;"><button id="coc7-nextTurnBtn">Nast\u0119pna tura \u2192</button></div>
      </div>
      <div class="coc7-panel">
        <h2>Uczestnicy (postacie i pojazdy)</h2>
        <div id="coc7-participants"></div>
        <div class="coc7-addform" style="margin-top:10px; border-top:1px solid var(--c-line); padding-top:10px;">
          <div class="coc7-f"><label>Imi\u0119 / nazwa</label><input type="text" id="coc7-npName" placeholder="np. Harvey / Ford T"></div>
          <div class="coc7-f"><label>Typ</label>
            <select id="coc7-npKind"><option value="person">\u{1F3C3} Posta\u0107</option><option value="vehicle">\u{1F697} Pojazd</option></select>
          </div>
          <div class="coc7-f"><label>Rola</label>
            <select id="coc7-npRole"><option value="fleeing">Uciekaj\u0105cy</option><option value="pursuer">\u015Acigaj\u0105cy</option><option value="other">Inny</option></select>
          </div>
          <div class="coc7-f"><label>MOV</label><input type="number" id="coc7-npMov" value="8"></div>
          <div class="coc7-f"><label>DEX</label><input type="number" id="coc7-npDex" value="50"></div>
          <div class="coc7-f"><label>Build (opc.)</label><input type="number" id="coc7-npBuild" value=""></div>
          <div class="coc7-f"><label>Lokacja</label><input type="number" id="coc7-npLoc" value="0"></div>
          <button class="coc7-primary" id="coc7-addPBtn">Dodaj</button>
        </div>
      </div>
      <div class="coc7-panel">
        <h2>Zagro\u017Cenia i przeszkody</h2>
        <div class="coc7-addform">
          <div class="coc7-f"><label>Miejsce (odcinek)</label><select id="coc7-hzGap"></select></div>
          <div class="coc7-f"><label>Etykieta r\u0119czna</label><input type="text" id="coc7-hzLabel" placeholder="np. za\u015Bmiecony korytarz"></div>
          <div class="coc7-f"><label><input type="checkbox" id="coc7-hzBarrier"> bariera</label></div>
          <button id="coc7-hzSetBtn">Ustaw r\u0119cznie</button>
          <div class="coc7-f"><label>Kategoria losowania</label>
            <select id="coc7-hzCat"><option value="any">Dowolna</option><option value="foot">Piesza</option><option value="vehicle">Pojazdy</option></select>
          </div>
          <button class="coc7-primary" id="coc7-hzRollBtn">\u{1F3B2} Losuj z puli</button>
          <button id="coc7-hzClearBtn">Usu\u0144 z miejsca</button>
        </div>
        <details id="coc7-poolDetails" style="margin-top:10px;">
          <summary style="cursor:pointer; font-size:.8rem; color:var(--c-sub);">Poka\u017C pul\u0119 zagro\u017Ce\u0144 <span id="coc7-poolCount"></span></summary>
          <div class="coc7-hint" style="margin-top:8px;">Pula domy\u015Blnie zawiera przyk\u0142ady z podr\u0119cznika (pieszo/pojazdy) \u2014 mo\u017Cesz dopisywa\u0107 w\u0142asne lub usuwa\u0107 istniej\u0105ce.</div>
          <div id="coc7-poolList" style="margin-top:10px;"></div>
        </details>
        <div class="coc7-addform" style="margin-top:10px; border-top:1px solid var(--c-line); padding-top:10px;">
          <div class="coc7-f"><label>Nowa pozycja w puli</label><input type="text" id="coc7-poolLabel" placeholder="np. stado owiec na drodze"></div>
          <div class="coc7-f"><label><input type="checkbox" id="coc7-poolBarrier"> bariera</label></div>
          <div class="coc7-f"><label>Kategoria</label>
            <select id="coc7-poolCat"><option value="any">Dowolna</option><option value="foot">Piesza</option><option value="vehicle">Pojazdy</option></select>
          </div>
          <button id="coc7-poolAddBtn">Dodaj do puli</button>
        </div>
      </div>
      <div class="coc7-panel">
        <h2>\u015Aci\u0105gawka \u2014 jak to dzia\u0142a</h2>
        <div class="coc7-cheat-grid">
          <div>
            <h3>Kolejno\u015B\u0107 dzia\u0142a\u0144</h3>
            <ol class="coc7-cheat-list">
              <li>Test CON (piechur) lub Prowadzenia Pojazd\xF3w (kierowca) \u2192 korekta MOV: sukces bez zmian, ekstremalny +1, pora\u017Cka \u22121.</li>
              <li>Por\xF3wnaj skorygowany MOV: szybszy uciekaj\u0105cy ucieka bez rozgrywania sceny.</li>
              <li>Je\u015Bli nie \u2014 start sceny: \u015Bcigaj\u0105cy 2 lokacje za uciekaj\u0105cym.</li>
              <li>Na pocz\u0105tku rundy: policz ka\u017Cdemu akcje ruchu i ustal kolejno\u015B\u0107 wg DEX (malej\u0105co).</li>
              <li>Ka\u017Cdy w swojej turze: rusza si\u0119 (p\u0142ac\u0105c akcje), atakuje, rzuca czar lub robi co\u015B innego wymagaj\u0105cego czasu.</li>
              <li>Napotkana przeszkoda \u2192 test umiej\u0119tno\u015Bci; pora\u017Cka = obra\u017Cenia + utrata 1D3 akcji w kolejnej rundzie.</li>
              <li>Bariera blokuje ruch, dop\xF3ki test si\u0119 nie powiedzie albo bariera nie zostanie zniszczona.</li>
              <li>Po wykorzystaniu akcji przez wszystkich \u2192 nowa runda, akcje odnawiaj\u0105 si\u0119.</li>
            </ol>
          </div>
          <div>
            <h3>Kluczowe poj\u0119cia</h3>
            <ul class="coc7-cheat-list">
              <li><b>Lokacja</b> \u2014 narracyjny odcinek trasy, niekoniecznie sta\u0142y dystans.</li>
              <li><b>Akcje ruchu</b> \u2014 1 + (tw\xF3j MOV \u2212 MOV najwolniejszego uczestnika).</li>
              <li><b>DEX</b> \u2014 decyduje wy\u0142\u0105cznie o kolejno\u015Bci dzia\u0142ania w rundzie.</li>
              <li><b>Przeszkoda</b> \u2014 spowalnia/rani przy pora\u017Cce, ale da si\u0119 j\u0105 omin\u0105\u0107.</li>
              <li><b>Bariera</b> \u2014 ca\u0142kowicie blokuje ruch do zdania testu lub zniszczenia.</li>
              <li><b>Build</b> \u2014 \u201Ewytrzyma\u0142o\u015B\u0107\u201D pojazdu; przy 0 pojazd wy\u0142\u0105czony z akcji.</li>
              <li><b>Atak w po\u015Bcigu</b> \u2014 kosztuje 1 akcj\u0119; wymaga bycia w tej samej lokacji (poza broni\u0105 paln\u0105).</li>
            </ul>
          </div>
        </div>
      </div>
    `;
  }
  renderDynamic() {
    const el = this.contentEl;
    const state = this.state;
    el.querySelector("#coc7-roundNum").textContent = String(state.round);
    const track = el.querySelector("#coc7-track");
    track.innerHTML = "";
    for (let i = 0; i < state.locCount; i++) {
      if (i > 0) {
        const gapIdx = i - 1;
        const g = state.hazards[gapIdx];
        const gapEl = document.createElement("div");
        gapEl.className = "coc7-gap" + (g ? g.barrier ? " coc7-barrier" : " coc7-hazard" : "");
        gapEl.title = g ? g.label : "brak przeszkody (kliknij, aby ustawi\u0107)";
        gapEl.dataset.gap = String(gapIdx);
        gapEl.innerHTML = (g ? `<div class="coc7-gap-label">${escapeHtml(g.label)}</div>` : "") + `<div class="coc7-gap-line"></div>`;
        track.appendChild(gapEl);
      }
      const locEl = document.createElement("div");
      locEl.className = "coc7-loc";
      let markersHtml = "";
      state.participants.filter((p) => p.loc === i).forEach((p) => {
        const icon = p.kind === "vehicle" ? "\u{1F697} " : "";
        markersHtml += `<span class="coc7-marker" style="background:${this.roleColor(p.role)}">${icon}${escapeHtml(
          p.name
        )}</span>`;
      });
      locEl.innerHTML = `<div class="coc7-markers">${markersHtml}</div><div class="coc7-dot"></div><div class="coc7-locnum">${i}</div>`;
      track.appendChild(locEl);
    }
    const hzGap = el.querySelector("#coc7-hzGap");
    const prevGapVal = hzGap.value;
    hzGap.innerHTML = "";
    for (let gi = 0; gi < state.locCount - 1; gi++) {
      const opt = document.createElement("option");
      opt.value = String(gi);
      const existing = state.hazards[gi];
      opt.textContent = `Mi\u0119dzy lok. ${gi} a ${gi + 1}` + (existing ? " \u2014 " + existing.label : "");
      hzGap.appendChild(opt);
    }
    if (prevGapVal !== "" && Number(prevGapVal) < state.locCount - 1)
      hzGap.value = prevGapVal;
    const ordered = state.participants.slice().sort((a, b) => b.dex - a.dex);
    const orderList = el.querySelector("#coc7-orderList");
    orderList.innerHTML = "";
    if (!ordered.length) {
      orderList.innerHTML = '<span class="coc7-hint">Dodaj uczestnik\xF3w poni\u017Cej.</span>';
    }
    ordered.forEach((p, idx) => {
      const chip = document.createElement("span");
      chip.className = "coc7-order-chip" + (idx === state.turnIndex ? " coc7-active" : "");
      const icon = p.kind === "vehicle" ? "\u{1F697} " : "";
      chip.textContent = `${icon}${p.name} (DEX ${p.dex})`;
      orderList.appendChild(chip);
    });
    const pWrap = el.querySelector("#coc7-participants");
    pWrap.innerHTML = "";
    if (!state.participants.length) {
      pWrap.innerHTML = '<div class="coc7-hint">Brak uczestnik\xF3w.</div>';
    }
    state.participants.forEach((p) => {
      const total = this.actionsTotal(p);
      const row = document.createElement("div");
      row.className = "coc7-p-row";
      row.innerHTML = `
        <span class="coc7-p-role" style="background:${this.roleColor(p.role)}"></span>
        <span class="coc7-p-name">${p.kind === "vehicle" ? "\u{1F697} " : ""}${escapeHtml(p.name)}</span>
        <span class="coc7-p-field"><label>Typ</label><select data-field="kind" data-id="${p.id}">
          <option value="person" ${p.kind === "person" ? "selected" : ""}>Posta\u0107</option>
          <option value="vehicle" ${p.kind === "vehicle" ? "selected" : ""}>Pojazd</option>
        </select></span>
        <span class="coc7-p-field"><label>MOV</label><input type="number" data-field="mov" data-id="${p.id}" value="${p.mov}"></span>
        <span class="coc7-p-field"><label>DEX</label><input type="number" data-field="dex" data-id="${p.id}" value="${p.dex}"></span>
        <span class="coc7-p-field"><label>Build</label><input type="number" data-field="build" data-id="${p.id}" value="${p.build === null || p.build === void 0 ? "" : p.build}"></span>
        <span class="coc7-p-field"><label>Lokacja</label><input type="number" data-field="loc" data-id="${p.id}" value="${p.loc}"></span>
        <span class="coc7-actions-badge${p.used >= total ? " coc7-zero" : ""}">Akcje: ${Math.max(0, total - p.used)}/${total}</span>
        <span class="coc7-p-controls">
          <button class="coc7-small" data-act="move" data-id="${p.id}" ${p.used >= total ? "disabled" : ""}>+1 lok. (u\u017Cyj akcji)</button>
          <button class="coc7-small" data-act="undo" data-id="${p.id}" ${p.used <= 0 ? "disabled" : ""}>Zwr\xF3\u0107 akcj\u0119</button>
          <input type="number" class="coc7-lose-n" data-id="${p.id}" value="1" min="1">
          <button class="coc7-small" data-act="lose" data-id="${p.id}" title="np. pora\u017Cka przy przeszkodzie, trafienie manewrem walki">Stra\u0107 akcje</button>
          <button class="coc7-small" data-act="del" data-id="${p.id}">Usu\u0144</button>
        </span>`;
      pWrap.appendChild(row);
    });
    el.querySelector("#coc7-poolCount").textContent = `(${state.pool.length})`;
    const poolWrap = el.querySelector("#coc7-poolList");
    poolWrap.innerHTML = "";
    if (!state.pool.length) {
      poolWrap.innerHTML = '<div class="coc7-hint">Pula jest pusta.</div>';
    }
    state.pool.forEach((item) => {
      const row = document.createElement("div");
      row.className = "coc7-pool-item";
      row.innerHTML = `
        <span style="flex:1;">${escapeHtml(item.label)}</span>
        <span class="coc7-tag ${item.barrier ? "coc7-barrier" : "coc7-hazard"}">${item.barrier ? "Bariera" : "Przeszkoda"}</span>
        <span class="coc7-tag">${this.catLabel(item.category)}</span>
        <button class="coc7-small" data-poolact="del" data-poolid="${item.id}">Usu\u0144</button>`;
      poolWrap.appendChild(row);
    });
    this.save();
  }
  attachStaticHandlers() {
    const el = this.contentEl;
    const state = this.state;
    el.querySelector("#coc7-newRoundBtn").addEventListener("click", () => {
      state.round++;
      state.turnIndex = 0;
      state.participants.forEach((p) => p.used = 0);
      this.renderDynamic();
    });
    el.querySelector("#coc7-addLocBtn").addEventListener("click", () => {
      state.locCount++;
      this.renderDynamic();
    });
    el.querySelector("#coc7-resetBtn").addEventListener("click", () => {
      if (!confirm("Na pewno wyczy\u015Bci\u0107 ca\u0142y po\u015Bcig (uczestnicy, tor, przeszkody)? Pula zostanie zachowana."))
        return;
      state.round = 1;
      state.locCount = 10;
      state.hazards = {};
      state.participants = [];
      state.turnIndex = 0;
      state.nextId = 1;
      this.renderDynamic();
    });
    el.querySelector("#coc7-nextTurnBtn").addEventListener("click", () => {
      if (!state.participants.length)
        return;
      state.turnIndex = (state.turnIndex + 1) % state.participants.length;
      this.renderDynamic();
    });
    el.querySelector("#coc7-addPBtn").addEventListener("click", () => {
      const nameInput = el.querySelector("#coc7-npName");
      const name = nameInput.value.trim() || `Uczestnik ${state.nextId}`;
      const kind = el.querySelector("#coc7-npKind").value;
      const role = el.querySelector("#coc7-npRole").value;
      const mov = parseInt(el.querySelector("#coc7-npMov").value, 10) || 0;
      const dex = parseInt(el.querySelector("#coc7-npDex").value, 10) || 0;
      const buildRaw = el.querySelector("#coc7-npBuild").value;
      const build = buildRaw === "" ? null : parseInt(buildRaw, 10) || 0;
      const loc = parseInt(el.querySelector("#coc7-npLoc").value, 10) || 0;
      state.participants.push({ id: state.nextId++, name, kind, role, mov, dex, build, loc, used: 0 });
      if (loc >= state.locCount)
        state.locCount = loc + 1;
      nameInput.value = "";
      el.querySelector("#coc7-npBuild").value = "";
      this.renderDynamic();
    });
    el.querySelector("#coc7-track").addEventListener("click", (e) => {
      const gapEl = e.target.closest(".coc7-gap");
      if (!gapEl)
        return;
      const idx = gapEl.dataset.gap;
      const current = state.hazards[Number(idx)];
      const input = prompt(
        'Etykieta przeszkody na tym odcinku (puste = usu\u0144, zacznij od "!" dla bariery):',
        current ? current.barrier ? "!" + current.label : current.label : ""
      );
      if (input === null)
        return;
      const trimmed = input.trim();
      if (!trimmed) {
        delete state.hazards[Number(idx)];
      } else if (trimmed[0] === "!") {
        state.hazards[Number(idx)] = { label: trimmed.slice(1).trim() || "bariera", barrier: true };
      } else {
        state.hazards[Number(idx)] = { label: trimmed, barrier: false };
      }
      this.renderDynamic();
    });
    el.querySelector("#coc7-participants").addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn)
        return;
      const id = parseInt(btn.dataset.id, 10);
      const p = this.findP(id);
      if (!p)
        return;
      const total = this.actionsTotal(p);
      if (btn.dataset.act === "move") {
        if (p.used < total) {
          p.used++;
          p.loc++;
          if (p.loc >= state.locCount)
            state.locCount = p.loc + 1;
        }
      } else if (btn.dataset.act === "undo") {
        if (p.used > 0)
          p.used--;
      } else if (btn.dataset.act === "lose") {
        const controls = btn.closest(".coc7-p-controls");
        const input = controls.querySelector(".coc7-lose-n");
        const n = Math.max(1, parseInt(input.value, 10) || 1);
        p.used += n;
      } else if (btn.dataset.act === "del") {
        state.participants = state.participants.filter((x) => x.id !== id);
      }
      this.renderDynamic();
    });
    el.querySelector("#coc7-participants").addEventListener("change", (e) => {
      const t = e.target;
      if (!t.dataset || !t.dataset.field)
        return;
      const id = parseInt(t.dataset.id, 10);
      const p = this.findP(id);
      if (!p)
        return;
      if (t.dataset.field === "build") {
        p.build = t.value === "" ? null : parseInt(t.value, 10) || 0;
      } else if (t.dataset.field === "kind") {
        p.kind = t.value;
      } else {
        const val = parseInt(t.value, 10) || 0;
        p[t.dataset.field] = val;
        if (t.dataset.field === "loc" && val >= state.locCount)
          state.locCount = val + 1;
      }
      this.renderDynamic();
    });
    el.querySelector("#coc7-hzSetBtn").addEventListener("click", () => {
      const gi = el.querySelector("#coc7-hzGap").value;
      if (gi === "")
        return;
      const labelInput = el.querySelector("#coc7-hzLabel");
      const label = labelInput.value.trim();
      if (!label) {
        alert("Podaj etykiet\u0119.");
        return;
      }
      const barrierCb = el.querySelector("#coc7-hzBarrier");
      state.hazards[Number(gi)] = { label, barrier: barrierCb.checked };
      labelInput.value = "";
      barrierCb.checked = false;
      this.renderDynamic();
    });
    el.querySelector("#coc7-hzClearBtn").addEventListener("click", () => {
      const gi = el.querySelector("#coc7-hzGap").value;
      if (gi === "")
        return;
      delete state.hazards[Number(gi)];
      this.renderDynamic();
    });
    el.querySelector("#coc7-hzRollBtn").addEventListener("click", () => {
      const gi = el.querySelector("#coc7-hzGap").value;
      if (gi === "") {
        alert("Brak dost\u0119pnych odcink\xF3w \u2014 dodaj wi\u0119cej lokacji.");
        return;
      }
      const cat = el.querySelector("#coc7-hzCat").value;
      const candidates = state.pool.filter((x) => cat === "any" ? true : x.category === cat || x.category === "any");
      if (!candidates.length) {
        alert("Brak pozycji w puli dla tej kategorii.");
        return;
      }
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      state.hazards[Number(gi)] = { label: pick.label, barrier: pick.barrier };
      this.renderDynamic();
    });
    el.querySelector("#coc7-poolAddBtn").addEventListener("click", () => {
      const labelInput = el.querySelector("#coc7-poolLabel");
      const label = labelInput.value.trim();
      if (!label)
        return;
      const barrier = el.querySelector("#coc7-poolBarrier").checked;
      const category = el.querySelector("#coc7-poolCat").value;
      const nextId = state.pool.length ? Math.max(...state.pool.map((x) => x.id)) + 1 : 1;
      state.pool.push({ id: nextId, label, barrier, category });
      labelInput.value = "";
      el.querySelector("#coc7-poolBarrier").checked = false;
      this.renderDynamic();
    });
    el.querySelector("#coc7-poolList").addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn || btn.dataset.poolact !== "del")
        return;
      const id = parseInt(btn.dataset.poolid, 10);
      state.pool = state.pool.filter((x) => x.id !== id);
      this.renderDynamic();
    });
  }
};
var ChasePlugin = class extends import_obsidian.Plugin {
  async onload() {
    this.registerView(VIEW_TYPE_CHASE, (leaf) => new ChaseView(leaf, this));
    this.addRibbonIcon("footprints", "Otw\xF3rz po\u015Bcig CoC7e", () => {
      this.activateView();
    });
    this.addCommand({
      id: "open-coc7-chase",
      name: "Otw\xF3rz narz\u0119dzie po\u015Bcigu (CoC7e)",
      callback: () => this.activateView()
    });
  }
  async activateView() {
    const { workspace } = this.app;
    let leaf = workspace.getLeavesOfType(VIEW_TYPE_CHASE)[0];
    if (!leaf) {
      const rightLeaf = workspace.getRightLeaf(false);
      if (!rightLeaf)
        return;
      leaf = rightLeaf;
      await leaf.setViewState({ type: VIEW_TYPE_CHASE, active: true });
    }
    workspace.revealLeaf(leaf);
  }
  onunload() {
  }
};

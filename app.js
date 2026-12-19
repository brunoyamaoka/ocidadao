/* ==========================================================================
   O CIDADÃO v4.0 — Motor de Estado e Interatividade (app.js)
   Depende de window.OC_DATA (carregado via data.js).
   ========================================================================== */
(function () {
  "use strict";

  const D = window.OC_DATA;
  if (!D) {
    console.error("OC_DATA não encontrado. Verifique se data.js está na mesma pasta.");
    return;
  }

  /* ============================ HELPERS ============================ */
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const esc = s => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const safeLS = (op, k, v) => {
    try {
      return op === "get" ? JSON.parse(localStorage.getItem(k)) : localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {
      return op === "get" ? null : undefined;
    }
  };
  const shuffle = arr => {
    const r = arr.slice();
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = r[i]; r[i] = r[j]; r[j] = t;
    }
    return r;
  };
  function toast(msg, ico) {
    const t = $("#toast");
    $("#toastMsg").textContent = msg;
    $("#toastIco").textContent = ico || "✓";
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("show"), 2800);
  }
  function copyText(txt, okMsg) {
    const done = () => toast(okMsg || "Copiado!", "📋");
    const fb = () => {
      const ta = document.createElement("textarea");
      ta.value = txt; ta.style.cssText = "position:fixed;top:-1000px";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast("Não foi possível copiar automaticamente.", "⚠️"); }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done).catch(fb);
    else fb();
  }
  function isExpired(isoDate) {
    if (!isoDate) return false;
    const end = new Date(isoDate + "T23:59:59-03:00");
    return new Date() > end;
  }

  /* ============================ ESTADO COMPARTILHADO ============================ */
  const STATE = {
    loc: safeLS("get", "oc4-loc") || { cidade: "", uf: "" },
    genAlvo: "mun",
    genTom: "tecnico",
    genVar: 0
  };

  /* ============================ TEMA, ZOOM, MENU E MODAL ============================ */
  const root = document.documentElement;
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const savedTheme = safeLS("get", "oc4-theme");
  if (savedTheme) root.dataset.theme = savedTheme;
  else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) root.dataset.theme = "light";

  function syncTheme() {
    $("#tb-theme").innerHTML = (root.dataset.theme === "light" ? "☀️" : "🌙") + ' <span class="hide-sm">Tema</span>';
  }
  syncTheme();
  $("#tb-theme").addEventListener("click", () => {
    const apply = () => {
      root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
      safeLS("set", "oc4-theme", root.dataset.theme);
      syncTheme();
    };
    if (!reduceMotion && document.startViewTransition) document.startViewTransition(apply);
    else apply();
  });

  function applyZoom(z) {
    root.style.setProperty("--fs", z + "px");
    $$(".zoom-grp button").forEach(x => x.classList.toggle("on", x.dataset.z === String(z)));
  }
  const savedZoom = safeLS("get", "oc4-zoom");
  if (savedZoom) applyZoom(savedZoom);
  $$(".zoom-grp button").forEach(b => {
    b.addEventListener("click", () => {
      applyZoom(b.dataset.z);
      safeLS("set", "oc4-zoom", b.dataset.z);
    });
  });

  $("#tb-print").addEventListener("click", () => window.print());
  $("#shPrint").addEventListener("click", () => window.print());

  // Gaveta mobile sincronizada com o índice (sem duplicar o título Navegação)
  const drawerLinks = $("#drawerLinks");
  drawerLinks.innerHTML = "";
  Array.from($("#toc").children).forEach(el => {
    if (!el.classList.contains("toc-label")) drawerLinks.appendChild(el.cloneNode(true));
  });
  function openDrawer() {
    $("#drawer").classList.add("on");
    $("#sheet").classList.add("on");
    document.body.style.overflow = "hidden";
    $("#menuBtn").setAttribute("aria-expanded", "true");
    const closeBtn = $("#drawerClose");
    if (closeBtn) closeBtn.focus();
  }
  function closeDrawer() {
    $("#drawer").classList.remove("on");
    $("#sheet").classList.remove("on");
    document.body.style.overflow = "";
    $("#menuBtn").setAttribute("aria-expanded", "false");
  }
  $("#menuBtn").addEventListener("click", openDrawer);
  if ($("#drawerClose")) $("#drawerClose").addEventListener("click", closeDrawer);
  $("#sheet").addEventListener("click", closeDrawer);
  $$("#drawerLinks a").forEach(a => a.addEventListener("click", closeDrawer));

  // Modal de revisão
  const revModal = $("#revModal");
  $("#openRev").addEventListener("click", () => { revModal.classList.add("on"); document.body.style.overflow = "hidden"; });
  const closeModal = () => { revModal.classList.remove("on"); document.body.style.overflow = ""; };
  $("#revClose").addEventListener("click", closeModal);
  revModal.addEventListener("click", e => { if (e.target === revModal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeDrawer(); closeModal(); gtip.classList.remove("show"); } });

  // Rolagem e destaque sincronizado (Desktop + Mobile)
  const tocIds = new Set($$("#toc a").map(a => (a.getAttribute("href") || "").replace("#", "")));
  const sections = $$("main section[id]").filter(s => tocIds.has(s.id));
  const allTocLinks = $$("#toc a, #drawerLinks a");
  let rafScroll = false;
  function onScroll() {
    if (rafScroll) return;
    rafScroll = true;
    requestAnimationFrame(() => {
      rafScroll = false;
      const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      $("#progress").style.width = Math.min(Math.max(max > 0 ? (h.scrollTop / max) * 100 : 0, 0), 100) + "%";
      $("#toTop").classList.toggle("show", h.scrollTop > 560);
      let cur = sections.length ? sections[0].id : "";
      if (max > 0 && h.scrollTop >= max - 24 && sections.length) {
        cur = sections[sections.length - 1].id;
      } else {
        for (let i = 0; i < sections.length; i++) {
          if (sections[i].getBoundingClientRect().top <= 160) cur = sections[i].id;
        }
      }
      allTocLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
  $("#toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Garante visibilidade imediata ao navegar via âncoras internas
  document.addEventListener("click", e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute("href").slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (target) {
      target.classList.add("in");
      const sec = target.closest("section");
      if (sec) sec.classList.add("in");
    }
  });

  /* ============================ GLOSSÁRIO INLINE (.gt) ============================ */
  const GMAP = {};
  D.GLOSS.forEach(g => { GMAP[g[0].toLowerCase()] = g; });
  function findGloss(k) {
    if (!k) return null;
    const key = k.toLowerCase();
    if (GMAP[key]) return GMAP[key];
    const alias = D.GLOSS_ALIASES[key];
    if (alias && GMAP[alias]) return GMAP[alias];
    for (const gm in GMAP) { if (gm.indexOf(key) > -1) return GMAP[gm]; }
    return null;
  }
  // Validação automática + acessibilidade por teclado nos termos .gt
  $$(".gt").forEach(el => {
    if (!findGloss(el.dataset.g)) {
      console.warn("Tooltip sem entrada no GLOSS:", el.dataset.g);
      el.classList.remove("gt");
      return;
    }
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    el.setAttribute("aria-describedby", "gtip");
  });
  const gtip = $("#gtip");
  let gtipT;
  function showGtip(el) {
    const g = findGloss(el.dataset.g);
    if (!g) return;
    gtip.innerHTML = "<b>" + esc(g[0]) + "</b>" + esc(g[1]) +
      '<div style="margin-top:6px;padding-top:6px;border-top:1px dashed var(--line);font-size:.75rem;color:var(--txt-3)">💡 ' +
      esc(g[2]) + ' · <a href="#referencia">ver glossário</a></div>';
    gtip.classList.add("show");
    const r = el.getBoundingClientRect(), w = gtip.offsetWidth, h = gtip.offsetHeight;
    let l = Math.max(10, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 10));
    let t = r.bottom + 8;
    if (t + h > window.innerHeight - 10) t = r.top - h - 8;
    gtip.style.left = l + "px";
    gtip.style.top = Math.max(10, t) + "px";
  }
  const hideGtip = () => { clearTimeout(gtipT); gtipT = setTimeout(() => gtip.classList.remove("show"), 240); };
  document.addEventListener("mouseover", e => { const el = e.target.closest(".gt"); if (el) { clearTimeout(gtipT); showGtip(el); } });
  document.addEventListener("mouseout", e => { if (e.target.closest(".gt")) hideGtip(); });
  document.addEventListener("focusin", e => { const el = e.target.closest(".gt"); if (el) { clearTimeout(gtipT); showGtip(el); } });
  document.addEventListener("focusout", e => { if (e.target.closest(".gt") && !gtip.contains(e.relatedTarget)) hideGtip(); });
  document.addEventListener("keydown", e => {
    const el = e.target.closest(".gt");
    if (el && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      clearTimeout(gtipT);
      showGtip(el);
    }
  });
  document.addEventListener("click", e => {
    const el = e.target.closest(".gt");
    if (el) showGtip(el);
    else if (!e.target.closest("#gtip")) gtip.classList.remove("show");
  });
  gtip.addEventListener("mouseleave", hideGtip);

  /* ============================ STATE HANDOFF PARA O GERADOR ============================ */
  function openGeneratorWith(preset) {
    if (!preset) return;
    if (preset.nivel) $("#selNivel").value = preset.nivel;
    if (preset.alvo) {
      STATE.genAlvo = preset.alvo;
      $$("#segAlvo button").forEach(b => b.classList.toggle("on", b.dataset.v === preset.alvo));
    }
    if (preset.pauta && D.PAUTAS[preset.pauta]) $("#selPauta").value = preset.pauta;
    if (preset.tom) {
      STATE.genTom = preset.tom;
      $$("#segTom button").forEach(b => b.classList.toggle("on", b.dataset.v === preset.tom));
    }
    if (preset.mun !== undefined) $("#inMun").value = preset.mun;
    if (preset.uf !== undefined) $("#inUf").value = preset.uf;
    if (preset.mat !== undefined) $("#inMat").value = preset.mat;
    if (preset.nome !== undefined) $("#inNome").value = preset.nome;
    if (preset.impacto !== undefined) $("#inImp").value = preset.impacto;
    if (preset.link !== undefined) $("#inLink").value = preset.link;
    if (preset.valor !== undefined) {
      $("#inValor").value = preset.valor;
      $("#ckValor").checked = Boolean(preset.valor);
    }
    syncGenFields();
    generateText(false);
    $("#gerador").classList.add("in");
    $("#gerador").scrollIntoView({ behavior: "smooth", block: "start" });
    toast("Gerador pré-configurado para o seu caso!", "✍️");
  }

  // Botões da Escada de Cobrança conectados ao Gerador
  $$("[data-gen-preset]").forEach(btn => {
    btn.addEventListener("click", () => {
      try { openGeneratorWith(JSON.parse(btn.dataset.genPreset)); } catch (e) {}
    });
  });

  /* ============================ 01 · TESTE DA CANETA ============================ */
  const CANETA_OPTS = [
    { k: "mun", l: "Municipal" },
    { k: "amb", l: "Compartilhado" },
    { k: "exe", l: "Executivo Fed." },
    { k: "leg", l: "Legislativo Fed." },
    { k: "jud", l: "Judiciário" }
  ];
  let ci = 0;
  const canetaState = safeLS("get", "oc4-caneta") || {};

  function labelCaneta(k) {
    const o = CANETA_OPTS.find(x => x.k === k);
    return o ? o.l : k;
  }
  function updateCanetaScore() {
    const keys = Object.keys(canetaState);
    if (!keys.length) { $("#scenScore").textContent = ""; return; }
    let ok = 0;
    keys.forEach(idx => { if (D.SCEN[idx] && canetaState[idx] === D.SCEN[idx].a) ok++; });
    $("#scenScore").innerHTML = 'Seu desempenho salvo: <span class="kpi-inline">' + ok + "/" + keys.length + "</span> (" + Math.round((ok / keys.length) * 100) + "%)";
    if (keys.length >= 3) $("#canetaShare").style.display = "flex";
  }
  function renderCaneta() {
    const s = D.SCEN[ci];
    $("#scenMeta").textContent = "Caso " + (ci + 1) + " de " + D.SCEN.length;
    const esp = $("#scenEsfera");
    esp.textContent = s.esfera;
    esp.className = "pill " + (s.esfera === "Municipal" ? "ok" : s.esfera === "Compartilhado" ? "warn" : "");
    $("#scenQ").textContent = s.q;

    const box = $("#scenOpts");
    box.innerHTML = "";
    const chosen = canetaState[ci];
    CANETA_OPTS.forEach(o => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "opt"; b.textContent = o.l; b.dataset.k = o.k;
      if (chosen) {
        b.disabled = true;
        if (o.k === s.a) b.classList.add("right");
        else if (o.k === chosen) b.classList.add("wrong");
      } else {
        b.addEventListener("click", () => {
          const right = o.k === s.a;
          canetaState[ci] = o.k;
          safeLS("set", "oc4-caneta", canetaState);
          Array.from(box.children).forEach(c => {
            c.disabled = true;
            if (c.dataset.k === s.a) c.classList.add("right");
          });
          if (!right) b.classList.add("wrong");
          toast(right ? "Alvo correto!" : "Veja quem segura a caneta abaixo.", right ? "✅" : "🎯");
          showCanetaAns(right);
          renderCanetaDots();
          updateCanetaScore();
        });
      }
      box.appendChild(b);
    });
    if (chosen) showCanetaAns(chosen === s.a);
    else $("#scenAns").classList.remove("show");
    renderCanetaDots();
    updateCanetaScore();
  }
  function showCanetaAns(right) {
    const s = D.SCEN[ci], a = $("#scenAns");
    a.innerHTML =
      '<div class="at">' + (right ? "✓ Alvo identificado" : "→ Responsável principal: " + labelCaneta(s.a)) + "</div>" +
      '<p style="font-size:.87rem;margin-bottom:8px">' + esc(s.x) + "</p>" +
      '<p style="font-size:.84rem;color:var(--txt-3);margin-bottom:12px"><strong style="color:var(--txt-2)">Como agir:</strong> ' + esc(s.f) + "</p>" +
      '<button type="button" class="mini-btn" id="canetaToGen">✍️ Gerar cobrança para este tipo de caso →</button>';
    a.classList.add("show");
    $("#canetaToGen").addEventListener("click", () => openGeneratorWith(s.genPreset));
  }
  function renderCanetaDots() {
    const d = $("#scenDots");
    d.innerHTML = "";
    D.SCEN.forEach((s, i) => {
      const el = document.createElement("i");
      if (i === ci) el.classList.add("on");
      if (canetaState[i]) el.classList.add(canetaState[i] === s.a ? "ok" : "err");
      el.addEventListener("click", () => { ci = i; renderCaneta(); });
      d.appendChild(el);
    });
  }
  $("#scenNext").addEventListener("click", () => { ci = (ci + 1) % D.SCEN.length; renderCaneta(); });
  $("#scenPrev").addEventListener("click", () => { ci = (ci - 1 + D.SCEN.length) % D.SCEN.length; renderCaneta(); });
  $("#scenRand").addEventListener("click", () => {
    let n; do { n = Math.floor(Math.random() * D.SCEN.length); } while (n === ci && D.SCEN.length > 1);
    ci = n; renderCaneta();
  });
  renderCaneta();

  /* ============================ 02 · LOCALIZADOR CÍVICO (27 UFs) ============================ */
  (function () {
    const sel = $("#locUf");
    sel.innerHTML = '<option value="">Selecione a UF…</option>' +
      Object.keys(D.UFS).sort().map(uf => '<option value="' + uf + '">' + uf + " — " + esc(D.UFS[uf].nome) + "</option>").join("");

    if (STATE.loc.cidade) $("#locCidade").value = STATE.loc.cidade;
    if (STATE.loc.uf && D.UFS[STATE.loc.uf]) sel.value = STATE.loc.uf;

    const normCity = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();

    function resolveCourt(uf, info, cityLabel) {
      if (info.tcm && info.tcmScope === "estado") {
        return {
          b: "TCM-" + uf + " (Municípios)",
          s: "Tribunal de Contas dos Municípios de " + info.nome + " (fiscaliza prefeituras e câmaras do estado).",
          u: info.tcm,
          l: "Abrir TCM-" + uf + " ↗"
        };
      }
      if (info.tcm && info.tcmScope === "capital") {
        const isCapital = normCity(cityLabel) === normCity(info.capital);
        if (isCapital) {
          const name = uf === "RJ" ? "TCMRio (Capital)" : "TCM-" + uf + " (Capital)";
          return {
            b: name,
            s: "Tribunal de Contas do Município de " + info.capital + " (fiscaliza a capital; demais cidades usam TCE-" + uf + ").",
            u: info.tcm,
            l: "Abrir " + (uf === "RJ" ? "TCMRio" : "TCM-" + uf) + " ↗"
          };
        }
        return {
          b: "TCE-" + uf,
          s: "Tribunal de Contas de " + info.nome + " (fiscaliza " + cityLabel + " e os demais municípios fora da capital).",
          u: info.tce,
          l: "Abrir TCE-" + uf + " ↗"
        };
      }
      const label = uf === "DF" ? "TCDF" : "TCE-" + uf;
      return {
        b: label,
        s: "Tribunal de Contas que fiscaliza contas e contratos em " + info.nome + ".",
        u: info.tce,
        l: "Abrir " + label + " ↗"
      };
    }

    function renderLocalizador(save) {
      const cidade = $("#locCidade").value.trim();
      const uf = sel.value;
      if (!uf || !D.UFS[uf]) {
        if (save) toast("Escolha ao menos o Estado (UF) para localizar os órgãos.", "⚠️");
        return;
      }
      const info = D.UFS[uf];
      const cityLabel = cidade || info.capital;
      if (save) {
        STATE.loc = { cidade: cidade, uf: uf };
        safeLS("set", "oc4-loc", STATE.loc);
        // Sincroniza automaticamente com o Gerador
        if (cidade) $("#inMun").value = cidade;
        $("#inUf").value = uf;
        generateText(false);
      }

      const qPref = encodeURIComponent('portal transparência prefeitura "' + cityLabel + '" ' + uf);
      const qEsic = encodeURIComponent('e-SIC ouvidoria prefeitura "' + cityLabel + '" ' + uf);
      const qCam = encodeURIComponent('câmara municipal "' + cityLabel + '" ' + uf);
      const court = resolveCourt(uf, info, cityLabel);

      const cards = [
        { b: "Transparência da Prefeitura", s: "Contratos, licitações, obras e folha de " + cityLabel + "/" + uf + ".", u: "https://www.google.com/search?q=" + qPref, l: "Localizar portal ↗" },
        { b: "e-SIC / Ouvidoria Municipal", s: "Canal oficial para pedidos LAI (20+10 dias) direto na prefeitura.", u: "https://www.google.com/search?q=" + qEsic, l: "Localizar e-SIC ↗" },
        { b: "Câmara Municipal de " + cityLabel, s: "Vereadores, audiências públicas da LOA/LDO e atas de votação.", u: "https://www.google.com/search?q=" + qCam, l: "Localizar Câmara ↗" },
        court,
        { b: "Ministério Público (" + uf + ")", s: "MPE de " + info.nome + " para denúncias de patrimônio público e saúde/educação.", u: info.mpe, l: "Abrir MPE-" + uf + " ↗" },
        { b: "Radar Atricon (Diretório Oficial)", s: "Acesso verificado aos portais de transparência de todas as cidades.", u: "https://radardatransparencia.atricon.org.br", l: "Abrir Radar ↗" }
      ];

      const out = $("#locOut");
      out.style.display = "block";
      out.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
        '<strong>Canais para ' + esc(cityLabel) + "/" + esc(uf) + "</strong>" +
        '<button type="button" class="mini-btn" id="locToGen">✍️ Gerar cobrança para ' + esc(cityLabel) + " →</button></div>" +
        '<div class="loc-grid">' +
        cards.map(c => '<div class="loc-card"><b>' + esc(c.b) + "</b><span>" + esc(c.s) + '</span><a class="mini-btn" href="' + esc(c.u) + '" target="_blank" rel="noopener noreferrer">' + esc(c.l) + "</a></div>").join("") +
        "</div>";

      $("#locToGen").addEventListener("click", () => {
        openGeneratorWith({ nivel: "lai", alvo: "mun", pauta: "obras_mun", mun: cityLabel, uf: uf });
      });
    }

    $("#locBtn").addEventListener("click", () => renderLocalizador(true));
    if (STATE.loc.uf) renderLocalizador(false);
  })();

  /* ============================ 04 · 1ª CHECAGEM E PORTAIS ============================ */
  (function () {
    const done = Boolean(safeLS("get", "oc4-check1"));
    function syncCheck(isDone) {
      $("#checkDoneBtn").textContent = isDone ? "✓ 1ª checagem concluída!" : "✓ Concluí minha 1ª checagem";
      $("#checkDoneMsg").textContent = isDone ? "Excelente — você já consultou uma fonte primária oficial." : "";
    }
    syncCheck(done);
    $("#checkDoneBtn").addEventListener("click", () => {
      const next = !Boolean(safeLS("get", "oc4-check1"));
      safeLS("set", "oc4-check1", next);
      syncCheck(next);
      if (next) toast("Primeira checagem registrada!", "⚡");
    });
  })();

  let activeCat = "";
  function renderToolChips() {
    const w = $("#toolTags");
    w.innerHTML = "";
    D.TOOL_CATS.forEach(c => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "fchip" + (activeCat === c.id ? " on" : "");
      b.textContent = c.label;
      b.setAttribute("aria-pressed", String(activeCat === c.id));
      b.addEventListener("click", () => { activeCat = c.id; renderToolChips(); renderTools(); });
      w.appendChild(b);
    });
  }
  function renderTools() {
    const q = ($("#toolSearch").value || "").toLowerCase().trim();
    let list = D.TOOLS.filter(t => {
      const hay = (t.n + " " + t.d + " " + t.tags.join(" ") + " " + t.u).toLowerCase();
      return (!activeCat || t.cat === activeCat) && (!q || hay.includes(q));
    });
    if ($("#toolSort").value === "az") list = list.slice().sort((a, b) => a.n.localeCompare(b.n, "pt-BR"));
    const g = $("#toolGrid");
    g.innerHTML = "";
    $("#toolEmpty").style.display = list.length ? "none" : "block";
    list.forEach(t => {
      const d = document.createElement("div");
      d.className = "tool" + (t.local ? " local-hl" : "");
      d.innerHTML =
        '<div class="tt"><span class="fav">' + esc(t.c) + "</span><span>" + esc(t.n) + "</span></div>" +
        '<div class="td">' + esc(t.d) + "</div>" +
        '<div class="tacts"><a href="' + t.u + '" target="_blank" rel="noopener">Abrir ↗</a><button type="button" data-u="' + t.u + '">Copiar link</button></div>';
      d.querySelector("button[data-u]").addEventListener("click", function () { copyText(this.dataset.u, "Link copiado!"); });
      g.appendChild(d);
    });
  }
  $("#toolSearch").addEventListener("input", renderTools);
  $("#toolSort").addEventListener("change", renderTools);
  renderToolChips();
  renderTools();

  /* ============================ 05 · GERADOR CONDICIONAL E DOSSIÊ ============================ */
  // Pautas agrupadas (Local primeiro!)
  (function () {
    const sel = $("#selPauta");
    const groups = {};
    Object.keys(D.PAUTAS).forEach(k => {
      const g = D.PAUTAS[k].grupo;
      if (!groups[g]) groups[g] = [];
      groups[g].push({ k, n: D.PAUTAS[k].n });
    });
    sel.innerHTML = Object.keys(groups).map(g =>
      '<optgroup label="' + esc(g) + '">' +
      groups[g].map(p => '<option value="' + p.k + '">' + esc(p.n.charAt(0).toUpperCase() + p.n.slice(1)) + "</option>").join("") +
      "</optgroup>"
    ).join("");

    // Botões de exemplo preenchido
    const exBox = $("#genExamples");
    Object.keys(D.GEN_EXAMPLES).forEach(k => {
      const ex = D.GEN_EXAMPLES[k];
      const b = document.createElement("button");
      b.type = "button"; b.className = "mini-btn"; b.textContent = ex.label;
      b.addEventListener("click", () => openGeneratorWith(ex));
      exBox.appendChild(b);
    });

    // Pré-preenche cidade/UF salvos
    if (STATE.loc.cidade) $("#inMun").value = STATE.loc.cidade;
    if (STATE.loc.uf) $("#inUf").value = STATE.loc.uf;
  })();

  // Regras de visibilidade condicional por modelo (ZERO controles inativos!)
  const GEN_RULES = {
    lai:    { alvo: true,  tom: false, impacto: false, link: true,  valor: true,  prazo: true,  divul: false, varBtn: false },
    tc:     { alvo: false, tom: false, impacto: true,  link: true,  valor: true,  prazo: false, divul: false, varBtn: false },
    mail:   { alvo: true,  tom: true,  impacto: true,  link: true,  valor: true,  prazo: true,  divul: true,  varBtn: true  },
    cons:   { alvo: false, tom: false, impacto: true,  link: true,  valor: false, prazo: false, divul: false, varBtn: false },
    pub:    { alvo: true,  tom: false, impacto: true,  link: true,  valor: true,  prazo: false, divul: false, varBtn: true  },
    dossie: { alvo: false, tom: false, impacto: true,  link: true,  valor: true,  prazo: false, divul: false, varBtn: false }
  };

  function syncGenFields() {
    const nv = $("#selNivel").value;
    const r = GEN_RULES[nv] || GEN_RULES.lai;
    $("#wrapAlvo").style.display = r.alvo ? "block" : "none";
    $("#wrapTom").style.display = r.tom ? "block" : "none";
    $("#wrapImpacto").style.display = r.impacto ? "block" : "none";
    $("#lbCkLink").style.display = r.link ? "flex" : "none";
    $("#lbCkValor").style.display = r.valor ? "flex" : "none";
    $("#lbCkPrazo").style.display = r.prazo ? "flex" : "none";
    $("#lbCkDivul").style.display = r.divul ? "flex" : "none";
    $("#wrapExtras").style.display = (r.link || r.valor || r.prazo || r.divul) ? "block" : "none";
    $("#wrapInLink").style.display = (r.link && $("#ckLink").checked) ? "block" : "none";
    $("#wrapInValor").style.display = (r.valor && $("#ckValor").checked) ? "block" : "none";
    $("#genAgain").style.display = r.varBtn ? "inline-flex" : "none";
  }

  function generateText(announce) {
    const nv = $("#selNivel").value;
    const r = GEN_RULES[nv] || GEN_RULES.lai;
    const P = D.PAUTAS[$("#selPauta").value] || D.PAUTAS.obras_mun;
    const A = D.ALVOS[STATE.genAlvo] || D.ALVOS.mun;
    const T = D.TONS[STATE.genTom] || D.TONS.tecnico;

    const mun = $("#inMun").value.trim() || "[MUNICÍPIO]";
    const uf = ($("#inUf").value.trim() || "[UF]").toUpperCase();
    const mat = $("#inMat").value.trim() || "[CONTRATO / EMENDA / PL / DOCUMENTO]";
    const nome = $("#inNome").value.trim() || "[SEU NOME OU COLETIVO]";
    const imp = $("#inImp").value.trim() || "[DESCREVER IMPACTO CONCRETO NO BAIRRO/CIDADE]";
    const linkVal = $("#inLink").value.trim() || "[COLE O LINK OFICIAL .gov.br / .leg.br]";
    const valorVal = $("#inValor").value.trim() || "R$ [INSERIR VALOR E ANO]";
    const data = new Date().toLocaleDateString("pt-BR");

    const cLink = r.link && $("#ckLink").checked;
    const cVal = r.valor && $("#ckValor").checked;
    const cPrazo = r.prazo && $("#ckPrazo").checked;
    const cDiv = r.divul && $("#ckDivul").checked;
    const L = [];

    if (nv === "lai") {
      L.push("Destinatário: " + A.ch + (STATE.genAlvo === "exe" ? "" : " / " + A.t));
      L.push("Assunto: Pedido de acesso à informação — Lei nº 12.527/2011 (LAI)"); L.push("");
      L.push("Prezados,"); L.push("");
      L.push("Com base no art. 5º, XXXIII, da Constituição Federal e na Lei nº 12.527/2011, solicito informações em formato aberto sobre " + P.n + ", referentes a " + mun + "/" + uf + ":"); L.push("");
      L.push("1) Situação atualizada, valores autorizado, empenhado, liquidado e pago;");
      L.push("2) Cópia ou link do contrato, instrumento, plano de trabalho ou ata vinculada à referência: " + mat + ";");
      L.push("3) Cronograma físico-financeiro, prazo previsto de execução e eventual justificativa de paralisação ou atraso."); L.push("");
      if (cLink) L.push("Fonte consultada em " + data + ": " + linkVal);
      if (cVal) L.push("Valor identificado: " + valorVal);
      if (cPrazo) L.push("Prazo legal de referência: 20 dias, prorrogáveis por 10 dias mediante justificativa (art. 11, §1º da Lei 12.527/2011).");
      L.push(""); L.push("Atenciosamente,"); L.push(nome + " — " + mun + "/" + uf + " — " + data);
    } else if (nv === "tc") {
      L.push("AO TRIBUNAL DE CONTAS (TCE / TCM / TCU)"); L.push("");
      L.push("Manifestante: " + nome + " (" + mun + "/" + uf + ")");
      L.push("Assunto: Comunicação de possível irregularidade na execução de recurso público."); L.push("");
      L.push("1. DOS FATOS");
      L.push("Consta nos registros públicos referência a " + P.n + " (" + mat + ") vinculada a " + mun + "/" + uf + ".");
      L.push("Situação verificada: " + imp + ".");
      if (cVal) L.push("Valor envolvido: " + valorVal + ".");
      L.push(""); L.push("2. DOCUMENTOS ANEXOS");
      if (cLink) L.push("a) Consulta oficial em " + data + " — URL: " + linkVal);
      L.push("b) Referência / documento / protocolo: " + mat);
      L.push(""); L.push("3. DO PEDIDO");
      L.push("Requeiro o recebimento desta comunicação e a apuração técnica cabível na forma da lei (com preservação de sigilo da identidade, se cabível)."); L.push("");
      L.push(mun + "/" + uf + ", " + data + "."); L.push(nome);
    } else if (nv === "mail") {
      const vIdx = STATE.genVar % 2;
      L.push("Assunto: Pedido de esclarecimento — " + mat + " (" + mun + "/" + uf + ")"); L.push("");
      L.push(A.v + ","); L.push("");
      L.push(T.ab); L.push("");
      if (vIdx === 0) {
        L.push("Acompanho " + P.n + " (referência: " + mat + "), considerando que " + P.i + ".");
      } else {
        L.push("Venho solicitar informações objetivas sobre " + P.n + ", com base no registro " + mat + ".");
      }
      if (cLink) L.push("Fonte consultada em " + data + ": " + linkVal);
      if (cVal) L.push("Valor identificado: " + valorVal);
      L.push("Impacto observado em " + mun + "/" + uf + ": " + imp); L.push("");
      L.push("Perguntas objetivas:");
      L.push("1) Qual o posicionamento técnico e os fundamentos adotados sobre o caso?");
      L.push("2) Quais providências concretas e prazos estão previstos?");
      if (cPrazo) {
        L.push("");
        L.push("Solicito retorno por este canal no prazo de 15 dias úteis.");
      }
      if (cDiv) {
        L.push("Informo que este pedido e a resposta integral poderão ser divulgados para fins de transparência.");
      }
      L.push(""); L.push(T.fe); L.push(""); L.push(nome + " — " + mun + "/" + uf + " — " + data);
    } else if (nv === "cons") {
      L.push("Manifestação em consulta ou audiência pública — " + mat); L.push("");
      L.push("Sou cidadão(ã) em " + mun + "/" + uf + " e registro contribuição técnica sobre " + P.n + "."); L.push("");
      if (cLink) L.push("Fonte de referência (" + data + "): " + linkVal);
      L.push("Impacto concreto em " + mun + "/" + uf + ": " + imp); L.push("");
      L.push("Proposta objetiva: [DESCREVER AJUSTE OU PEDIDO DE ESCLARECIMENTO]."); L.push("");
      L.push("Requeiro o registro formal desta manifestação nos termos da Lei nº 13.460/2017."); L.push("");
      L.push(nome + " — " + mun + "/" + uf + " — " + data);
    } else if (nv === "pub") {
      const vIdx = STATE.genVar % 2;
      L.push("[" + data + "] " + mun + "/" + uf); L.push("");
      if (vIdx === 0) {
        L.push("FATO: registro oficial em " + mat + " sobre " + P.n + (cLink ? " (" + linkVal + ")" : "") + ".");
        if (cVal) L.push("VALOR: " + valorVal + ".");
        L.push("IMPACTO: em " + mun + "/" + uf + ", " + imp);
        L.push("PERGUNTA: " + A.t + ", qual a justificativa técnica e o prazo para solução?");
      } else {
        L.push("O que diz o documento oficial (" + mat + "): " + P.n + (cLink ? " — fonte: " + linkVal : "") + ".");
        if (cVal) L.push("Recurso envolvido: " + valorVal + ".");
        L.push("O que isso muda na prática em " + mun + "/" + uf + ": " + imp);
        L.push("Cobrança direta a " + A.t + ": quais critérios e prazos sustentam essa decisão?");
      }
      L.push(""); L.push("— " + nome);
    } else {
      // Dossiê de 1 página
      L.push("DOSSIÊ CÍVICO DE 1 PÁGINA — " + mun.toUpperCase() + "/" + uf);
      L.push("Data de extração: " + data + " · Responsável: " + nome);
      L.push("=".repeat(40)); L.push("");
      L.push("1. RESUMO FACTUAL");
      L.push("Tema: " + P.n + " (" + mat + ").");
      L.push("Impacto local: " + imp);
      if (cVal) L.push("Valor identificado: " + valorVal);
      L.push(""); L.push("2. REGISTRO DE PROVAS E FONTES");
      L.push("- Documento principal: " + mat);
      if (cLink) L.push("- Link oficial conferido em " + data + ": " + linkVal);
      L.push("- Anexos salvos em pasta local: [prints com URL visível + PDFs oficiais]");
      L.push(""); L.push("3. PERGUNTAS OBJETIVAS AO ÓRGÃO");
      L.push("1) Qual a situação físico-financeira atualizada?");
      L.push("2) Quais medidas corretivas e prazos estão formalizados?");
      L.push(""); L.push("4. CANAL DE RETIFICAÇÃO E METODOLOGIA");
      L.push("Dados extraídos exclusivamente de fontes públicas oficiais. Correções fundamentadas serão incorporadas integralmente.");
    }

    const txt = L.join("\n");
    $("#genOut").textContent = txt;
    $("#genCount").textContent = txt.length + " caracteres · ~" + Math.max(1, Math.round(txt.length / 900)) + " min de leitura";
    $("#waGen").href = "https://wa.me/?text=" + encodeURIComponent(txt);
    if (announce) toast("Texto atualizado. Confira os campos entre colchetes.", "⚡");
  }

  $$("#segAlvo button").forEach(b => b.addEventListener("click", () => {
    $$("#segAlvo button").forEach(x => x.classList.remove("on"));
    b.classList.add("on"); STATE.genAlvo = b.dataset.v; generateText(false);
  }));
  $$("#segTom button").forEach(b => b.addEventListener("click", () => {
    $$("#segTom button").forEach(x => x.classList.remove("on"));
    b.classList.add("on"); STATE.genTom = b.dataset.v; generateText(false);
  }));
  $("#selNivel").addEventListener("change", () => { syncGenFields(); generateText(false); });
  ["ckLink", "ckValor", "ckPrazo", "ckDivul"].forEach(id => $("#" + id).addEventListener("change", () => { syncGenFields(); generateText(false); }));
  ["selPauta", "inMun", "inUf", "inMat", "inNome", "inImp", "inLink", "inValor"].forEach(id => $("#" + id).addEventListener("input", () => generateText(false)));
  $("#genBtn").addEventListener("click", () => generateText(true));
  $("#genAgain").addEventListener("click", () => { STATE.genVar++; generateText(true); });
  $("#copyGen").addEventListener("click", () => {
    copyText($("#genOut").textContent, "Texto copiado!");
    $("#genShare").style.display = "flex";
  });
  syncGenFields();
  generateText(false);

  /* ============================ 06 · PLANO DE 30 DIAS (FÓRMULA CORRIGIDA) ============================ */
  let picked = safeLS("get", "oc4-plan") || [];
  if (!Array.isArray(picked)) picked = [];
  (function () {
    const box = $("#dimPick");
    D.DIM.forEach((d, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.innerHTML = d.ic + " " + esc(d.n);
      if (picked.includes(i)) b.classList.add("on");
      b.addEventListener("click", () => {
        const k = picked.indexOf(i);
        if (k > -1) { picked.splice(k, 1); b.classList.remove("on"); }
        else {
          if (picked.length >= 3) { toast("Escolha no máximo 3 frentes por ciclo de 30 dias.", "⚠️"); return; }
          picked.push(i); b.classList.add("on");
        }
        safeLS("set", "oc4-plan", picked);
        if (picked.length) buildPlan(false);
        else $("#planOut").style.display = "none";
      });
      box.appendChild(b);
    });
  })();

  function buildPlan(announce) {
    const sel = picked.map(i => D.DIM[i]).filter(Boolean);
    if (!sel.length) return;
    // Correção algébrica: (b.imp - b.esf) - (a.imp - a.esf)
    const ord = sel.slice().sort((a, b) => (b.imp - b.esf) - (a.imp - a.esf));
    const hoje = new Date(), fmt = d => d.toLocaleDateString("pt-BR");
    const L = [
      "PLANO DE ATUAÇÃO CÍVICA — 30 DIAS (O Cidadão)",
      "Gerado em " + fmt(hoje) + (STATE.loc.uf ? " · Território: " + (STATE.loc.cidade || "Estado") + "/" + STATE.loc.uf : ""),
      "Ordem automática: maior impacto com menor esforço primeiro.",
      "=".repeat(40), ""
    ];
    ord.forEach((d, i) => {
      const ini = new Date(hoje.getTime() + (i * 9 + 1) * 864e5);
      const fim = new Date(hoje.getTime() + (i * 9 + 9) * 864e5);
      L.push("ETAPA 0" + (i + 1) + " — " + d.n.toUpperCase() + " (" + fmt(ini) + " a " + fmt(fim) + ")");
      L.push("  • Ação inicial: " + d.start);
      d.steps.forEach((st, idx) => L.push("  " + (idx + 1) + ") " + st));
      L.push("  • Ferramentas: " + d.tools);
      L.push("  • Cuidado: " + d.arm);
      L.push("");
    });
    L.push("FECHAMENTO DO MÊS: consolide seus prints e protocolos no Dossiê de 1 página (Seção 05).");
    $("#planTxt").textContent = L.join("\n");
    $("#planOut").style.display = "block";
    if (announce) { toast("Plano de 30 dias gerado!", "🗓️"); $("#planOut").scrollIntoView({ behavior: "smooth", block: "center" }); }
  }
  $("#planGen").addEventListener("click", () => { if (!picked.length) toast("Escolha de 1 a 3 frentes acima.", "⚠️"); else buildPlan(true); });
  $("#planCopy").addEventListener("click", () => { const t = $("#planTxt").textContent.trim(); if (!t) toast("Gere o plano primeiro.", "⚠️"); else copyText(t, "Plano copiado!"); });
  $("#planClear").addEventListener("click", () => {
    picked = []; safeLS("set", "oc4-plan", []);
    $$("#dimPick button").forEach(b => b.classList.remove("on"));
    $("#planOut").style.display = "none"; toast("Plano limpo.", "↺");
  });
  if (picked.length) buildPlan(false);

  /* ============================ 07 · RADAR DE BRASÍLIA ============================ */
  // Contagem regressiva
  (function () {
    const m1 = new Date("2026-12-17T12:00:00-03:00");
    const m2 = new Date("2027-02-01T10:00:00-03:00");
    const m3 = new Date("2027-04-15T12:00:00-03:00");
    function paint() {
      const now = new Date();
      let target = m3, msg = d => "Janela de referência da LDO 2028 em cerca de <strong>" + d + " dias</strong>.", src = "Ciclo orçamentário anual (LDO enviada em abril).";
      if (now < m1) {
        target = m1; msg = d => "Faltam <strong>" + d + " dias</strong> para a data prevista de votação da LOA 2027 na CMO.";
        src = "Referência: cronograma da CMO (relator-geral: Sen. Eduardo Braga).";
      } else if (now < m2) {
        target = m2; msg = d => "Faltam <strong>" + d + " dias</strong> para a posse da 58ª legislatura e eleição das Mesas (01/02/2027).";
        src = "Referência: Constituição Federal e calendário legislativo 2027.";
      }
      const diff = Math.max(0, target - now);
      const d = Math.floor(diff / 864e5), h = Math.floor((diff % 864e5) / 36e5), m = Math.floor((diff % 36e5) / 6e4);
      $("#countBox").innerHTML = [["dias", d], ["horas", h], ["min", m]].map(x => '<div class="cd"><b>' + String(x[1]).padStart(2, "0") + "</b><span>" + x[0] + "</span></div>").join("");
      $("#countTxt").innerHTML = msg(d);
      $("#countSrc").textContent = src;
    }
    paint();
    setInterval(paint, 30000);
  })();

  // Cards NOW com expiração automática (expiresAt)
  (function () {
    const g = $("#nowGrid");
    D.NOW.forEach(n => {
      const exp = isExpired(n.expiresAt);
      const d = document.createElement("div");
      d.className = "now-item" + (exp ? " expired" : "");
      const pillClass = exp ? "" : (n.p || "");
      const pillText = exp ? "encerrado · " + n.tag : n.tag;
      d.innerHTML =
        '<div class="nh"><span class="pill ' + pillClass + '">' + esc(pillText) + "</span><h3>" + esc(n.t) + "</h3></div>" +
        '<p style="font-size:.85rem">' + esc(n.d) + "</p>" +
        '<p style="font-size:.83rem;color:var(--txt-3);margin-bottom:10px"><strong style="color:var(--acc)">Ação:</strong> ' + esc(n.a) + "</p>" +
        (n.preset
          ? '<button type="button" class="mini-btn" data-now-gen> ' + esc(n.lb) + " →</button>"
          : '<a class="mini-btn" href="' + n.l + '">' + esc(n.lb) + " →</a>");
      if (n.preset) d.querySelector("[data-now-gen]").addEventListener("click", () => openGeneratorWith(n.preset));
      g.appendChild(d);
    });

    // Linha do tempo
    const tl = $("#tlBox");
    D.TIMELINE.forEach(t => {
      const exp = isExpired(t.expiresAt);
      const d = document.createElement("div");
      d.className = "tl-i" + (t.hot && !exp ? " hot" : "");
      d.innerHTML = '<div class="tl-d">' + esc(t.d) + (exp ? " · encerrado" : "") + '</div><div class="tl-t">' + esc(t.t) + '</div><div class="tl-x">' + esc(t.x) + "</div>";
      tl.appendChild(d);
    });

    // Papéis decisórios
    $("#rolesBox").innerHTML = D.ROLES_GUIDE.map(r =>
      '<div class="role-mini"><b>' + esc(r.cargo) + "</b><span style='color:var(--txt-2)'>" + esc(r.poder) + "</span><br><span style='color:var(--acc)'>→ " + esc(r.como) + "</span></div>"
    ).join("");
  })();

  // Mapa do Poder com fallback garantido
  let houseKey = "ele27";
  const apiCache = { cam: null, sen: null };
  const PAL = ["#2fe08f", "#ff6b6b", "#59a7ff", "#ffcc4d", "#a685ff", "#00cec9", "#fd79a8", "#74b9ff", "#e17055", "#feca57"];

  function renderHouse() {
    let H = D.HOUSES_STATIC.ele27;
    if (houseKey === "cam") H = apiCache.cam || D.HOUSES_STATIC.cam_fallback;
    else if (houseKey === "sen") H = apiCache.sen || D.HOUSES_STATIC.sen_fallback;

    $("#pmTitle").textContent = H.title;
    $("#pmSub").textContent = H.sub;
    $("#pmApi").textContent = H.src;

    const box = $("#barsBox");
    box.innerHTML = "";
    H.data.slice(0, 12).forEach((p, i) => {
      const pc = (p.v / H.total) * 100;
      const row = document.createElement("div");
      row.className = "bar-row"; row.tabIndex = 0; row.setAttribute("role", "button");
      row.innerHTML =
        '<div class="bl"><span>' + esc(p.n) + "</span><span>" + pc.toFixed(1) + "% · <b>" + p.v + "</b></span></div>" +
        '<div class="track">' + (H.maj ? '<span class="maj-mark" style="left:' + (H.maj / H.total * 100) + '%"></span>' : "") +
        '<i class="fill" style="width:' + Math.min(pc, 100) + "%;background:" + (p.cor || PAL[i % PAL.length]) + '"></i></div>';
      const showDet = () => {
        $$("#barsBox .bar-row").forEach(x => x.classList.remove("sel"));
        row.classList.add("sel");
        const dist = Math.max(0, (H.maj || 0) - p.v);
        $("#pmDetail").innerHTML =
          '<span class="eyebrow b" style="margin-bottom:8px">Bancada selecionada</span>' +
          "<h3>" + esc(p.n) + " · " + p.v + " cadeiras</h3>" +
          '<p style="font-size:.84rem"><strong>Distância até a maioria absoluta:</strong> ' + dist + " votos.</p>" +
          (p.d ? '<p style="font-size:.85rem">' + esc(p.d) + "</p>" : "") +
          '<div class="call info" style="margin:10px 0 0"><div class="ct">🎯 Como cobrar na prática</div><p style="font-size:.83rem">' +
          esc(p.p || "Identifique o parlamentar do seu estado nessa legenda e cobre posição nominal em comissão ou plenário.") + "</p></div>";
      };
      row.addEventListener("click", showDet);
      row.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); showDet(); } });
      box.appendChild(row);
    });
  }

  async function fetchAPIs() {
    try {
      const r = await fetch("https://dadosabertos.camara.leg.br/api/v2/deputados?itens=600&ordem=DESC&ordenarPor=idLegislatura", { headers: { Accept: "application/json" } });
      if (r.ok) {
        const j = await r.json(), list = (j && j.dados) || [];
        if (list.length) {
          const map = {};
          list.forEach(x => { const k = x.siglaPartido || "Outros"; map[k] = (map[k] || 0) + 1; });
          const data = Object.keys(map).map(k => ({ n: k, v: map[k] })).sort((a, b) => b.v - a.v);
          data.forEach((c, i) => { c.cor = PAL[i % PAL.length]; });
          apiCache.cam = { title: "Câmara · " + list.length + " em exercício (ao vivo)", sub: "Dados ao vivo da Câmara dos Deputados.", total: list.length, maj: 257, src: "✅ Atualizado via dadosabertos.camara.leg.br", data };
        }
      }
    } catch (e) {}
    try {
      const r = await fetch("https://legis.senado.leg.br/dadosabertos/senador/lista/atual.json", { headers: { Accept: "application/json" } });
      if (r.ok) {
        const j = await r.json();
        const rootObj = j && (j.ListaParlamentarEmExercicio || j.ComposicaoAtual) ? (j.ListaParlamentarEmExercicio || j.ComposicaoAtual) : null;
        let pars = rootObj && rootObj.Parlamentares ? rootObj.Parlamentares.Parlamentar : null;
        if (pars && !Array.isArray(pars)) pars = [pars];
        if (pars && pars.length) {
          const map = {};
          pars.forEach(x => {
            const id = x.IdentificacaoParlamentar || {};
            const k = id.SiglaPartidoParlamentar || id.SiglaPartido || "Outros";
            map[k] = (map[k] || 0) + 1;
          });
          const data = Object.keys(map).map(k => ({ n: k, v: map[k] })).sort((a, b) => b.v - a.v);
          data.forEach((c, i) => { c.cor = PAL[i % PAL.length]; });
          apiCache.sen = { title: "Senado · " + pars.length + " em exercício (ao vivo)", sub: "Dados ao vivo do Senado Federal.", total: pars.length, maj: 41, src: "✅ Atualizado via legis.senado.leg.br", data };
        }
      }
    } catch (e) {}
    renderHouse();
  }

  $$("#pmSeg button").forEach(b => b.addEventListener("click", () => {
    $$("#pmSeg button").forEach(x => { x.classList.remove("on"); x.setAttribute("aria-selected", "false"); });
    b.classList.add("on"); b.setAttribute("aria-selected", "true");
    houseKey = b.dataset.h; renderHouse();
  }));
  $("#pmReload").addEventListener("click", () => { toast("Atualizando dados oficiais…", "↻"); fetchAPIs(); });
  renderHouse();
  if (window.fetch) fetchAPIs();

  // Trilho da Decisão conectado a Portais e Gerador
  let pipeIdx = 1;
  function renderPipe() {
    const box = $("#pipeBox");
    box.innerHTML = "";
    D.PIPE.forEach((p, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "pipe-n" + (i === pipeIdx ? " on" : "");
      b.innerHTML = '<span class="pn">' + p.s + '</span><span class="pt">' + p.n + "</span>";
      b.addEventListener("click", () => { pipeIdx = i; renderPipe(); });
      box.appendChild(b);
    });
    const p = D.PIPE[pipeIdx];
    $("#pipeOut").innerHTML =
      '<div style="font-size:.74rem;font-weight:700;color:var(--acc);text-transform:uppercase;margin-bottom:4px">' + esc(p.s + " · " + p.p) + "</div>" +
      '<h3 style="margin-bottom:8px">' + esc(p.n) + "</h3>" +
      '<p style="font-size:.86rem"><strong>Quem decide:</strong> ' + esc(p.w) + "<br><strong>Como entrar:</strong> " + esc(p.e) + "<br><strong>Janela:</strong> " + esc(p.t) + "</p>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<button type="button" class="mini-btn" id="pipePortal">🔗 Ver portais desta etapa</button>' +
      '<button type="button" class="mini-btn" id="pipeGen">✍️ Gerar texto para esta etapa</button></div>';
    $("#pipePortal").addEventListener("click", () => {
      activeCat = p.toolCat || ""; renderToolChips(); renderTools();
      $("#portais").classList.add("in");
      $("#portais").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("#pipeGen").addEventListener("click", () => openGeneratorWith(p.genPreset));
  }
  renderPipe();

  /* ============================ 08 · QUIZ, GLOSSÁRIO E FAQ ============================ */
  const CAT_LABELS = { local: "Municipal", controle: "Controle & Leis", seguranca: "Segurança", orcamento: "Orçamento", legislativo: "Legislativo" };
  const QMODES = [
    { k: "rapido", n: "Rápido", q: 6, d: "6 questões essenciais." },
    { k: "completo", n: "Completo", q: 12, d: "12 questões equilibradas." },
    { k: "desafio", n: "Desafio", q: 20, d: "Banco completo (20 questões)." }
  ];
  let qMode = null, qPool = [], qi = 0, qs = 0, qLocked = false, qAns = [];

  function renderQuizSetup() {
    const best = safeLS("get", "oc4-quiz-best");
    $("#quizBox").innerHTML =
      (best ? '<p class="note" style="margin:0 0 10px;color:var(--gold)">🏅 Melhor marca: ' + best.score + "/" + best.total + " (" + best.pct + "%) · " + esc(best.mode) + "</p>" : "") +
      '<h3 style="margin-bottom:12px">Teste seus conhecimentos</h3>' +
      '<div class="mode-cards">' + QMODES.map(m =>
        '<button type="button" class="mode" data-k="' + m.k + '"><span class="pill ok" style="margin-bottom:8px">' + m.q + ' questões</span><strong style="display:block;font-size:1rem">' + m.n + '</strong><span style="font-size:.82rem;color:var(--txt-3)">' + m.d + "</span></button>"
      ).join("") + '</div><p class="note">Atalhos: <kbd>1</kbd>–<kbd>4</kbd> respondem · <kbd>Enter</kbd> avança</p>';
    $$(".mode").forEach(b => b.addEventListener("click", () => startQuiz(b.dataset.k)));
  }
  function startQuiz(k) {
    qMode = QMODES.find(m => m.k === k) || QMODES[0];
    qPool = shuffle(D.QUIZ).slice(0, qMode.q).map(q => {
      const sh = shuffle(q.o.map((_, i) => i));
      return { q: q.q, c: q.c, d: q.d, e: q.e, s: q.s, o: sh.map(i => q.o[i]), a: sh.indexOf(q.a) };
    });
    qi = 0; qs = 0; qAns = []; renderQuizQ();
  }
  function renderQuizQ() {
    if (qi >= qPool.length) { renderQuizResult(); return; }
    const q = qPool[qi], letters = ["A", "B", "C", "D"]; qLocked = false;
    $("#quizBox").innerHTML =
      '<div class="q-top"><span>Questão ' + (qi + 1) + " de " + qPool.length + " · " + esc(qMode.n) + '</span><span>' + esc(CAT_LABELS[q.c] || q.c) + " · Acertos: " + qs + "</span></div>" +
      '<div class="q-bar"><i style="width:' + (qi / qPool.length * 100) + '%"></i></div>' +
      '<div class="q-text">' + esc(q.q) + "</div>" +
      '<div class="q-opts">' + q.o.map((o, i) => '<button type="button" class="q-opt" data-i="' + i + '"><strong>' + letters[i] + "</strong><span>" + esc(o) + "</span></button>").join("") + "</div>" +
      '<div class="q-fb" id="qFb" role="status" aria-live="polite"></div>' +
      '<div style="margin-top:16px;display:none" id="qNextWrap"><button type="button" class="btn btn-p" id="qNext">Próxima →</button></div>';
    $$(".q-opt").forEach(b => b.addEventListener("click", () => answerQuiz(+b.dataset.i)));
  }
  function answerQuiz(i) {
    if (qLocked) return; qLocked = true;
    const q = qPool[qi], ok = i === q.a, opts = $$(".q-opt");
    opts.forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add("ok"); });
    if (!ok && opts[i]) opts[i].classList.add("bad");
    if (ok) qs++;
    qAns.push({ q: q.q, ok, yours: q.o[i], right: q.o[q.a], exp: q.e, sec: q.s });
    $("#qFb").innerHTML = (ok ? "<strong>✓ Correto.</strong> " : "<strong>✗ Não é essa.</strong> ") + esc(q.e) + ' <a href="' + q.s + '">Rever seção →</a>';
    $("#qFb").classList.add("show");
    $("#qNextWrap").style.display = "block";
    const nb = $("#qNext");
    nb.textContent = qi + 1 >= qPool.length ? "Ver resultado 🏁" : "Próxima →";
    nb.focus();
    nb.addEventListener("click", () => { qi++; renderQuizQ(); });
  }
  function renderQuizResult() {
    const tot = qPool.length, pct = Math.round((qs / tot) * 100);
    const best = safeLS("get", "oc4-quiz-best");
    if (!best || pct > best.pct) safeLS("set", "oc4-quiz-best", { score: qs, total: tot, pct, mode: qMode.n });
    $("#quizBox").innerHTML =
      '<div style="text-align:center;margin-bottom:18px"><h3>Resultado: ' + qs + " de " + tot + " (" + pct + '%)</h3>' +
      '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px">' +
      '<button type="button" class="btn btn-p" id="qRetry">↺ Refazer</button>' +
      '<button type="button" class="btn btn-g" id="qMenu">⚙ Trocar modo</button>' +
      '<button type="button" class="btn btn-g" data-share-btn>🔗 Compartilhar guia</button></div></div>' +
      qAns.map((a, idx) =>
        '<div class="call ' + (a.ok ? "" : "danger") + '" style="margin:8px 0"><div class="ct">' + (idx + 1) + ". " + esc(a.q) + "</div>" +
        '<p style="font-size:.82rem">' + (a.ok ? "✅ Correto. " : "❌ Correta: <strong>" + esc(a.right) + "</strong>. ") + esc(a.exp) + ' <a href="' + a.sec + '">Rever →</a></p></div>'
      ).join("");
    $("#qRetry").addEventListener("click", () => startQuiz(qMode.k));
    $("#qMenu").addEventListener("click", () => { qMode = null; renderQuizSetup(); });
    bindShareButtons();
  }
  document.addEventListener("keydown", e => {
    if (!qMode || e.target.matches("input,select,textarea")) return;
    if (!qLocked && ["1", "2", "3", "4"].includes(e.key)) {
      const i = +e.key - 1;
      if (qPool[qi] && i < qPool[qi].o.length) answerQuiz(i);
    } else if (qLocked && e.key === "Enter") {
      const b = $("#qNext"); if (b) b.click();
    }
  });
  renderQuizSetup();

  // Glossário
  function renderGloss() {
    const q = ($("#glSearch").value || "").toLowerCase().trim();
    const g = $("#glGrid"); g.innerHTML = "";
    const list = D.GLOSS.filter(x => !q || (x[0] + " " + x[1] + " " + x[2]).toLowerCase().includes(q));
    list.forEach(x => {
      const d = document.createElement("div"); d.className = "gl-i";
      d.innerHTML = '<span class="term">' + esc(x[0]) + '</span><p class="def">' + esc(x[1]) + '</p><span class="use">💡 ' + esc(x[2]) + "</span>";
      g.appendChild(d);
    });
    if (!list.length) g.innerHTML = '<p class="note">Nenhum termo encontrado.</p>';
  }
  $("#glSearch").addEventListener("input", renderGloss);
  renderGloss();

  // FAQ
  (function () {
    const b = $("#faqBox");
    D.FAQ.forEach((f, i) => {
      const d = document.createElement("div"); d.className = "acc";
      d.innerHTML = '<button type="button" aria-expanded="false"><span>' + String(i + 1).padStart(2, "0") + "</span>" + esc(f[0]) + '<span class="ic">+</span></button>' +
        '<div class="body"><div class="body-in"><p style="font-size:.9rem;margin:0">' + esc(f[1]) + "</p></div></div>";
      b.appendChild(d);
    });
    $$(".acc > button").forEach(btn => {
      btn.addEventListener("click", () => {
        const acc = btn.parentElement, body = acc.querySelector(".body"), open = acc.classList.contains("open");
        acc.classList.toggle("open", !open);
        btn.setAttribute("aria-expanded", String(!open));
        body.style.maxHeight = open ? "0" : (body.scrollHeight + 40) + "px";
      });
    });
  })();

  /* ============================ COMPARTILHAMENTO ============================ */
  const pgUrl = location.href.split("#")[0] || ".";
  const pgMsg = "O Cidadão — Guia Prático de Controle Social e Ação Cívica (sem partido e sem jargão): " + pgUrl;
  $("#shCopy").addEventListener("click", () => copyText(pgUrl, "Link copiado!"));
  $("#shWa").href = "https://wa.me/?text=" + encodeURIComponent(pgMsg);
  function bindShareButtons() {
    $$("[data-share-btn]").forEach(btn => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => copyText(pgMsg, "Texto e link copiados para enviar no WhatsApp!"));
    });
  }
  bindShareButtons();
/* ============================ ACABAMENTO VISUAL v4.1 ============================ */
  (function () {
    // 1. Confete leve (sem bibliotecas externas)
    function miniConfetti(count) {
      if (reduceMotion) return;
      const cols = ["#2fe08f", "#ffcc4d", "#59a7ff", "#a685ff", "#ff6b6b"];
      const n = count || 42;
      for (let i = 0; i < n; i++) {
        const d = document.createElement("div");
        d.className = "conf";
        d.style.left = (Math.random() * 100) + "vw";
        d.style.background = cols[i % cols.length];
        document.body.appendChild(d);
        const dur = 1600 + Math.random() * 1100, dl = Math.random() * 300;
        try {
          d.animate(
            [{ transform: "translateY(-16px) rotate(0deg)", opacity: 1 },
             { transform: "translateY(102vh) rotate(" + (540 + Math.random() * 540) + "deg)", opacity: 0.1 }],
            { duration: dur, delay: dl, easing: "cubic-bezier(.25,.6,.4,1)" }
          );
        } catch (e) {}
        setTimeout(() => { if (d.parentNode) d.remove(); }, dur + dl + 200);
      }
    }

    // 2. Animação de entrada das seções + marcação ✓ de seções visitadas
    const visited = new Set(safeLS("get", "oc4-visited") || []);
    function paintVisited() {
      $$("#toc a, #drawerLinks a").forEach(a => {
        const id = (a.getAttribute("href") || "").replace("#", "");
        if (visited.has(id)) a.classList.add("visited");
      });
    }
    paintVisited();

    if ("IntersectionObserver" in window) {
      const animSecs = $$("main section[id]:not(#inicio)");
      animSecs.forEach(s => s.classList.add("sec-anim"));
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          if (e.target.id && !visited.has(e.target.id)) {
            visited.add(e.target.id);
            safeLS("set", "oc4-visited", Array.from(visited));
            paintVisited();
          }
        });
      }, { threshold: 0.01, rootMargin: "0px 0px -20px 0px" });
      animSecs.forEach(s => io.observe(s));
    }

    // 4. Indicador de seção atual no celular (#mobSec) + pulso na barra de progresso
    const mobSec = $("#mobSec"), prog = $("#progress");
    const secLabels = {};
    $$("#toc a").forEach(a => {
      const id = (a.getAttribute("href") || "").replace("#", "");
      secLabels[id] = a.textContent.replace(/\s+/g, " ").trim();
    });
    let lastSecId = "";
    function syncMobSec() {
      const active = $("#toc a.on");
      const id = active ? (active.getAttribute("href") || "").replace("#", "") : "inicio";
      if (id !== lastSecId) {
        if (lastSecId && prog) {
          prog.classList.add("pop");
          setTimeout(() => prog.classList.remove("pop"), 320);
        }
        lastSecId = id;
        if (mobSec) {
          mobSec.textContent = secLabels[id] || "";
          mobSec.classList.toggle("show", id !== "inicio" && Boolean(secLabels[id]));
        }
      }
    }
    window.addEventListener("scroll", () => requestAnimationFrame(syncMobSec), { passive: true });
    syncMobSec();

    // 5. Comemoração leve na 1ª checagem e no resultado do Quiz (>= 70%)
    const checkBtn = $("#checkDoneBtn");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        if (safeLS("get", "oc4-check1")) miniConfetti(36);
      });
    }
    const quizBox = $("#quizBox");
    if (quizBox && "MutationObserver" in window) {
      new MutationObserver(() => {
        const h3 = quizBox.querySelector("h3");
        if (!h3 || !h3.textContent.includes("Resultado:")) return;
        const m = h3.textContent.match(/\((\d+)%\)/);
        if (m && Number(m[1]) >= 70) miniConfetti(55);
      }).observe(quizBox, { childList: true });
    }
  })();
})();
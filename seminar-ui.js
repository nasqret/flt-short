/* Fermat’s Last Theorem. Adapted from the proof reader in nasqret/riemann-rev.
   See assets/Reader-LICENSE.txt. Data and typography are local. */
(() => {
  'use strict';
  const doc = document;
  const $ = (s, r = doc) => r.querySelector(s);
  const h = (tag, cls, html) => { const e = doc.createElement(tag); if (cls) { e.className = cls; } if (html != null) { e.innerHTML = html; } return e; };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const KIND = { T: 'Theorem', L: 'Lemma', P: 'Proposition', C: 'Corollary', X: 'Statement', D: 'Definition', S: 'Setting',
    N: 'Conventions', R: 'Remark', E: 'Example', I: 'Input', B: 'Library' };
  const RESULT = new Set(['T', 'L', 'P', 'C', 'X']);
  const CLASS = { n: 'named result', s: 'substantial result', e: 'elementary fact', d: 'definition' };
  const trust = (ctx) => ctx.command === '\\htmlData';
  // the fields of mathematics: the reference categorical palette, in fixed order (validated for adjacent groups)
  const PALETTE = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'];
  const fieldColor = (k) => (k == null ? '#A9B6C4' : PALETTE[k % PALETTE.length]);
  const fieldName = (n) => (n.fd == null || !G.fields || !G.fields[n.fd] ? '' : G.fields[n.fd].name);
  const fieldTag = (n) => (n.fd == null ? '' : '<span class="fld" style="--fc:' + fieldColor(n.fd) + '">' + esc(fieldName(n)) + '</span>');
  const fieldDot = (n) => (n.fd == null ? '' : '<span class="fdot" style="--fc:' + fieldColor(n.fd) + '" title="' + esc(fieldName(n)) + '"></span>');
  let G = null, byId = new Map(), usedBy = [], store = null, KEY = 'flt-short';
  const panes = [];
  const stage = $('#panes');
  const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // ------------------------------------------------------------------ preferences (previews on hover), kept in this browser
  const PREF = 'flt-short:prefs';
  const prefs = (() => { try { return Object.assign({ previews: true }, JSON.parse(localStorage.getItem(PREF) || '{}')); } catch (e) { return { previews: true }; } })();
  const savePrefs = () => { try { localStorage.setItem(PREF, JSON.stringify(prefs)); } catch (e) { /* private mode */ } };

  // ------------------------------------------------------------------ data
  const getJSON = () => Promise.resolve(window.FLT_READING.graph);
  const noteShard = () => Promise.resolve(window.FLT_READING.note);
  const spShard = () => Promise.resolve(window.FLT_READING.steps);
  const libEntry = () => Promise.resolve(null);
  const N = (i) => G.nodes[i];
  const isLib = (n) => n.k === 'B';
  const slugOf = (n) => (n.n != null && n.n >= 0 ? G.notes[n.n].slug : null);
  const labelOf = (n) => n.id.slice(n.id.indexOf('/') + 1);
  const noteOf = (n) => (n.n != null && n.n >= 0 ? G.notes[n.n] : null);
  const chapterTitle = (num) => ((G.chapters || []).find((c) => c.numeral === num) || {}).title || '';
  const target = (i) => { const n = N(i); return n.k === 'I' && n.is && n.is.length === 1 ? n.is[0] : i; };
  function prefetch(t) {        // while the pointer rests on a reference, its statement is fetched: the click is then instant
    let i = null;
    if (t.dataset.n != null) { i = byId.get(t.dataset.n); } else if (t.dataset.i != null) { i = +t.dataset.i; }
    if (i == null || Number.isNaN(i) || !N(i)) { return; }
    const n = N(target(i));
    if (isLib(n)) { libEntry(n); } else if (slugOf(n)) { noteShard(slugOf(n)).catch(() => null); }
  }

  // ------------------------------------------------------------------ depth colours: one blue ramp, surface to bedrock
  function tone(L) {
    if (L == null) { return '#A3AFBD'; }
    const t = G.deepest ? L / G.deepest : 0;
    return 'hsl(211 ' + Math.round(46 + 14 * t) + '% ' + Math.round(63 - 45 * t) + '%)';
  }
  const ink = (L) => (L == null || (G.deepest ? L / G.deepest : 0) < 0.24 ? '#10253D' : '#FFFFFF');
  const chip = (n, cls) => '<span class="chip' + (n.L == null ? ' none' : '') + (cls ? ' ' + cls : '') + '" style="--tone:' + tone(n.L) + ';color:' + (n.L == null ? '' : ink(n.L)) + '">'
    + (cls === 'lay' ? (n.L == null ? 'off the descent' : 'Layer ' + n.L) : (n.L == null ? '–' : n.L)) + '</span>';

  // ------------------------------------------------------------------ text with formulas
  function texText(s) {        // a title or a short text written in TeX: html with formula spans
    const parts = String(s || '').split(/(?<!\\)\$/);
    return parts.map((p, k) => (k % 2 ? '<span class="m">' + esc(p) + '</span>' : esc(p
      .replace(/\\(emph|textit|kw)\{([^{}]*)\}/g, '$2').replace(/\\(textup|textrm|text|mbox)\{([^{}]*)\}/g, '$2')
      .replace(/~/g, ' ').replace(/---/g, '—').replace(/--/g, '–').replace(/``/g, '“').replace(/''/g, '”')
      .replace(/\\[,;:]/g, ' ').replace(/\\[A-Za-z]+\*?/g, '').replace(/[{}]/g, '')))).join('');
  }
  function overlayText(s) {   // a step of a structured proof: $…$ formulas and `Lean names`
    return String(s || '').split(/((?<!\\)\$[^$]+\$|`[^`]+`)/).map((p) => {
      if (p.startsWith('$') && p.endsWith('$') && p.length > 1) { return '<span class="m">' + esc(p.slice(1, -1)) + '</span>'; }
      if (p.startsWith('`') && p.endsWith('`') && p.length > 1) { return '<code>' + esc(p.slice(1, -1)) + '</code>'; }
      return esc(p);
    }).join('');
  }
  function typeset(root, macros, slug) {
    if (!window.katex) { return; }
    root.querySelectorAll('.m:not([data-k]), .dm:not([data-k])').forEach((e) => {
      const own = e.closest('[data-note]');                 // the title of a result of another note: its own macros
      if (own && own.dataset.note !== slug) { return; }
      const tex = e.textContent;
      e.dataset.k = '1';
      try {
        window.katex.render(tex, e, { displayMode: e.classList.contains('dm'), throwOnError: false, strict: 'ignore', trust, macros: macros || {} });
      } catch (err) { e.classList.add('bad'); e.textContent = tex; }
    });
    fitWide(root);
  }
  // A formula and the punctuation after it share a no-wrap wrapper (.nw), so the punctuation never starts a line.
  // Only a formula wider than the line it stands in may break between its terms (.brk), measured once it is drawn.
  function fitWide(root) {
    if (!root) { return; }
    const all = [...root.querySelectorAll('.nw')];
    all.forEach((e) => e.classList.remove('brk'));
    all.filter((e) => {
      const box = e.closest('p, div, li, td, h4');
      const w = box ? box.clientWidth : 0;
      return w > 0 && e.getBoundingClientRect().width > w + 1;
    }).forEach((e) => e.classList.add('brk'));
  }
  function typesetFor(root, slug) {
    if (!slug) { typeset(root, {}, null); return Promise.resolve(); }
    return noteShard(slug).then((sh) => typeset(root, sh.macros, slug)).catch(() => typeset(root, {}, slug));
  }
  function typesetAll(root, slug, macros) {     // the pane's own formulas, then each listed title with its note's macros
    if (macros) { typeset(root, macros, slug); }
    const others = new Set([...root.querySelectorAll('[data-note]')].map((e) => e.dataset.note).filter((s) => s !== slug));
    return Promise.all([...others].map((s) => typesetFor(root, s))).then(() => (macros ? null : typesetFor(root, slug)));
  }
  const leanNames = (h) => h.replace(/\b((?:Lib|New|Mathlib|Main|Statements)\.[A-Za-z0-9_.'’]+[A-Za-z0-9_])/g, '<code>$1</code>');
  const texOr = (e, f, plain) => (e && e.tex && e.tex[f] ? overlayText(e.tex[f]) : leanNames(esc(plain || '')));
  function mdText(s) {        // the reader's notes: paragraphs, $formulas$, **bold**, *italic*, `code`
    return String(s || '').trim().split(/\n\s*\n/).map((para) => '<p>' + para.split(/((?<!\\)\$\$[\s\S]+?\$\$|(?<!\\)\$[^$]+\$|`[^`]+`)/).map((p) => {
      if (/^\$\$[\s\S]+\$\$$/.test(p)) { return '<span class="dm">' + esc(p.slice(2, -2)) + '</span>'; }
      if (/^\$[^$]+\$$/.test(p)) { return '<span class="m">' + esc(p.slice(1, -1)) + '</span>'; }
      if (/^`[^`]+`$/.test(p)) { return '<code>' + esc(p.slice(1, -1)) + '</code>'; }
      return esc(p).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*]+)\*/g, '<i>$1</i>').replace(/\n/g, '<br>');
    }).join('') + '</p>').join('');
  }

  // ------------------------------------------------------------------ the reader's marks and notes
  function loadStore() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  let saveT = null;
  function save() {
    clearTimeout(saveT);
    saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* private mode */ } }, 150);
    counts();
  }
  function seen(i) { const id = N(i).id; if (!store.seen[id]) { store.seen[id] = Date.now(); save(); } }
  function counts() {
    const s = Object.keys(store.seen).length, d = Object.keys(store.dug).length, nn = Object.keys(store.notes).filter((k) => store.notes[k]).length;
    $('#progress').textContent = s ? s + (d ? ' · ' + d + '✓' : '') : '';
    $('#notecount').textContent = nn || d ? String(nn + d) : '';
    gaugeProgress();
  }
  function marks(root) {      // dots on references and rows: seen (blue) and digested (gold)
    root.querySelectorAll('a.r[data-n]').forEach((a) => {
      const i = byId.get(a.dataset.n);
      if (i == null) { return; }
      const id = N(target(i)).id;
      a.classList.toggle('seen', !!store.seen[id]);
      a.classList.toggle('dug', !!store.dug[id]);
    });
    root.querySelectorAll('.q[data-i] .dot').forEach((d) => {
      const id = N(+d.closest('.q').dataset.i).id;
      d.className = 'dot' + (store.dug[id] ? ' dug' : store.seen[id] ? ' seen' : '');
    });
    const open = new Set(panes.map((p) => p.i));
    root.querySelectorAll('.q[data-i]').forEach((q) => q.classList.toggle('open', open.has(+q.dataset.i)));
  }

  // ------------------------------------------------------------------ the gauge: one row per layer
  function buildGauge() {
    const g = $('#gauge');
    g.innerHTML = '<div class="gcap">surface<br>the theorem</div>';
    const max = Math.max(...G.counts), libBy = G.counts.map(() => 0);
    G.nodes.forEach((n) => { if (n.L != null && isLib(n)) { libBy[n.L] += 1; } });
    G.counts.forEach((c, L) => {
      const r = h('div', 'lrow');
      r.dataset.l = L;
      r.style.setProperty('--tone', tone(L));
      r.title = 'Layer ' + L + ': ' + (c - libBy[L]) + (c===1 ? ' reading' : ' readings') + (libBy[L] ? ', ' + libBy[L] + ' of the library' : '') + (L === G.deepest ? ' (the deepest)' : '') + '. Click for the map.';
      r.innerHTML = '<span class="ln">' + L + '</span><span class="lb"><i style="width:' + Math.max(8, Math.round(100 * Math.log(1 + c) / Math.log(1 + max))) + '%"></i><b></b></span>';
      r.addEventListener('click', () => openMap(L));
      g.appendChild(r);
    });
    g.insertAdjacentHTML('beforeend', '<div class="gcap bot">the deepest<br>layer</div>');
  }
  function gaugeProgress() {
    if (!G) { return; }
    const seenBy = new Array(G.counts.length).fill(0);
    for (const id of Object.keys(store.seen)) { const i = byId.get(id); if (i != null && N(i).L != null) { seenBy[N(i).L] += 1; } }
    doc.querySelectorAll('#gauge .lrow').forEach((r) => {
      const L = +r.dataset.l, i = r.querySelector('i'), b = r.querySelector('b');
      b.style.width = 'calc(' + i.style.width + ' * ' + (G.counts[L] ? seenBy[L] / G.counts[L] : 0).toFixed(4) + ')';
      r.title = r.title.replace(/( You have opened \d+\.)?$/, seenBy[L] ? ' You have opened ' + seenBy[L] + '.' : '');
    });
  }
  function gaugeOpen() {
    const on = new Set(panes.map((p) => N(p.i).L).filter((L) => L != null));
    doc.querySelectorAll('#gauge .lrow').forEach((r) => r.classList.toggle('on', on.has(+r.dataset.l)));
  }

  // ------------------------------------------------------------------ the stage: where each pane comes to rest, and the motion
  const paneW = () => (panes[0] ? panes[0].el.offsetWidth : 700);
  const spineW = () => { const s = panes[0] && panes[0].el.querySelector('.spine'); return s ? s.offsetWidth : 0; };
  const startLeft = (j) => Math.max(0, j * (paneW() - spineW()));     // pane j just after the stacked spines of 0..j-1
  function leftFor(k) {        // the scroll position that shows pane k whole; a covered pane never shows a sliver of its text
    const W = paneW(), S = spineW(), C = stage.clientWidth;
    let L = Math.min(startLeft(k), Math.max(0, (k + 1) * W - C));
    let j = 0;
    while (j < k && (j + 1) * W - L <= (j + 1) * S) { j += 1; }            // panes before j lie stacked, their spines showing
    const vis = Math.min(W, (j + 1) * W - L - j * S) - S;                   // how much of pane j's text shows beside pane j+1
    if (j < k && vis > 0 && vis < 0.45 * (W - S)) { L = startLeft(j + 1); }  // a sliver: stack pane j as well
    return L;
  }
  function firstShown() {      // the first pane that is not stacked under the next one
    const W = paneW(), S = spineW(), L = stage.scrollLeft;
    let j = 0;
    while (j < panes.length - 1 && (j + 1) * W - L <= (j + 1) * S + 1) { j += 1; }
    return j;
  }
  let anim = null;
  function animateTo(to, instant) {
    if (anim) { cancelAnimationFrame(anim); anim = null; }
    const from = stage.scrollLeft, d = to - from;
    if (instant || reduced || Math.abs(d) < 1) { stage.scrollLeft = to; navState(); return; }
    const dur = Math.min(560, 280 + Math.abs(d) * 0.16), t0 = performance.now();
    const step = (t) => {
      const x = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - x, 3);      // ease out: quick start, soft landing
      stage.scrollLeft = from + d * e;
      if (x < 1) { anim = requestAnimationFrame(step); } else { anim = null; navState(); }
    };
    anim = requestAnimationFrame(step);
  }
  ['wheel', 'touchstart', 'pointerdown'].forEach((t) => stage.addEventListener(t, () => { if (anim) { cancelAnimationFrame(anim); anim = null; } }, { passive: true }));
  function scrollToPane(k, instant) { spacer(); animateTo(leftFor(k), instant); }
  function prevPane() { const j = firstShown(); if (stage.scrollLeft > 2) { spacer(); animateTo(j > 0 ? startLeft(j - 1) : 0); } }
  function nextPane() {
    if (!panes.length) { return; }
    const end = leftFor(panes.length - 1);
    if (stage.scrollLeft < end - 2) { spacer(); animateTo(Math.min(end, startLeft(firstShown() + 1))); }
  }
  function spacer() {          // room after the last pane, so that it can come to rest at its place in the stack
    let sp = stage.querySelector('.spacer');
    if (!sp) { sp = h('div', 'spacer'); }
    stage.appendChild(sp);
    sp.style.flex = '0 0 ' + Math.max(0, stage.clientWidth - paneW()) + 'px';
  }

  // ------------------------------------------------------------------ panes
  function makePane(i, k) {
    const n = N(i);
    const el = h('section', 'pane loading k-' + n.k);
    el.style.setProperty('--i', k);
    el.style.setProperty('--z', k + 1);
    el.style.setProperty('--tone', tone(n.L));
    el.dataset.i = i;
    el.setAttribute('aria-label', n.d);
    const sp = h('div', 'spine', '<span><em>' + (n.L == null ? '·' : n.L) + '</em>&ensp;' + esc(n.d) + '</span>');
    sp.title = n.d + (n.L == null ? '' : ' · layer ' + n.L);
    sp.addEventListener('click', () => scrollToPane(+el.style.getPropertyValue('--i')));
    // what is known at once (the graph): the layer and the name; the statement follows when its note has arrived
    const body = h('div', 'pbody', '<header class="ph"><div class="meta">' + chip(n, 'lay') + fieldTag(n) + '</div><h2>'
      + (isLib(n) ? '<code>' + esc(n.d) + '</code>' : '<span class="lbl">' + esc(n.d) + '</span>') + '</h2></header>'
      + '<div class="skel" aria-hidden="true"><i></i><i></i><i></i><i></i></div>');
    el.append(sp, body);
    return { i, k, el, body };
  }
  function truncate(k) { while (panes.length > k) { panes.pop().el.remove(); } }
  function openAt(k, i, how) {
    i = target(i);
    if (panes[k] && panes[k].i === i) { scrollToPane(k); return; }
    hideCards();
    truncate(k);
    const p = makePane(i, k);
    panes.push(p);
    stage.insertBefore(p.el, stage.querySelector('.ghostpane, .spacer'));
    if (how !== 'instant' && !reduced) {
      p.el.classList.add('enter');
      p.el.addEventListener('animationend', () => p.el.classList.remove('enter'), { once: true });
    }
    fill(p);
    seen(i);
    after(how);
    requestAnimationFrame(() => scrollToPane(k, how === 'instant'));
  }
  function openPath(list, how) {
    hideCards();
    truncate(0);
    list.forEach((i, k) => { const p = makePane(target(i), k); panes.push(p); stage.insertBefore(p.el, stage.querySelector('.ghostpane, .spacer')); fill(p); seen(target(i)); });
    after(how);
    requestAnimationFrame(() => scrollToPane(panes.length - 1, how === 'replace' || how === 'instant'));
  }
  function ghost() {           // the empty place where the next layer opens
    const old = stage.querySelector('.ghostpane');
    if (old) { old.remove(); }
    if (panes.length !== 1) { return; }
    if (panes[0].i !== G.root) { return; }
    const g = h('aside', 'ghostpane', '<div class="guide"><div class="linecap">Layer 1 · Choose a case</div><h2>Four routes through the proof</h2>'
      + '<div class="paths"></div><div class="guidenote">Use <strong>Map</strong> to see all ' + G.nodes.length + ' readings, or press <kbd>G</kbd> to follow the next result. Your notes stay in this browser.</div></div>');
    [['compact','n ≥ 7','Two bounds at tolerance 1/16','The gap between powers leaves more room than the spectral bound permits.'],['five','n = 5','Descent for fifth powers','Take a fifth root and decrease the second coefficient.'],['cube','n = 3, 6','Descent for cubes','Lower the multiplicity at the ramified prime.'],['four','n = 4','Descent for fourth powers','Construct a smaller solution using two right triangles.']].forEach(([id,tag,title,caption]) => {
      const source = {compact:'Uses OpenAI · Spectral estimate', five:'Classical · FLT Short', cube:'Classical · Mathlib', four:'Classical · Mathlib'}[id];
      const btn = h('button','pathpick','<span>'+tag+' <em class="byline by-'+ (id==='compact' ? 'oai' : id==='five' ? 'descent' : 'mathlib') +'">'+source+'</em></span><b>'+title+'</b><small>'+caption+'</small>');
      btn.type = 'button';
      btn.addEventListener('click', () => openAt(1,byId.get(id)));
      g.querySelector('.paths').appendChild(btn);
    });
    stage.insertBefore(g, stage.querySelector('.spacer'));
  }
  // the browser's history holds the paths; its index here tells whether Back and Forward can go anywhere
  let hix = 0, hmax = 0;
  function after(how) {
    ghost();
    gaugeOpen();
    marks(stage);
    const active = N(panes[panes.length - 1].i);
    document.title = (active === N(G.root) ? 'Fermat’s Last Theorem · The proof in layers' : active.d + ' · Fermat’s Last Theorem');
    const hash = '#p=' + panes.map((p) => encodeURIComponent(N(p.i).id)).join(',');
    try { if (how === 'replace' || how === 'instant') { history.replaceState({ ix: hix }, '', hash); } else if (location.hash !== hash) { hix += 1; hmax = hix; history.pushState({ ix: hix }, '', hash); } } catch { /* local file viewers may restrict history */ }
    navState();
  }
  function pathTo(i) {
    const p = [i];
    const seenUp = new Set([i]);
    while (N(p[0]).up != null && !seenUp.has(N(p[0]).up)) { seenUp.add(N(p[0]).up); p.unshift(N(p[0]).up); }
    return p;
  }
  function goTo(i) {         // from the find box or the map: the way down from the root to i
    i = target(i);
    const n = N(i);
    if (n.L != null) { openPath(pathTo(i)); return; }
    openAt(panes.length, i);
  }
  function goHome() { if (G && !(panes.length === 1 && panes[0].i === G.root)) { openPath([G.root]); } }
  function quotedOrder(n, i) {   // what "Go deeper" walks through: the results the text quotes, those only the formal proof uses, then definitions
    const u = (n.u || []).filter((j) => j !== i), f = (n.f || []).filter((j) => j !== i && !u.includes(j));
    const [ru, du] = split(u), [rf] = split(f);
    return ru.concat(rf, du);
  }
  function deeper(p) {         // the next result to read: one that has not been opened, that opens further, one layer down
    if (!p) { return; }
    const n = N(p.i), order = quotedOrder(n, p.i);
    if (!order.length) { toast('The descent ends here: this result quotes nothing.'); return; }
    const opensOn = (j) => { const m = N(target(j)); return (m.u && m.u.length) || (m.f && m.f.length) ? 0 : 1; };
    const below = (j) => (n.L != null && N(target(j)).L === n.L + 1 ? 0 : 1);
    const ranked = order.map((j, k) => [j, opensOn(j), below(j), k]).sort((x, y) => x[1] - y[1] || x[2] - y[2] || x[3] - y[3]).map((x) => x[0]);
    const open = new Set(panes.map((q) => q.i));
    const next = ranked.find((j) => !store.seen[N(target(j)).id] && !open.has(target(j)));
    if (next == null) { toast('You have opened every result this proof quotes; here is the first again.'); }
    openAt(p.k + 1, next == null ? ranked[0] : next);
  }

  // ------------------------------------------------------------------ the content of a pane
  function rows(list, k) {
    return '<ul class="rows">' + list.map((i) => row(i)).join('') + '</ul>';
  }
  function row(i) {
    const n = N(i), nt = noteOf(n);
    const name = isLib(n) ? '<code>' + esc(n.d) + '</code>' : esc(n.d);
    const ttl = !isLib(n) && n.t ? ' <span class="ttl" data-note="' + esc(slugOf(n)) + '">' + texText(n.t) + '</span>' : '';
    const where = fieldDot(n) + (isLib(n) ? 'Library · ' + (CLASS[n.c] || 'declaration') : nt ? (nt.chapter ? nt.chapter + ' · ' : '') + esc(nt.title) : '');
    return '<li class="q" tabindex="0" data-i="' + i + '">' + chip(n) + '<span class="qt"><b>' + name + '</b>' + ttl + '<span class="qn">'
      + origin(n) + ' &nbsp; ' + where + '</span></span><span class="st"><span class="dot"></span></span></li>';
  }
  function split(list) {
    const res = [], defs = [];
    list.forEach((i) => { const n = N(i); (RESULT.has(n.k) || (isLib(n) && n.c !== 'd') ? res : defs).push(i); });
    return [res, defs];
  }
  function libSays(root) {     // the library rows: what each result says, from its file
    root.querySelectorAll('.q[data-i]').forEach((q) => {
      const n = N(+q.dataset.i);
      if (!isLib(n) || q.dataset.says) { return; }
      q.dataset.says = '1';
      libEntry(n).then((e) => {
        if (!e || !e.says) { return; }
        const typeset_ = e.tex && e.tex.says;
        const s = typeset_ ? overlayText(e.tex.says) : esc(e.says.length > 160 ? e.says.slice(0, 157) + '…' : e.says);
        q.querySelector('.qn').insertAdjacentHTML('beforebegin', ' <span class="ttl says">' + s + '</span>');
        typeset(q.querySelector('.says'), {}, null);
      });
    });
  }
  function findLinks(ref) {    // a reference as the catalogue writes it: search it, no address is guessed
    const q = encodeURIComponent(String(ref).replace(/\s+/g, ' ').slice(0, 220));
    return '<span class="find">find it: <a href="https://zbmath.org/?q=' + q + '" target="_blank" rel="noopener">zbMATH Open ↗</a> · '
      + '<a href="https://scholar.google.com/scholar?q=' + q + '" target="_blank" rel="noopener">Google Scholar ↗</a></span>';
  }
  function readHref(slug, label) { return 'fermat.pdf?v=9f5830714ace#page=' + N(byId.get(label)).p; }
  // The colored subject dot says what an argument is about. The text label says where the step comes from.
  function origin(n) {
    const src = n.origin;
    return '<span class="byline by-' + esc(src.group) + '">' + esc(src.label) + '</span>';
  }
  function attribution(n) {
    const s = n.origin;
    const link = s.cite ? ' <a href="' + esc(s.cite) + '" target="_blank" rel="noopener">Lean source ↗</a>' : '';
    return '<aside class="credit by-' + esc(s.group) + '" aria-label="Source of this step">'
        + '<a href="sources.html#' + (s.group === 'descent' ? 'five' : s.group === 'mathlib' ? 'classical' : s.group === 'oai' ? 'openai' : 'labels') + '" target="_blank" rel="noopener" class="keylink" title="How to read the source labels">' + origin(n) + '</a>'
        + '<div>' + esc(s.description) + link + '</div></aside>';
  }
  function paired(it) {
    if (!it.paired) return '';
    return '<details class="more leanrefs pair"><summary>Proof with Lean <span class="n">· '+it.paired.length+(it.paired.length===1?' declaration':' declarations')+'</span></summary>'
      +'<div class="selectbar"><button type="button" class="earlier" aria-label="Previous declaration">‹</button><select aria-label="Lean declaration">'+it.paired.map((s,i)=>'<option value="'+i+'">'+esc(s.name.replace(/^_private\..*?\.0\./,'').replace(/^(FermatGap\.|OAI\.NumberTheory\.(Beal\.|ExtendedRiemannHypothesis\.|Transcendence\.)?)/,''))+'</option>').join('')
      +'</select><button type="button" class="later" aria-label="Next declaration">›</button></div><div class="passage"></div></details>';
  }
  function bindReading(p,it) {
    const box=$('.pair',p.body);
    if(!box)return;
    const select=$('select',box),prev=$('.earlier',box),next=$('.later',box),out=$('.passage',box);
    function pick(i,step=0){
      const s=it.paired[i],r=s.reading,t=r&&r.steps[step],span=s.start===s.end?s.start:s.start+'–'+s.end;
      const link=s.origin==='Mathlib'?'https://github.com/leanprover-community/mathlib4/blob/'+window.FLT_READING.report.mathlib+'/'+s.file+'#L'+s.start+'-L'+s.end:'';
      select.selectedIndex=i;
      prev.disabled=!i;next.disabled=i+1===it.paired.length;
      const loc=esc(s.file)+' · '+span;
      let code=s.code.split('\n').map((line,j)=>{
        const n=s.start+j,marked=t&&n>=t.lines[0]&&n<=t.lines[1];
        return '<span class="code-line'+(marked?' marked':'')+'"><span class="line-no" aria-hidden="true">'+n+'</span><span>'+esc(line)+'</span></span>';
      }).join('');
      out.innerHTML='<div class="lean"><div class="lh"><span class="byline by-'+(s.origin.startsWith('OpenAI')?'oai':s.origin==='Mathlib'?'mathlib':'note')+'">'+esc(s.origin)+'</span><span>'+(link?'<a href="'+link+'" rel="noopener" target="_blank">'+loc+'</a>':loc)+'</span></div>'
        +(r?'<p class="rbtext">'+esc(r.text)+'</p>':'')
        +'<pre class="source" tabindex="0" aria-label="Lean source from '+esc(s.file)+'">'+code+'</pre></div>'
        +(r?'<div class="rbbox"><div class="stepbar"><button class="backstep" '+(step?'':'disabled')+' aria-label="Previous proof step">←</button><b>Readback · '+(step+1)+' of '+r.steps.length+' · '+(t.lines[0]===t.lines[1]?'line '+t.lines[0]:'lines '+t.lines.join('–'))+'</b><button class="forwardstep" '+(step+1===r.steps.length?'disabled':'')+' aria-label="Next proof step">→</button></div><p class="rbclaim">'+esc(t.claim)+'</p></div><details class="terms"><summary>Notation</summary><p>'+esc(window.FLT_READING.notation)+'</p></details>':'')
        +'<div class="rbactions">'+(s.index!==undefined?'<button class="jump" type="button">Direct dependencies</button>':'')+'<button type="button" class="clip">Copy Lean</button><a href="fermat-lean.zip" download>All sources ↓</a></div>';
      if(r){
        $('.backstep',out).onclick=()=>pick(i,step-1);
        $('.forwardstep',out).onclick=()=>pick(i,step+1);
        const first=$('.marked',out),pre=$('pre',out);
        if(first)pre.scrollTop=Math.max(0,first.offsetTop-46);
      }
      if(s.index!==undefined)$('.jump',out).onclick=()=>window.readKernel(s.index);
      $('.clip',out).onclick=async ev=>{const b=ev.currentTarget;try{await navigator.clipboard.writeText(s.code);b.textContent='Copied'}catch{b.textContent='Select the text above'}};
      prev.onclick=()=>pick(i-1);next.onclick=()=>pick(i+1);
    }
    select.onchange=()=>pick(select.selectedIndex);
    box.addEventListener('toggle',()=>{
      if (!box.open) return;
      const first=$('.marked',out),pre=$('pre',out);
      if(first)pre.scrollTop=Math.max(0,first.offsetTop-46);
    });
    pick(0);
  }
  function intro() {
    return '<section class="intro opening" aria-label="The complete proof with Lean"><strong>Complete proof · verified in Lean 4</strong>'
      + '<p>OpenAI’s spectral estimates settle the difficult comparison. FLT Short adapts them to Fermat’s equation. Both Lean proofs are complete. We are working to shorten the argument.</p>'
      + '<div class="inputs"><a class="r" href="#p=fermat,compact" data-n="compact">Start the proof</a><a href="#p=fermat,compact,compare" data-trail="compare">Spectral argument</a><a class="r" href="#p=fermat,shorter" data-n="shorter">Shorter route</a><a class="r" href="#p=fermat,replay" data-n="replay">Verify</a></div>'
      + '<p class="claim"><a href="fermat-lean.zip" download>Download Lean ↓</a> &nbsp;·&nbsp; <button class="kernelbtn" type="button" onclick="window.readKernel()">Explore Lean</button> &nbsp;·&nbsp; <a href="fermat.pdf?v=9f5830714ace" target="_blank" rel="noopener">Seminar PDF</a></p></section>';
  }
  function head(n, p, extra) {
    const nt = noteOf(n);
    const where = isLib(n) ? '<span class="where">Library · ' + esc(CLASS[n.c] || 'declaration') + '</span>'
      : '<span class="where">' + (nt.chapter ? 'Chapter ' + nt.chapter + ' · ' + esc(chapterTitle(nt.chapter)) + ' · ' : '')
        + '<a href="' + nt.href + '" target="_blank" rel="noopener" title="Open the related text in a new tab">' + esc(nt.title) + '</a></span>';
    const canDig = quotedOrder(n, p.i).length > 0;
    return '<header class="ph"><div class="meta">' + chip(n, 'lay') + fieldTag(n) + where + '</div>' + extra
      + '<div class="acts"><button class="dig" type="button" aria-pressed="' + !!store.dug[n.id] + '">Digested</button>'
      + (canDig ? '<button class="deeper" type="button" title="Open the next result this proof quotes that you have not opened yet, preferring those that lead further down (G)">Go deeper'
        + '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v9M4 8.5l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' : '')
      + (!isLib(n) && n.p ? '<a class="ghost" href="' + readHref(slugOf(n), labelOf(n)) + '" target="_blank" rel="noopener">Paper · p. ' + n.p + '</a>' : '')
      + '<button class="ghost openlean" type="button" aria-label="Open Lean references" title="Go to the Lean declarations for this reading">Lean ↓</button>'
      + '<a class="ghost guide-link" href="sources.html" target="_blank" rel="noopener">Sources</a>'
      + (p.k > 0 ? '<button class="ghost cls" type="button" title="Close this pane and those after it">Close</button>' : '') + '</div></header>';
  }
  function routeLinks(n, previous) {
    const keys = previous ? n.guide.usedBy : Object.keys(n.guide.uses);
    if (!keys.length) return '';
    return '<section class="quotes related"><h3>' + (previous ? 'Where this step is used' : 'What this step uses') + '</h3>' +
      keys.map(id => {
        const node = N(byId.get(id));
        const why = previous ? node.guide.uses[n.id] : n.guide.uses[id];
        const to = pathTo(byId.get(id)).map(j => N(j).id).join(',');
        const dest = previous ? ' data-trail="return"' : ' class="r" data-n="' + esc(id) + '"';
        return '<a' + dest + ' href="#p=' + esc(to) + '"><span class="refkey">' + esc(node.d) + ' · ' + esc(node.guide.title)
           + ' <span aria-hidden="true">→</span></span><span class="why">' + esc(why) + '</span></a>';
      }).join('') + '</section>';
  }
  function quotes(n, i) {
    return routeLinks(n, true) + routeLinks(n, false);
  }
  function purpose(n) {
    const g = n.guide;
    const jetFocus = ['spectral','directions','jetloss','jet','integral','local','metric','size'].includes(n.id);
    return '<div class="role"><a class="step-index" href="proof-graph.json" target="_blank" rel="noopener">Reading ' +
        g.number + ' of ' + G.nodes.length + '</a> ' + esc(g.role)
        + (jetFocus ? ' <a href="sources.html#jets" class="jet-link" target="_blank" rel="noopener">Follow a jet through the proof ↗</a>' : '') + '</div>';
  }

  function mine(n) {
    const txt = store.notes[n.id] || '';
    return '<section class="mine"><h3>My notes</h3><textarea placeholder="What does this say? Why is it true? Formulas in $…$." aria-label="My notes on ' + esc(n.d) + '">'
      + esc(txt) + '</textarea><div class="prev"></div><div class="hint">Kept in this browser only. Export them from “My notes” in the bar.</div></section>';
  }
  function bindPane(p, slug) {
    const n = N(p.i);
    p.body.querySelectorAll('a[data-trail]').forEach((a) => a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const path = a.hash.slice(3).split(',').map(id => byId.get(id));
      if (path.some(i => i == null)) return;
      e.preventDefault();
      openPath(path);
    }));
    const lean = p.body.querySelector('.leanrefs');
    const goLean = p.body.querySelector('.openlean');
    if (goLean && lean) {
      goLean.addEventListener('click', () => {
        lean.open = true;
        const top = lean.querySelector('summary');
        top.focus({preventScroll:true});
        p.body.scrollTop += top.getBoundingClientRect().top - p.body.getBoundingClientRect().top - 16;
      });
    } else if (goLean) { goLean.remove(); }
    const dig = p.body.querySelector('.dig');
    if (dig) { dig.addEventListener('click', () => toggleDug(p.i)); }
    const dp = p.body.querySelector('.deeper');
    if (dp) { dp.addEventListener('click', () => deeper(panes[+p.el.style.getPropertyValue('--i')])); }
    const cls = p.body.querySelector('.cls');
    if (cls) { cls.addEventListener('click', () => { const k = +p.el.style.getPropertyValue('--i'); truncate(k); after(); if (k > 0) { scrollToPane(k - 1); } }); }
    const ta = p.body.querySelector('.mine textarea'), prev = p.body.querySelector('.mine .prev');
    if (ta) {
      const show = () => { prev.innerHTML = mdText(ta.value); typesetFor(prev, slug); };
      show();
      ta.addEventListener('input', () => { store.notes[n.id] = ta.value; if (!ta.value) { delete store.notes[n.id]; } save(); clearTimeout(ta._t); ta._t = setTimeout(show, 250); });
    }
    p.body.querySelectorAll('details.sp').forEach((d) => d.addEventListener('toggle', () => { if (d.open && !d.dataset.done) { d.dataset.done = '1'; structured(d, n, slug); } }, { once: false }));
    p.body.querySelectorAll('details.more').forEach((d) => d.addEventListener('toggle', () => { if (d.open) { libSays(d); marks(d); } }));
  }
  function toggleDug(i) {
    const id = N(i).id;
    if (store.dug[id]) { delete store.dug[id]; } else { store.dug[id] = Date.now(); }
    save();
    doc.querySelectorAll('.pane').forEach((el) => { if (+el.dataset.i === i) { const b = el.querySelector('.dig'); if (b) { b.setAttribute('aria-pressed', String(!!store.dug[id])); } } });
    marks(stage);
  }
  async function fill(p) {
    const n = N(p.i);
    try {
      if (isLib(n)) { await fillLib(p); } else { await fillItem(p); }
    } catch (err) {
      p.body.innerHTML = '<p class="note-lead">Unable to open the result (' + esc(err.message) + '). <a href="fermat.pdf?v=9f5830714ace">Open the paper</a>.</p>';
    }
    p.el.classList.remove('loading');
  }
  async function fillItem(p) {
    const n = N(p.i), slug = slugOf(n), sh = await noteShard(slug), it = sh.items[labelOf(n)] || {};
    let html = p.k === 0 && p.i === G.root ? intro() : '';
    html += head(n, p, '<h2><span class="lbl">' + esc(n.d) + '</span>' + (it.ti ? ' <span class="ttl">(' + it.ti + ')</span>' : '') + '</h2>');
    html += purpose(n);
    html += '<div class="stmt k-' + n.k + '">' + (it.st || '') + '</div>';
    html += attribution(n);
    html += paired(it);
    if (n.k === 'I') {
      html += it.src ? '<p class="note-lead">Source, as the note gives it: ' + it.src + '</p>' : '';
      html += n.is && n.is.length ? '<section class="quotes"><h3>Where this is proved</h3>' + rows(n.is) + '</section>'
        : '<p class="note-lead">The note takes this for granted and names no Lean declaration for it; the note says where it comes from.</p>';
    }
    if (it.pf && it.pf.length) {
      const plainHead = (s) => s.replace(/<a [^>]*>([\s\S]*?)<\/a>/g, '$1');
      html += '<section class="proof"><h3>' + esc(it.heading || 'Proof') + '</h3>' + it.pf.map((pf) => (pf.head && pf.head !== 'Proof' ? '<p class="ph2">' + plainHead(pf.head) + '.</p>' : '') + pf.html).join('') + '</section>';
    } else if (RESULT.has(n.k)) {
      html += '<section class="proof"><h3>Proof</h3><p class="note-lead">The note states this without a proof of its own in this place; what its formal proof uses is listed below.</p></section>';
    }
    if (p.i === G.root) {
      html += '<p class="provenance"><b>What Lean checked.</b> In the main proof, <code>fermat_of_local</code> reduces the theorem to a single estimate. The lemma <code>local_input</code> proves it. The smaller exponents use no spectral argument. <a class="r" data-n="replay" href="#p=fermat,replay">Verify both proofs</a>.</p>';
    }
    html += quotes(n, p.i);
    const nsp = (it.lean || []).filter((l) => l.walk).length;
    if (nsp) { html += '<details class="more sp"><summary>Steps in the deduction</summary><div class="spbox"><p class="note-lead">Loading…</p></div></details>'; }
    if (it.lean && it.lean.length) {
      html += '<details class="more leanrefs"><summary>Lean references <span class="n">· ' + it.lean.length + (it.lean.length === 1 ? ' declaration' : ' declarations') + '</span></summary>' + '<p class="note-lead">Numbered passages quote the pinned public sources. Project names identify the steps that apply them here.</p>' + it.lean.map(leanBlock).join('') + '</details>';
    }
    if (sh.summary) {
      html += '<details class="more"><summary>About the note <span class="n">· ' + esc(noteOf(n).title) + '</span></summary>' + sh.summary
        + '<div class="links"><a href="' + noteOf(n).href + '" target="_blank" rel="noopener">Open the note beside its Lean text</a></div></details>';
    }
    html += mine(n);
    p.body.innerHTML = html;
    typesetAll(p.body, slug, sh.macros);
    marks(p.body);
    libSays(p.body.querySelector('.quotes') || p.body);
    bindPane(p, slug);
    bindReading(p,it);
  }
  function leanBlock(l) {
    const lines = l.lines ? ':' + l.lines[0] + (l.lines[1] !== l.lines[0] ? '–' + l.lines[1] : '') : '';
    const block = !l.statement ? '' : !l.lines ? '<pre>' + esc(l.statement) + '</pre>' :
      '<pre class="source" tabindex="0" aria-label="Lean source from ' + esc(l.file) + '">' + l.statement.split('\n').map((line, n) =>
        '<span class="code-line"><span class="line-no" aria-hidden="true">' + (n+l.lines[0]) + '</span><span>' + esc(line) + '</span></span>').join('\n') + '</pre>';
    return '<div class="lean"><div class="lh"><span class="byline by-' + (l.project==='OpenAI' ? 'oai' : l.project==='Mathlib' ? 'mathlib' : l.project==='FLT Short' ? 'descent' : 'note') + '">' + esc(l.project || 'This project') + '</span><code>' + esc(l.name) + '</code><span>' + esc(l.kind || '') + '</span><span>' + esc(l.file || '') + lines
      + '</span>' + (l.own ? '' : '<span>(quoted here; proved elsewhere)</span>') + '</div>' + block
      + '<div class="links">' + (l.gh ? '<a href="' + esc(l.gh) + '" target="_blank" rel="noopener">' + esc(l.project) + ' · view on GitHub ↗</a>' : '')
      + (l.project ? '<a href="assets/Source-credits.txt" target="_blank" rel="noopener">Credits</a>' : '') + '</div></div>';
  }
  async function structured(d, n, slug) {
    const box = d.querySelector('.spbox');
    const sp = await spShard(slug);
    const proofs = sp[labelOf(n)] || [];
    if (!proofs.length) { box.innerHTML = '<p class="note-lead">No structured proof is recorded for this statement.</p>'; return; }
    box.innerHTML = '<p class="note-lead">These steps explain how the mathematical results fit together.</p>'
      + proofs.map((pr) => {
        const depth = {};
        pr.steps.forEach((s) => { depth[s.id] = s.parent ? (depth[s.parent] || 0) + 1 : 0; });
        return '<div class="lean"><div class="lh"><code>' + esc(pr.name || pr.decl) + '</code><span>' + pr.steps.length + (pr.steps.length === 1 ? ' step' : ' steps') + '</span>'
 + '</div>'
          + (pr.summary_tex || pr.summary ? '<p class="spsum">' + (pr.summary_tex ? overlayText(pr.summary_tex) : esc(pr.summary)) + '</p>' : '')
          + '<ol class="steps">' + pr.steps.map((s) => '<li class="d' + Math.min(depth[s.id] || 0, 4) + '"><span class="sk">' + esc(s.id) + (s.kind ? ' · ' + esc(s.kind) : '')
            + (s.lines ? ' · l. ' + s.lines[0] + (s.lines[1] !== s.lines[0] ? '–' + s.lines[1] : '') : '') + '</span>' + (s.tex ? overlayText(s.tex) : esc(s.plain || ''))
            + (s.uses && s.uses.length ? '<div class="uses">' + s.uses.map((u) => (typeof u === 'number' ? '<a data-i="' + u + '">' + esc(N(u).d) + '</a>' : '<span>' + esc(u) + '</span>')).join('') + '</div>' : '')
            + '</li>').join('') + '</ol></div>';
      }).join('');
    typeset(box, {});
  }
  async function fillLib(p) { await fillItem(p); }
  // ------------------------------------------------------------------ clicks in the panes
  stage.addEventListener('click', (ev) => {
    const paneEl = ev.target.closest('.pane');
    if (!paneEl) { return; }
    const k = +paneEl.style.getPropertyValue('--i');
    const t = ev.target.closest('a.r[data-n], .q[data-i], .uses a[data-i], [data-dk], a.eq, a.ci, a.nl');
    if (!t) { return; }
    if (t.matches('a.eq, a.ci')) { ev.preventDefault(); showCard(t, true); return; }
    if (t.matches('a.nl')) { window.open('fermat.pdf?v=9f5830714ace', '_blank', 'noopener'); return; }
    if (t.dataset.dk != null) {
      ev.preventDefault();
      defNode(t, paneEl).then((i) => { if (i != null) { hideCards(); openAt(k + 1, i); } });
      return;
    }
    const i = t.dataset.n != null ? byId.get(t.dataset.n) : +t.dataset.i;
    if (i == null || Number.isNaN(i)) { return; }
    ev.preventDefault();
    hideCards();
    openAt(k + 1, i);
  });
  stage.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' && ev.target.matches('.q[data-i]')) { ev.target.click(); }
  });
  function slugAround(elm) {
    const c = elm.closest('.card');
    if (c) { return c.dataset.slug || null; }
    const p = elm.closest('.pane');
    return p ? slugOf(N(+p.dataset.i)) : null;
  }
  async function defNode(t, ctx) {
    const slug = slugAround(ctx || t);
    if (!slug) { return null; }
    const sh = await noteShard(slug);
    const id = (sh.defs || {})[t.dataset.dk];
    return id ? byId.get(id) : null;
  }

  // ------------------------------------------------------------------ previews (a reference's statement, a symbol's definition)
  // A preview opens only when the pointer rests on a symbol or a reference (not while it passes over them), beside
  // the pane that is being read rather than on it, and it closes when the pointer goes elsewhere or anything scrolls.
  // Pin keeps one open; a pinned card can be dragged aside. The Previews button (P) switches them off.
  const cards = [];             // { el, anchor, parent, pane, pinned }
  const TRIG = 'a.r[data-n], .q[data-i], .uses a[data-i], [data-dk], a.eq[data-eq], a.ci[data-cite], .dot2[data-i]';
  const touch = !!(window.matchMedia && window.matchMedia('(hover: none)').matches);
  const dwell = { el: null, x: 0, y: 0, timer: 0 };
  const STILL = 7;               // pixels: a pointer that moves less than this is resting
  const restFor = (t) => (t.matches('.q, .dot2') ? 520 : 300);
  let leaveT = 0, lastDist = Infinity;
  function cancelDwell() { clearTimeout(dwell.timer); dwell.el = null; }
  const loose = () => cards.filter((c) => !c.pinned);
  function distTo(el, x, y) {
    const r = el.getBoundingClientRect();
    return Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
  }
  doc.addEventListener('pointermove', (ev) => {
    if (touch || (ev.pointerType && ev.pointerType !== 'mouse')) { return; }
    const x = ev.clientX, y = ev.clientY;
    const tgt = ev.target && ev.target.closest ? ev.target : null;
    const inCard = tgt && tgt.closest('.card');
    const t = tgt && tgt.closest(TRIG);
    const own = t && cards.find((c) => c.anchor === t);
    if (inCard || own) { clearTimeout(leaveT); leaveT = 0; lastDist = 0; }
    if (t && !own && prefs.previews) {
      if (dwell.el !== t || Math.hypot(x - dwell.x, y - dwell.y) > STILL) {
        clearTimeout(dwell.timer);
        dwell.el = t; dwell.x = x; dwell.y = y;
        prefetch(t);
        dwell.timer = setTimeout(() => { if (dwell.el === t && t.isConnected && t.matches(':hover')) { showCard(t); } }, restFor(t));
      }
    } else if (!t) { cancelDwell(); }
    if (!inCard && !own) {
      const top = loose().pop();
      if (top) {                 // leaving the anchor: the card stays while the pointer travels towards it
        const d = distTo(top.el, x, y);
        if (d < lastDist - 0.5) { clearTimeout(leaveT); leaveT = setTimeout(hideLoose, 450); } else if (!leaveT || d > lastDist + 0.5) { clearTimeout(leaveT); leaveT = setTimeout(hideLoose, 170); }
        lastDist = d;
      }
    }
  }, { passive: true });
  doc.addEventListener('pointerleave', () => { cancelDwell(); hideCards(); });
  window.addEventListener('blur', () => { cancelDwell(); hideCards(); });
  doc.addEventListener('pointerdown', (ev) => { if (!(ev.target.closest && ev.target.closest('.card'))) { hideCards(); } }, true);
  doc.addEventListener('scroll', (ev) => {
    if (ev.target && ev.target.closest && ev.target.closest('.card')) { return; }
    cancelDwell();
    if (loose().length) { hideCards(); }
    if (ev.target === stage) { navSoon(); }
  }, { capture: true, passive: true });
  let fitT = 0;
  const fitSoon = () => { clearTimeout(fitT); fitT = setTimeout(() => fitWide($('#panes')), 150); };
  window.addEventListener('resize', () => { hideCards(); navSoon(); fitSoon(); });
  if (doc.fonts && doc.fonts.ready) { doc.fonts.ready.then(fitSoon); }      // the widths change once KaTeX's fonts are in
  function keepSet() {         // the hovered cards, the cards whose anchors are hovered, and the cards they hang from
    const keep = new Set();
    cards.forEach((c) => { if (c.el.matches(':hover') || (c.anchor && c.anchor.isConnected && c.anchor.matches(':hover'))) { for (let x = c; x; x = x.parent) { keep.add(x); } } });
    return keep;
  }
  function hideLoose() {
    leaveT = 0; lastDist = Infinity;
    const keep = keepSet();
    for (let k = cards.length - 1; k >= 0; k--) { if (!cards[k].pinned && !keep.has(cards[k])) { drop(k); } }
  }
  function drop(k) {
    const c = cards[k];
    cards.splice(k, 1);
    if (c.anchor && !cards.some((x) => x.anchor === c.anchor)) { c.anchor.classList.remove('anchored'); }
    c.el.classList.remove('show');
    setTimeout(() => c.el.remove(), reduced ? 0 : 160);
  }
  function hideCards(all) { cancelDwell(); clearTimeout(leaveT); leaveT = 0; lastDist = Infinity; for (let k = cards.length - 1; k >= 0; k--) { if (all || !cards[k].pinned) { drop(k); } } }
  function closeTop() { const c = loose().pop() || cards[cards.length - 1]; if (c) { drop(cards.indexOf(c)); return true; } return false; }
  const PIN = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.6 2.2l4.2 4.2-1.6.6-2.4 2.4.3 3-1 1-2.6-2.6-3.4 3.4-.9-.1-.1-.9 3.4-3.4L2.9 7.2l1-1 3 .3 2.4-2.4z" fill="currentColor"/></svg>';
  async function showCard(t, pin) {
    const parentEl = t.closest('.card');
    const parent = parentEl ? cards.find((c) => c.el === parentEl) || null : null;
    const chain = new Set();
    for (let x = parent; x; x = x.parent) { chain.add(x); }
    for (let k = cards.length - 1; k >= 0; k--) { if (!cards[k].pinned && !chain.has(cards[k])) { drop(k); } }
    let slug = null, html = '', i = null;
    if (t.matches('a.eq[data-eq]')) {
      const [s, lab] = splitId(t.dataset.eq);
      slug = s;
      const sh = await noteShard(s), eq = (sh.eq || {})[lab];
      html = '<div class="ch">Equation ' + esc(eq ? eq[0] : '') + '</div>' + (eq ? '<div class="dm">' + esc(eq[1]) + '</div>' : '<p class="note-lead">Not found.</p>');
    } else if (t.matches('a.ci[data-cite]')) {
      slug = slugAround(t);
      const sh = slug ? await noteShard(slug) : {};
      const bib = (sh.bib || {})[t.dataset.cite];
      html = '<div class="ch">Literature</div>' + (bib ? bib + '<p>' + findLinks(h('div', null, bib).textContent) + '</p>' : '<p class="note-lead">' + esc(t.dataset.cite) + '</p>');
    } else {
      if (t.dataset.dk != null) {
        i = await defNode(t);
        if (i == null) {
          slug = slugAround(t);
          html = '<div class="ch">Defined in the artifact</div><p>The notation of <code>' + esc(t.dataset.dk) + '</code>; its definition is in another unit.</p>';
        }
      } else {
        i = t.dataset.n != null ? byId.get(t.dataset.n) : +t.dataset.i;
      }
      if (i != null) { const r = await cardNode(i, t); html = r.html; slug = r.slug; }
    }
    if (!html || !t.isConnected) { return; }
    if (!pin && (!prefs.previews || !t.matches(':hover'))) { return; }
    if (cards.some((c) => c.anchor === t)) { return; }
    const el = h('div', 'card' + (pin ? ' pinned' : ''));
    el.setAttribute('role', pin ? 'dialog' : 'tooltip');
    el.innerHTML = '<div class="ctools"><button class="cpin" type="button" title="Pin: keep this card open" aria-label="Pin this card" aria-pressed="' + !!pin + '">' + PIN + '</button>'
      + '<button class="cx" type="button" title="Close (Esc)" aria-label="Close this card">×</button></div>' + html;
    if (slug) { el.dataset.slug = slug; }
    el.style.visibility = 'hidden';
    doc.body.appendChild(el);
    const c = { el, anchor: t, parent, pane: t.closest('.pane') || (parent && parent.pane) || null, pinned: !!pin, i };
    cards.push(c);
    await typesetFor(el, slug);
    if (!el.isConnected) { return; }
    marks(el);
    place(el, t);
    el.style.visibility = '';
    t.classList.add('anchored');
    requestAnimationFrame(() => el.classList.add('show'));
  }
  function visibleRect(el) {   // the part of a pane that the next pane does not cover
    const r = el.getBoundingClientRect();
    let right = r.right;
    if (el.classList.contains('pane')) {
      const k = +el.style.getPropertyValue('--i');
      if (panes[k + 1]) { right = Math.min(right, panes[k + 1].el.getBoundingClientRect().left); }
    }
    return { left: r.left, right, top: r.top, bottom: r.bottom };
  }
  function place(el, t) {
    const vw = window.innerWidth, vh = window.innerHeight, gap = 14;
    const top0 = ($('.bar') ? $('.bar').getBoundingClientRect().bottom : 0) + 8;
    const r = t.getBoundingClientRect();
    const zoneEl = t.closest('.card') || t.closest('.pane') || t.closest('.sheet');
    const z = zoneEl ? visibleRect(zoneEl) : { left: r.left, right: r.right };
    const want = Math.min(496, vw - 24);
    const room = { r: vw - 8 - (z.right + gap), l: z.left - gap - 8 };
    let side = room.r >= 300 ? 'r' : room.l >= 300 ? 'l' : '';
    const w = side ? Math.min(want, room[side]) : want;
    el.style.width = w + 'px';
    el.style.maxHeight = '';
    let x, y;
    if (side) {                                  // beside the pane (or the card) the reader is in, level with the anchor
      x = side === 'r' ? z.right + gap : z.left - gap - w;
      const hh = el.offsetHeight;
      y = Math.max(top0, Math.min(r.top - 18, vh - hh - 10));
    } else {                                     // no room beside it: below or above the anchor's line, never on it
      const below = vh - 10 - (r.bottom + 10), above = r.top - 10 - top0;
      side = below >= el.offsetHeight || below >= above ? 'b' : 't';
      el.style.maxHeight = Math.max(160, side === 'b' ? below : above) + 'px';
      const hh = el.offsetHeight;
      x = Math.min(Math.max(8, r.left - 12), vw - w - 8);
      y = side === 'b' ? r.bottom + 10 : Math.max(top0, r.top - 10 - hh);
    }
    el.style.left = Math.round(x) + 'px';
    el.style.top = Math.round(y) + 'px';
    el.dataset.side = side;
    el.style.setProperty('--beak', Math.round(Math.min(Math.max(16, r.top + r.height / 2 - y), el.offsetHeight - 16)) + 'px');
  }
  function splitId(s) { const k = s.indexOf('/'); return [s.slice(0, k), s.slice(k + 1)]; }
  async function cardNode(i, t) {
    const via = N(i);
    i = target(i);
    const n = N(i);
    const nt = noteOf(n);
    let html = '<div class="ch">' + chip(n) + fieldTag(n) + '<span>' + (isLib(n) ? 'Library · ' + esc(CLASS[n.c] || 'declaration') : esc(KIND[n.k] || '') + (nt ? ' · ' + esc(nt.title) : '')) + '</span></div>';
    let slug = null;
    if (isLib(n)) {
      const e = (await libEntry(n)) || {};
      html += '<div class="ct"><code>' + esc(n.d) + '</code></div>' + (e.says ? '<div class="stmt k-B"><p>' + texOr(e, 'says', e.says) + '</p></div>' : '')
        + (e.reference ? '<p class="note-lead">' + texOr(e, 'reference', e.reference) + (e.place ? ' (' + esc(e.place) + ')' : '') + '</p>' : '');
    } else {
      slug = slugOf(n);
      const sh = await noteShard(slug), it = sh.items[labelOf(n)] || {};
      html += '<div class="ct">' + esc(n.d) + (it.ti ? ' <span class="ttl">(' + it.ti + ')</span>' : '') + '</div>';
      if (via.k === 'I' && via !== n) { html += '<p class="note-lead">' + esc(via.d) + ' of ' + esc(noteOf(via).title) + ', proved here:</p>'; }
      html += '<div class="stmt k-' + n.k + '">' + (it.st || '') + '</div>';
    }
    html += '<div class="preview-source">' + origin(n) + '</div>';
    html += '<div class="cf"><span>' + (store.dug[n.id] ? 'digested' : store.seen[n.id] ? 'opened before' : n.L == null ? 'not on the way down from the theorem' : 'layer ' + n.L) + '</span>'
      + (t.closest('.pane') && +t.closest('.pane').dataset.i === i ? '' : '<button class="open" type="button">Open beside →</button>') + '</div>';
    return { html, slug };
  }
  function openFromCard(c, i) {
    const k = c.pane && c.pane.isConnected ? +c.pane.style.getPropertyValue('--i') : panes.length - 1;
    const fromSheet = !c.pane;
    hideCards();
    if (fromSheet && ov) { closeOverlay(); goTo(i); return; }
    openAt(k + 1, i);
  }
  doc.addEventListener('click', async (ev) => {      // inside a card: pin, close, open beside, or follow a reference
    const cardEl = ev.target.closest && ev.target.closest('.card');
    if (!cardEl) { return; }
    const c = cards.find((x) => x.el === cardEl);
    if (!c) { return; }
    if (ev.target.closest('.cx')) { drop(cards.indexOf(c)); return; }
    if (ev.target.closest('.cpin')) {
      c.pinned = !c.pinned;
      cardEl.classList.toggle('pinned', c.pinned);
      cardEl.setAttribute('role', c.pinned ? 'dialog' : 'tooltip');
      cardEl.querySelector('.cpin').setAttribute('aria-pressed', String(c.pinned));
      if (c.pinned) { toast('Pinned: the card stays until you close it. Drag it by its top line.'); }
      return;
    }
    if (ev.target.closest('.open')) { if (c.i != null) { openFromCard(c, c.i); } return; }
    const t = ev.target.closest('a.r[data-n], .uses a[data-i], [data-dk], a.eq[data-eq], a.ci[data-cite]');
    if (!t) { return; }
    ev.preventDefault();
    if (t.matches('a.eq, a.ci')) { showCard(t, true); return; }
    const i = t.dataset.dk != null ? await defNode(t, cardEl) : t.dataset.n != null ? byId.get(t.dataset.n) : +t.dataset.i;
    if (i != null && !Number.isNaN(i)) { openFromCard(c, i); }
  });
  doc.addEventListener('pointerdown', (ev) => {      // a pinned card is dragged by its top line
    const ch = ev.target.closest && ev.target.closest('.card.pinned .ch');
    if (!ch || ev.button !== 0 || ev.target.closest('button, a')) { return; }
    const el = ch.closest('.card'), r = el.getBoundingClientRect(), dx = ev.clientX - r.left, dy = ev.clientY - r.top;
    ev.preventDefault();
    el.classList.add('drag');
    const mv = (e) => {
      el.style.left = Math.max(0, Math.min(window.innerWidth - 60, e.clientX - dx)) + 'px';
      el.style.top = Math.max(0, Math.min(window.innerHeight - 40, e.clientY - dy)) + 'px';
    };
    const up = () => { el.classList.remove('drag'); doc.removeEventListener('pointermove', mv); doc.removeEventListener('pointerup', up); };
    doc.addEventListener('pointermove', mv);
    doc.addEventListener('pointerup', up);
  });

  // ------------------------------------------------------------------ the bar: navigation, previews, link; a short message
  let toastT = 0;
  function toast(msg) {
    let t = $('#toast');
    if (!t) { t = h('div', 'toast'); t.id = 'toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); doc.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), 2200);
  }
  let navT = 0;
  function navSoon() { if (!navT) { navT = requestAnimationFrame(() => { navT = 0; navState(); }); } }
  function navState() {
    const set = (id, on) => { const b = $(id); if (b) { b.disabled = !on; } };
    set('#backbtn', hix > 0);
    set('#fwdbtn', hix < hmax);
    set('#homebtn', !!G && !(panes.length === 1 && panes[0].i === G.root));
    set('#prevbtn', stage.scrollLeft > 2);
    set('#nextbtn', panes.length > 0 && stage.scrollLeft < leftFor(panes.length - 1) - 2);
  }
  function setPreviews(on) {
    prefs.previews = !!on;
    savePrefs();
    const b = $('#prevwbtn');
    if (b) { b.setAttribute('aria-pressed', String(prefs.previews)); const s = b.querySelector('.st'); if (s) { s.textContent = prefs.previews ? 'on' : 'off'; } }
    if (!prefs.previews) { hideCards(); }
  }
  function copyLink() {
    const url = location.href;
    const done = () => toast('Link to this path copied');
    const fallback = () => {
      const ta = h('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-999px;top:0;opacity:0';
      doc.body.appendChild(ta);
      ta.select();
      try { doc.execCommand('copy'); done(); } catch (e) { toast(url); }
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(url).then(done, fallback); } else { fallback(); }
  }

  // ------------------------------------------------------------------ overlays: find, map, my notes, help
  let ov = null;
  function overlay(cls, title, tools) {
    closeOverlay();
    ov = h('div', 'ov ' + cls);
    ov.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><header>' + (tools || '<h2>' + esc(title) + '</h2>')
      + '<button class="ghost x" type="button" aria-label="Close">Close <kbd>Esc</kbd></button></header><div class="body"></div></div>';
    ov.addEventListener('click', (ev) => { if (ev.target === ov || ev.target.closest('.x')) { closeOverlay(); } });
    doc.body.appendChild(ov);
    return ov.querySelector('.body');
  }
  function closeOverlay() { if (ov) { ov.remove(); ov = null; hideCards(); } }

  let searchIx = null;
  function plain(s) { return String(s || '').replace(/\$[^$]*\$/g, ' ').replace(/\\[A-Za-z]+/g, ' ').replace(/[{}~]/g, ' ').toLowerCase(); }
  function openFind() {
    const body = overlay('find', 'Find a result', '<input type="search" placeholder="Try “OpenAI theorem”, “Mathlib” or “Lemma 2.2”" aria-label="Find a result">');
    const input = ov.querySelector('input');
    if (!searchIx) {
      searchIx = G.nodes.map((n) => (n.d + ' ' + plain(n.t) + ' ' + n.t + ' ' + n.keywords + ' ' + n.guide.role + ' ' + n.guide.title + ' ' + n.origin.label + ' ' + n.origin.description + (['oai','framework','mixed'].includes(n.origin.group)? ' oai openai':'') + ' ' + (noteOf(n) ? noteOf(n).title : '') + ' ' + (isLib(n) ? 'library ' + n.id : '')).toLowerCase());
    }
    let sel = 0, hits = [];
    const run = () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        hits = [G.root].concat(G.nodes.map((n, i) => i).filter((i) => N(i).L === 1 || N(i).L === 2));
      } else {
        const toks = q.split(/\s+/);
        hits = [];
        G.nodes.forEach((n, i) => { if (n.k !== 'I' && toks.every((t) => searchIx[i].includes(t))) { hits.push(i); } });
        const exact = (i) => (N(i).d.toLowerCase() === q ? 0 : 1);
        const prefix = (i) => (N(i).d.toLowerCase().startsWith(q) ? 0 : 1);
        hits.sort((a, b) => exact(a) - exact(b) || isLib(N(a)) - isLib(N(b)) || prefix(a) - prefix(b)
          || (N(a).L == null) - (N(b).L == null) || (N(a).L || 0) - (N(b).L || 0));
        hits = hits.slice(0, 60);
      }
      sel = 0;
      body.innerHTML = hits.length ? rows(hits) : '<p class="empty">Nothing found.</p>';
      body.querySelectorAll('.q').forEach((q2, k) => q2.classList.toggle('sel', k === sel));
      marks(body);
      typesetAll(body, null, null);
      libSays(body);
    };
    input.addEventListener('input', run);
    input.addEventListener('keydown', (ev) => {
      const list = body.querySelectorAll('.q');
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        sel = Math.max(0, Math.min(list.length - 1, sel + (ev.key === 'ArrowDown' ? 1 : -1)));
        list.forEach((q2, k) => q2.classList.toggle('sel', k === sel));
        if (list[sel]) { list[sel].scrollIntoView({ block: 'nearest' }); }
      } else if (ev.key === 'Enter' && list[sel]) { ev.preventDefault(); const i = +list[sel].dataset.i; closeOverlay(); goTo(i); }
    });
    body.addEventListener('click', (ev) => { const q2 = ev.target.closest('.q[data-i]'); if (q2) { closeOverlay(); goTo(+q2.dataset.i); } });
    run();
    input.focus();
  }

  function openMap(L) {
    const body = overlay('map', 'Map of the proof');
    const path = new Set(panes.map((p) => p.i));
    const byLayer = G.counts.map(() => []);
    G.nodes.forEach((n, i) => { if (n.L != null) { byLayer[n.L].push(i); } });
    const fields = G.fields || [];
    const inField = fields.map(() => 0);
    G.nodes.forEach((n) => { if (n.L != null && n.fd != null) { inField[n.fd] += 1; } });
    const fk = (n) => (n.fd == null ? fields.length : n.fd);
    let html = '<div class="map-inputs"><strong>Proof paths</strong><button type="button" class="ghost" data-proof-path="compare">Finite comparison</button><button type="button" class="ghost" data-proof-path="shorter">Shorter proof</button><button type="button" class="ghost" data-proof-path="spectral">3.4 · Spectral comparison</button><button type="button" class="ghost" data-proof-path="case5">5.1 · Fifth-power descent</button><a href="sources.html" target="_blank" rel="noopener">Source guide</a></div><div class="mlegend">';
    body.addEventListener('click', e => {
      const key = e.target.closest('[data-proof-path]')?.dataset.proofPath;
      if (key) { closeOverlay(); openPath(G.sources[key].slice(3).split(',').map(id => byId.get(id))); }
    });
    if (fields.length) {
      html += '<div class="mfields">' + fields.map((f, k) => '<span class="mf" title="' + esc(f.msc ? 'MSC ' + f.msc : '') + '"><i style="background:' + fieldColor(k) + '"></i>'
        + esc(f.name) + ' <em>' + inField[k].toLocaleString('en') + '</em></span>').join('') + '</div>';
    }
    html += '<div class="mstates"><span><i class="dot2 demo"></i>not opened yet</span><span><i class="dot2 demo seen"></i>opened</span>'
      + '<span><i class="dot2 demo dug"></i>digested</span><span><i class="dot2 demo seen path"></i>open now</span>'
      + '<span>A diamond marks OpenAI’s spectral comparison. Colors indicate the topic. '
      + 'Hover over a point for its statement, or select it to read the proof.</span></div></div>';
    byLayer.forEach((list, Lk) => {
      list.sort((a, b) => {
        const na = N(a), nb = N(b);
        return (fk(na) - fk(nb)) || (isLib(na) - isLib(nb)) || ((na.n == null ? 999 : na.n) - (nb.n == null ? 999 : nb.n))
          || na.d.localeCompare(nb.d, 'en', { numeric: true });
      });
      let last = null, dots = '';
      list.forEach((i) => {
        const n = N(i), grp = fk(n);
        if (last !== null && grp !== last) { dots += '<span class="sep"></span>'; }
        last = grp;
        dots += '<i aria-label="' + esc(n.d + ' · ' + n.origin.label) + '" class="dot2' + (n.origin.group==='oai'?' oai-dot':'') + (isLib(n) ? ' lib' : '') + (store.dug[n.id] ? ' dug' : store.seen[n.id] ? ' seen' : '') + (path.has(i) ? ' path' : '')
          + '" style="--fc:' + fieldColor(n.fd) + '" data-i="' + i + '"></i>';
      });
      html += '<div class="mrow" data-l="' + Lk + '"><div class="ml"><b>Layer ' + Lk + '</b>' + list.length + (list.length === 1 ? ' result' : ' results') + '</div><div class="dots">' + dots + '</div></div>';
    });
    body.innerHTML = html;
    body.addEventListener('click', (ev) => { const d = ev.target.closest('.dot2[data-i]'); if (d) { closeOverlay(); goTo(+d.dataset.i); } });
    if (L != null) { const r = body.querySelector('.mrow[data-l="' + L + '"]'); if (r) { r.scrollIntoView({ block: 'center' }); } }
  }

  function openNotes() {
    const body = overlay('mynotes', 'My notes');
    const ids = new Set(Object.keys(store.notes).filter((k) => store.notes[k]).concat(Object.keys(store.dug)));
    const list = [...ids].map((id) => byId.get(id)).filter((i) => i != null).sort((a, b) => (N(a).L || 0) - (N(b).L || 0));
    let html = '<div class="acts2"><button class="tb" type="button" data-x="md">Export as Markdown</button><button class="tb" type="button" data-x="json">Export as JSON</button>'
      + '<label class="tb">Import JSON<input type="file" accept="application/json,.json" hidden></label><button class="tb" type="button" data-x="clear">Forget everything</button></div>';
    const ns = Object.keys(store.seen).length, nd = Object.keys(store.dug).length, nn = Object.keys(store.notes).filter((k) => store.notes[k]).length;
    html += '<p class="note-lead">' + ns + (ns === 1 ? ' result' : ' results') + ' opened, ' + nd + ' digested, ' + nn + ' with notes. Everything stays in this browser.</p>';
    html += list.length ? list.map((i) => {
      const n = N(i);
      return '<div class="entry" data-i="' + i + '"><h4>' + (store.dug[n.id] ? '✓ ' : '') + esc(n.d) + (n.t && !isLib(n) ? ' <span class="ttl" data-note="' + esc(slugOf(n)) + '">' + texText(n.t) + '</span>' : '') + '</h4>'
        + '<div class="nb">' + (store.notes[n.id] ? mdText(store.notes[n.id]) : '<p class="note-lead">digested, no note</p>') + '</div></div>';
    }).join('') : '<p class="empty">No notes yet. Every result has a box “My notes” at the end of its pane.</p>';
    body.innerHTML = html;
    body.querySelectorAll('.entry').forEach((e) => typesetFor(e, slugOf(N(+e.dataset.i))));
    body.addEventListener('click', (ev) => {
      const e = ev.target.closest('.entry h4');
      if (e) { const i = +e.parentNode.dataset.i; closeOverlay(); goTo(i); return; }
      const b = ev.target.closest('[data-x]');
      if (!b) { return; }
      if (b.dataset.x === 'md') { download('fermat-notes.md', exportMd(list), 'text/markdown'); }
      if (b.dataset.x === 'json') { download('fermat-notes.json', JSON.stringify(Object.assign({ schema: 'flt-short/notes/1', artifact: G.artifact }, store), null, 1), 'application/json'); }
      if (b.dataset.x === 'clear') {
        if (b.dataset.armed) { store = { seen: {}, dug: {}, notes: {} }; save(); closeOverlay(); openPath(panes.map((p) => p.i), 'replace'); return; }
        b.dataset.armed = '1';
        b.textContent = 'Click again to forget all marks and notes';
      }
    });
    body.querySelector('input[type=file]').addEventListener('change', (ev) => {
      const f = ev.target.files && ev.target.files[0];
      if (!f) { return; }
      f.text().then((t) => {
        const d = JSON.parse(t);
        if (d.schema !== 'flt-short/notes/1') { throw new Error('schema'); }
        ['seen','dug','notes'].forEach((k) => {
          for (const [id,val] of Object.entries(d[k] || {})) {
            if (byId.has(id) && typeof val === (k === 'notes' ? 'string' : 'number')) { store[k][id] = val; }
          }
        });
        save();
        openNotes();
      }).catch(() => { body.insertAdjacentHTML('afterbegin', '<p class="empty">That file is not an export of these notes.</p>'); });
    });
  }
  function exportMd(list) {
    const lines = ['# My notes on the proof in layers', '', (G.title || '') + ' · ' + (G.artifact.repository || '') + ' · paper ' + String(G.artifact.commit || '').slice(0, 12), ''];
    list.forEach((i) => {
      const n = N(i), nt = noteOf(n);
      lines.push('## ' + n.d + (n.t && !isLib(n) ? ' (' + n.t + ')' : '') + (store.dug[n.id] ? ' ✓' : ''), '');
      lines.push('*Layer ' + (n.L == null ? '–' : n.L) + (nt ? ' · ' + nt.title : ' · library') + '*', '');
      if (store.notes[n.id]) { lines.push(store.notes[n.id].trim(), ''); }
    });
    return lines.join('\n');
  }
  function download(name, text, type) {
    const a = h('a');
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name;
    doc.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function openHelp() {
    const body = overlay('help', 'How to read the proof in layers');
    body.innerHTML = '<p><a href="sources.html" target="_blank" rel="noopener">Where OpenAI’s work enters the proof</a> explains the source labels and the Lean verification.</p><p>Choose an exponent or a reference to open the next reading. Select the narrow vertical title of an earlier pane to return to it. <b>Go deeper</b> follows a result you have yet to open.</p>'
      + '<p>Hover over a reference for its statement. Use <b>Pin</b> to keep the preview. <b>Link</b> copies the current sequence of panes. Your marks and notes stay in this browser unless you export them.</p>'
      + '<p>The layer number counts the shortest chain of references from the final theorem. The map follows the mathematical exposition. A single reading can cover several Lean declarations. Section and theorem numbers correspond to the <a href="fermat.pdf?v=9f5830714ace" target="_blank" rel="noopener">paper</a>.</p>'
      + '<dl><dt><kbd>/</kbd></dt><dd>find a result by name, number or title</dd><dt><kbd>M</kbd></dt><dd>the map of all layers</dd>'
      + '<dt><kbd>G</kbd></dt><dd>go deeper from the last pane</dd><dt><kbd>←</kbd> <kbd>→</kbd></dt><dd>the previous or next pane</dd>'
      + '<dt><kbd>Alt</kbd> <kbd>←</kbd> <kbd>→</kbd></dt><dd>back and forward along your path</dd><dt><kbd>Home</kbd></dt><dd>back to the theorem</dd>'
      + '<dt><kbd>P</kbd></dt><dd>previews on hover on or off</dd><dt><kbd>D</kbd></dt><dd>mark the last pane digested</dd>'
      + '<dt><kbd>Esc</kbd></dt><dd>close a card or a sheet</dd></dl>'
      + '<p><b>Formal proof.</b> The reading presents the argument in mathematical language. Open <b>Lean</b> for the code behind a step. The two complete proofs end in <code>FermatGap.Compact.fermat</code> and <code>FermatGap.Stream.fermat</code>. <b>Explore Lean</b> traces the main proof. The paper gives both the original product bound and the comparison over the rationals at accuracy 1/16. See page 2 for the reading guide. See the <a href="https://github.com/nasqret/flt-short#complete-proofs-and-verification" target="_blank" rel="noopener">scope of verification</a>.</p>';
  }

  // ------------------------------------------------------------------ keys, history, start
  doc.addEventListener('keydown', (ev) => {
    if (doc.getElementById('library').open) return;
    const typing = ev.target.closest && ev.target.closest('input, select, textarea, [contenteditable]');
    if (ev.key === 'Escape') { if (!closeTop()) { closeOverlay(); } return; }
    if (typing) { return; }
    if (ev.key === '/' || ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k')) { ev.preventDefault(); openFind(); return; }
    if (ev.metaKey || ev.ctrlKey || ev.altKey || ov) { return; }
    const k = ev.key;
    if (k === 'm' || k === 'M') { openMap(); } else if (k === '?') { openHelp(); } else if (k === 'd' || k === 'D') { if (panes.length) { toggleDug(panes[panes.length - 1].i); } } else if (k === 'g' || k === 'G') { deeper(panes[panes.length - 1]); } else if (k === 'p' || k === 'P') {
      setPreviews(!prefs.previews);
      toast(prefs.previews ? 'Previews on. Hover over a reference.' : 'Previews off: a click still opens a result beside');
    } else if (k === 'Home') { ev.preventDefault(); goHome(); } else if (k === 'ArrowRight') { ev.preventDefault(); nextPane(); } else if (k === 'ArrowLeft') { ev.preventDefault(); prevPane(); }
  });
  window.addEventListener('popstate', (ev) => { hix = (ev.state && ev.state.ix) || 0; route(); });
  function route() {
    const m = /#p=([^&]*)/.exec(location.hash);
    let list = m ? m[1].split(',').slice(0,64).map((s) => { try {return byId.get(decodeURIComponent(s));} catch {return undefined;} }).filter((i) => i != null) : [];
    if (list.length === 1 && list[0] !== G.root) { list = pathTo(list[0]); }
    if (!list.length) { list.push(G.root); }
    openPath(list, 'replace');
  }
  function stamp() {
    $('#stamp').innerHTML = '<a href="sources.html" target="_blank" rel="noopener">Sources</a> · <a href="fermat.pdf?v=9f5830714ace" target="_blank" rel="noopener">PDF</a> · <a href="fermat-lean.zip" download>Lean ↓</a> · <a href="https://github.com/nasqret/flt-short" target="_blank" rel="noopener">GitHub</a>';
  }
  window.__layers = {                // for tests and for recordings
    card: (sel) => showCard(doc.querySelector(sel), true), open: (id) => goTo(byId.get(id)),
    deeper: () => deeper(panes[panes.length - 1]), previews: (on) => setPreviews(on), home: goHome,
    left: () => stage.scrollLeft, leftFor: (k) => leftFor(k), cards: () => cards.map((c) => ({ pinned: c.pinned, side: c.el.dataset.side })),
  };
  const bind = (id, f) => { const b = $(id); if (b) { b.addEventListener('click', f); } };
  bind('#findbtn', openFind);
  bind('#mapbtn', () => openMap());
  bind('#notesbtn', openNotes);
  bind('#helpbtn', openHelp);
  bind('#backbtn', () => { if (hix > 0) { history.back(); } });
  bind('#fwdbtn', () => { if (hix < hmax) { history.forward(); } });
  bind('#homebtn', goHome);
  bind('#prevbtn', prevPane);
  bind('#nextbtn', nextPane);
  bind('#prevwbtn', () => setPreviews(!prefs.previews));
  bind('#linkbtn', copyLink);
  setPreviews(prefs.previews);

  getJSON().then((g) => {
    G = g;
    G.nodes.forEach((n, i) => byId.set(n.id, i));
    usedBy = G.nodes.map(() => []);
    G.nodes.forEach((n, i) => { for (const j of (n.u || []).concat(n.f || [])) { if (j !== i && !usedBy[j].includes(i)) { usedBy[j].push(i); } } });
    usedBy.forEach((l) => l.sort((a, b) => (N(a).L == null) - (N(b).L == null) || (N(a).L || 0) - (N(b).L || 0)));
    KEY = 'flt-short:' + String((G.artifact || {}).commit || 'local').slice(0, 12);
    store = Object.assign({ seen: {}, dug: {}, notes: {} }, loadStore());
    hix = hmax = (history.state && history.state.ix) || 0;
    const sub = $('#sub');
    sub.textContent = 'The proof in ' + G.counts.length + ' layers';
    buildGauge();
    counts();
    stamp();
    if (window.katex) { route(); } else { window.addEventListener('load', route, { once: true }); }
  }).catch((err) => {
    stage.innerHTML = '<p style="padding:2rem;font-family:var(--sans)">The data of this page could not be loaded (' + esc(err.message) + '). <a href="fermat.pdf?v=9f5830714ace">Read the paper</a>.</p>';
  });
})();

;(()=>{
'use strict';
const report=window.FLT_READING.report;
const $=id=>document.getElementById(id);
let archive,loading,trail=[];
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function source(s,mark){
 const lines=s.code.split('\n').map((line,i)=>{
  const j=s.start+i,lit=mark&&j>=mark[0]&&j<=mark[1];
  const text=safe(line).replace(/\b(theorem|def|instance|example|lemma|public|private|by|where|fun|let|have|exact|apply|obtain|intro|refine|rcases|rw|from|show)\b/g,'<i>$1</i>').replace(/\b(False|True|Prop|FermatLastTheorem|FermatLastTheoremFor|LocalInput)\b/g,'<em>$1</em>');
  return '<span'+(lit?' class="lit"':'')+'><b>'+j+'</b>'+text+'</span>';
 }).join('');
 return '<pre class="source" tabindex="0" aria-label="Lean source">'+lines+'</pre>';
}
async function getGraph(){
 if(archive)return archive;
 if(!window.FLTARCHIVE)await new Promise((ok,no)=>{
  const tag=document.createElement('script');tag.src='readback-library.js?v=e2a6771454';tag.onload=ok;tag.onerror=no;document.head.appendChild(tag)
 });
 const packed=atob(window.FLTARCHIVE);
 const bytes=new Uint8Array(packed.length);
 for(let i=0;i<bytes.length;i++)bytes[i]=packed.charCodeAt(i);
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
 archive=await new Response(stream).json();
 window.FLTARCHIVE=null;
 return archive;
}
function edge(i){return '<button class="edge" data-node="'+i+'">'+safe(archive.nodes[i][0])+'</button>'}
function inspect(i,push=true){
 if(push)trail.push(i);
 $('libback').disabled=trail.length<2;
 const [n,j,kind,b,e,grp]=archive.nodes[i], [mod,origin]=archive.mods[j],file=mod.replaceAll('.','/')+'.lean',bundle=archive.files[mod];
 let body='<p class="srcname"><strong>'+safe(n)+'</strong></p><div class="badge">'+safe(bundle?bundle[0]:origin)+' · '+safe(kind)+'</div><div class="srcname">'+safe(file)+(b?' · '+b+'–'+e:'')+'</div>';
 if(bundle&&b)body+=source({code:bundle[1].split('\n').slice(b-1,e).join('\n'),start:b});
 else if(origin==='Mathlib'&&b)body+='<p><a href="https://github.com/leanprover-community/mathlib4/blob/'+report.mathlib+'/'+file+'#L'+b+'-L'+e+'">Read in the pinned Mathlib source ↗</a></p>';
 else body+='<p class="hint">'+(!b?'Lean recorded no separate source range for this declaration.':'This module belongs to the pinned Lean toolchain or an external library.')+'</p>';
 const groups=['In the statement','In the proof or definition','Related inductive types'];
 for(let g=0;g<3;g++){
  const list=grp[g].slice().sort((x,y)=>Number(!!archive.files[archive.mods[archive.nodes[y][1]][0]])-Number(!!archive.files[archive.mods[archive.nodes[x][1]][0]]));
  if(list.length)body+='<h3>'+groups[g]+' · '+list.length+'</h3>'+list.map(edge).join('');
 }
 $('view').innerHTML=body;
 $('results').innerHTML='';$('search').value='';$('library').scrollTop=0;
}
async function browse(j){
 if(!$('library').open)$('library').showModal();
 $('view').innerHTML='<p>Opening the complete dependency graph…</p>';$('results').innerHTML='';$('search').disabled=true;$('libback').disabled=true;
 try{
  loading=loading||getGraph();const a=await loading;
  trail=[];$('search').disabled=false;
  inspect(j===undefined?a.root:a.lookup[j]);$('search').focus();
 }catch(e){loading=null;$('view').innerHTML='<p>Could not open the graph. Use a current browser with gzip support, or <a href="fermat-lean.zip">download the sources</a> and generate the graph locally.</p>';console.error(e)}
}
$('search').oninput=()=>{
 let term=$('search').value.toLowerCase().trim(),found=[];
 if(term)for(let i=0;i<archive.nodes.length&&found.length<35;i++)if(archive.nodes[i][0].toLowerCase().includes(term))found.push(i);
 $('results').innerHTML=term?(found.length?found.map(edge).join(''):'No matching name in the main proof.'):'';
};
$('library').addEventListener('click',e=>{const el=e.target.closest('[data-node]');if(el)inspect(Number(el.dataset.node))});
window.readKernel=browse;
$('close').onclick=()=>$('library').close();
$('libback').onclick=()=>{if(trail.length>1){trail.pop();inspect(trail[trail.length-1],false)}};
})();

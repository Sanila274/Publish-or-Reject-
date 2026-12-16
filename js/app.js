/* Publish or Reject — game logic */
(function () {
  const $ = sel => document.querySelector(sel);
  const app = () => $('#app');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = k => t(k);
  const H = x => esc(L(x)); // translated + escaped

  /* ---------- persistence ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };
  let user = store.get('por.user', '');
  const progKey = () => 'por.progress.' + user.toLowerCase();
  let prog = null;
  function loadProg() { prog = store.get(progKey(), { answers: {}, score: 0, bestStreak: 0 }); }
  function saveProg() { store.set(progKey(), prog); }

  /* ---------- theme & language ---------- */
  function applyTheme(th) {
    document.documentElement.setAttribute('data-theme', th);
    store.set('por.theme', th);
    const b = $('#themeBtn'); if (b) b.textContent = th === 'dark' ? '☀' : '☾';
  }
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(store.get('por.theme', prefersDark ? 'dark' : 'light'));

  function setLang(l) {
    window.LANG = l;
    try { localStorage.setItem('por.lang', l); } catch (e) { /* storage blocked */ }
    document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en';
    document.title = T('title');
    renderChrome();
    rerender();
  }

  /* ---------- chrome (top bar) ---------- */
  function renderChrome() {
    $('#brandTxt').textContent = T('title');
    $('#langBtn').textContent = T('langName');
    $('#homeBtn').textContent = T('home');
    $('#homeBtn').style.display = user && current !== 'login' && current !== 'disclaimer' ? '' : 'none';
    $('#footer').innerHTML = `<div class="credit"><b>${esc(T('title'))}</b> · ${esc(T('byLine'))} Sanila.N.K</div><div>${esc(T('footer'))}</div>`;
    updateHud();
  }
  function updateHud() {
    const hud = $('#hud');
    if (session && (current === 'review' || current === 'intro')) {
      hud.innerHTML = `<span><span class="lbl">${T('score')}:</span> <b>${session.score}</b></span><span><span class="lbl">${T('streak')}:</span> <b>${session.streak}</b>🔥</span>`;
    } else hud.innerHTML = '';
  }

  /* ---------- routing ---------- */
  let current = 'login';
  let session = null;
  let reviewState = null; // {decided, choice}
  const screens = {};
  function go(name) {
    current = name;
    window.scrollTo(0, 0);
    rerender();
    renderChrome();
  }
  function rerender() { app().innerHTML = ''; screens[current](); Charts.bindTips(app()); }

  const catById = id => CATEGORIES.find(c => c.id === id);
  const papersOf = id => PAPERS.filter(p => p.cat === id);
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  /* ---------- LOGIN ---------- */
  screens.login = function () {
    app().innerHTML = `
      <div class="screen login">
        <div>
          <h1>${T('title')}</h1>
          <div class="stamp-demo"><span class="p">${esc(T('stampPublish'))}</span><span class="r">${esc(T('stampReject'))}</span></div>
          <p class="muted" style="max-width:520px;margin:0 auto 26px">${T('tagline')}</p>
          <form id="loginForm" autocomplete="off">
            <label class="small muted" for="nameIn">${T('namePrompt')}</label>
            <input id="nameIn" maxlength="40" placeholder="${esc(T('namePh'))}" value="${esc(user)}">
            <div class="err-msg" id="loginErr"></div>
            <button class="btn" type="submit">${T('enter')} →</button>
          </form>
        </div>
      </div>`;
    const inp = $('#nameIn');
    setTimeout(() => inp.focus(), 50);
    $('#loginForm').addEventListener('submit', e => {
      e.preventDefault();
      const n = inp.value.trim();
      if (!n) { $('#loginErr').textContent = T('nameNeeded'); return; }
      user = n; store.set('por.user', user); loadProg();
      go('disclaimer');
    });
  };

  /* ---------- DISCLAIMER (right after login) ---------- */
  screens.disclaimer = function () {
    const items = L(UI.disclaimerBody).map(x => `<li>${x}</li>`).join('');
    app().innerHTML = `
      <div class="screen" style="max-width:720px;margin:0 auto">
        <div class="card notice">
          <h2>⚠ ${T('disclaimerTitle')}</h2>
          <ul>${items}</ul>
          <div class="btn-row"><button class="btn" id="ackBtn">${T('understand')}</button></div>
        </div>
      </div>`;
    $('#ackBtn').onclick = () => go(store.get('por.seenHowTo.' + user.toLowerCase(), false) ? 'home' : 'howto');
  };

  /* ---------- HOW TO PLAY ---------- */
  screens.howto = function () {
    store.set('por.seenHowTo.' + user.toLowerCase(), true);
    app().innerHTML = `
      <div class="screen" style="max-width:760px;margin:0 auto">
        <h2>${T('howTo')}</h2>
        <ol class="steps">${L(UI.howToSteps).map(s => `<li>${s}</li>`).join('')}</ol>
        <div class="card" style="margin-top:16px">
          <h3>${T('howToTips')}</h3>
          <ul>${L(UI.howToTipList).map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        </div>
        <div class="banner" style="margin-top:16px">⚠ <span>${L(UI.disclaimerBody)[1]}</span></div>
        <div class="btn-row"><button class="btn" id="goHome">${T('letsGo')} →</button></div>
      </div>`;
    $('#goHome').onclick = () => go('home');
  };

  /* ---------- HOME ---------- */
  function deskStats(id) {
    const ps = id ? papersOf(id) : PAPERS;
    let done = 0, ok = 0;
    ps.forEach(p => { const a = prog.answers[p.id]; if (a) { done++; if (a.correct) ok++; } });
    return { total: ps.length, done, ok };
  }
  screens.home = function () {
    const desks = CATEGORIES.map(c => {
      const s = deskStats(c.id);
      return `<button class="desk" data-desk="${c.id}">
        <div class="icon">${c.icon}</div>
        <div class="name">${H(c.name)}</div>
        <div class="meta journal-name">${H(c.journal)}</div>
        <div class="meta">${s.total} ${T('papers')} · ${s.done} ${T('reviewed')}${s.done ? ` · ${s.ok}/${s.done} ✓` : ''}</div>
        <div class="progress"><i style="width:${(s.done / s.total * 100).toFixed(0)}%"></i></div>
      </button>`;
    }).join('');
    const all = deskStats(null);
    app().innerHTML = `
      <div class="screen">
        <h2>${T('welcome')}${window.LANG === 'zh' ? '，' : ', '}${esc(user)}</h2>
        <p class="muted">${T('pickDesk')}</p>
        <div class="home-links">
          <button class="chip" id="hHow">❓ ${T('howTo')}</button>
          <button class="chip" id="hStats">📊 ${T('myStats')}</button>
          <button class="chip" id="hBook">📘 ${T('handbook')}</button>
          <button class="chip ghost" id="hOut">↩ ${T('logout')}</button>
        </div>
        <div class="desk-grid">
          <button class="desk special" data-desk="__mixed">
            <div class="icon">✦</div>
            <div class="name">${T('mixed')}</div>
            <div class="meta">${T('mixedDesc')}</div>
            <div class="meta">${all.total} ${T('papers')} · ${all.done} ${T('reviewed')}</div>
            <div class="progress"><i style="width:${(all.done / all.total * 100).toFixed(0)}%"></i></div>
          </button>
          ${desks}
        </div>
      </div>`;
    app().querySelectorAll('[data-desk]').forEach(b => b.onclick = () => startDesk(b.dataset.desk));
    $('#hHow').onclick = () => go('howto');
    $('#hStats').onclick = () => go('stats');
    $('#hBook').onclick = () => go('handbook');
    $('#hOut').onclick = () => { session = null; go('login'); };
  };

  function startDesk(id) {
    let ids;
    if (id === '__mixed') ids = shuffle(PAPERS).slice(0, 10).map(p => p.id);
    else {
      // unanswered papers first, each group shuffled
      const ps = papersOf(id);
      const fresh = shuffle(ps.filter(p => !prog.answers[p.id]));
      const seen = shuffle(ps.filter(p => prog.answers[p.id]));
      ids = fresh.concat(seen).map(p => p.id);
    }
    session = { desk: id, queue: ids, idx: 0, score: 0, streak: 0, correct: 0, answered: 0 };
    go('intro');
  }

  /* ---------- SECTION INTRO (before each section) ---------- */
  screens.intro = function () {
    const c = session.desk === '__mixed' ? null : catById(session.desk);
    const tips = c ? L(c.tips) : [];
    app().innerHTML = `
      <div class="screen intro" style="max-width:760px;margin:0 auto">
        <div class="banner">⚠ <span>${T('sectionNote')}</span></div>
        <div class="card">
          <div class="desk-icon">${c ? c.icon : '✦'}</div>
          <h2 style="margin-top:12px">${c ? H(c.name) : T('mixed')}</h2>
          ${c ? `<div class="journal-name">${H(c.journal)}</div>` : ''}
          <p>${c ? H(c.intro) : esc(T('mixedDesc'))}</p>
          ${tips.length ? `<h3 class="small muted" style="font-family:var(--sans);text-transform:uppercase;letter-spacing:.1em;margin-top:18px">${T('watchFor')}</h3><ul class="tips">${tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          <p class="small muted" style="margin-top:16px">${session.queue.length} ${T('papers')}</p>
          <div class="btn-row">
            <button class="btn" id="startBtn">${T('startSection')} →</button>
            <button class="btn secondary" id="backBtn">${T('back')}</button>
          </div>
        </div>
      </div>`;
    $('#startBtn').onclick = () => { reviewState = null; go('review'); };
    $('#backBtn').onclick = () => { session = null; go('home'); };
  };

  /* ---------- REVIEW ---------- */
  function renderFigure(f, n) {
    const isTable = f.type === 'table';
    const label = isTable ? T('tableL') : T('figure');
    const body = Charts.render(f);
    const dv = isTable ? '' : `<button class="toggle" data-dv>${T('showData')}</button><div class="dv" hidden>${Charts.dataView(f)}</div>`;
    return `<div class="fig">
      <div class="fig-title"><b>${label} ${n}.</b>${H(f.title)}</div>
      ${body}
      ${f.caption ? `<div class="caption">${H(f.caption)}</div>` : ''}
      ${dv}
    </div>`;
  }

  screens.review = function () {
    const p = PAPERS.find(x => x.id === session.queue[session.idx]);
    const c = catById(p.cat);
    let fn = 0, tn = 0;
    const figs = p.figures.map(f => renderFigure(f, f.type === 'table' ? ++tn : ++fn)).join('');
    const msId = 'MS-' + (2026) + '-' + String(1000 + PAPERS.indexOf(p) * 7 % 9000).padStart(4, '0');
    const autoNote = window.LANG === 'zh' && typeof p.title === 'string' ? `<div class="banner">ⓘ <span>${T('autoTranslated')}</span></div>` : '';
    app().innerHTML = `
      <div class="screen">
        <div class="review-head">
          <span>${c.icon} ${H(c.name)}</span>
          <span>${T('manuscript')} ${session.idx + 1} ${T('of')} ${session.queue.length}</span>
        </div>
        ${autoNote}
        <div class="paper-wrap">
          <article class="paper" id="paper" data-watermark="${esc(T('fictional'))}">
            <div class="journal"><span>${H(c.journal)}</span><span>${msId}</span></div>
            <h2>${H(p.title)}</h2>
            <div class="authors">${esc(p.authors)}</div>
            <div class="kw">${T('keywords')}: ${H(p.keywords)}</div>
            <section><h3>${T('abstract')}</h3><div class="abstract"><p>${H(p.abstract)}</p></div></section>
            <section><h3>${T('methods')}</h3><p>${H(p.methods)}</p></section>
            <section><h3>${T('figures')}</h3>${figs}</section>
            <section><h3>${T('results')}</h3><p>${H(p.results)}</p></section>
            <section><h3>${T('conclusion')}</h3><p>${H(p.conclusion)}</p></section>
          </article>
          <div class="stamp-layer" id="stampLayer"></div>
        </div>
        <div id="verdictBox"></div>
        <div class="decision" id="decisionBar">
          <span class="label">${T('yourDecision')}</span>
          <div class="choices">
            <button class="choice reject" data-choice="reject">${T('reject')}<span class="kbd">R</span></button>
            <button class="choice publish" data-choice="publish">${T('publish')}<span class="kbd">P</span></button>
          </div>
        </div>
      </div>`;
    app().querySelectorAll('[data-dv]').forEach(b => b.onclick = () => {
      const d = b.nextElementSibling; d.hidden = !d.hidden;
      b.textContent = d.hidden ? T('showData') : T('hideData');
    });
    app().querySelectorAll('[data-choice]').forEach(b => b.onclick = () => decide(b.dataset.choice));
    if (reviewState && reviewState.id === p.id) showOutcome(p, reviewState.choice, false); // re-render (e.g. language switch)
  };

  function decide(choice) {
    const p = PAPERS.find(x => x.id === session.queue[session.idx]);
    if (reviewState && reviewState.id === p.id) return;
    const correct = choice === p.verdict;
    session.answered++;
    let gained = 0;
    if (correct) {
      session.streak++; session.correct++;
      gained = 100 + Math.min(100, 20 * (session.streak - 1));
      session.score += gained;
    } else session.streak = 0;
    prog.answers[p.id] = { choice, correct, t: Date.now() };
    prog.score += gained;
    prog.bestStreak = Math.max(prog.bestStreak || 0, session.streak);
    saveProg();
    reviewState = { id: p.id, choice, gained };
    showOutcome(p, choice, true);
    updateHud();
  }

  function showOutcome(p, choice, animate) {
    const correct = choice === p.verdict;
    app().querySelectorAll('[data-choice]').forEach(b => { b.disabled = true; });
    // stamp
    const layer = $('#stampLayer');
    // stamp lands where the reviewer is currently looking on the page
    if (animate) {
      const r = layer.parentElement.getBoundingClientRect();
      const top = Math.max(40, Math.min(r.height - 160, window.innerHeight * 0.3 - r.top));
      reviewState.stampTop = top;
    }
    layer.style.paddingTop = ((reviewState && reviewState.stampTop) || 160) + 'px';
    const word = choice === 'publish' ? T('stampPublish') : T('stampReject');
    layer.innerHTML = `<div class="stamp ${choice}" style="${animate ? '' : 'animation:none;opacity:.9;transform:rotate(var(--rot))'}">${esc(word)}<small>${esc(user)} · ${new Date().toISOString().slice(0, 10)}</small></div>`;
    if (animate) {
      const paper = $('#paper');
      setTimeout(() => { paper.classList.add('shake'); }, 300);
      setTimeout(() => { paper.classList.remove('shake'); }, 700);
      // tiny ink splatter
      const st = layer.querySelector('.stamp');
      for (let i = 0; i < 6; i++) {
        const d = document.createElement('i');
        d.className = 'ink-splash';
        d.style.background = 'currentColor';
        d.style.left = (20 + Math.random() * 60) + '%';
        d.style.top = (Math.random() * 100) + '%';
        d.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
        d.style.setProperty('--dy', (Math.random() * 60 - 30) + 'px');
        st.appendChild(d);
      }
      try { navigator.vibrate && navigator.vibrate(30); } catch (e) {}
    }
    // verdict
    const last = session.idx === session.queue.length - 1;
    const right = p.verdict === 'publish' ? T('publish') : T('reject');
    const gained = reviewState && reviewState.gained;
    $('#verdictBox').innerHTML = `
      <div class="verdict ${correct ? 'ok' : 'bad'}" style="${animate ? '' : 'animation:none'}">
        <div class="head">${correct ? '✔ ' + T('correct') : '✘ ' + T('wrong')}
          ${correct && gained ? `<span class="points">+${gained} ${T('points')}</span>` : ''}</div>
        ${correct ? '' : `<p>${T('correctWas')}: <span class="tag ${p.verdict}">${right}</span></p>`}
        <div><b>${p.verdict === 'publish' ? T('verdictSound') : T('verdictFlaw')}:</b> <span class="tag ${p.verdict}">${H(p.flaw)}</span></div>
        <p>${H(p.explain)}</p>
        <div class="btn-row"><button class="btn" id="nextBtn">${last ? T('finish') : T('next')} →</button></div>
      </div>`;
    $('#decisionBar').style.display = 'none';
    $('#nextBtn').onclick = next;
    if (animate) setTimeout(() => {
      const v = $('#verdictBox'); if (v) v.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 1200);
  }

  function next() {
    reviewState = null;
    if (session.idx < session.queue.length - 1) { session.idx++; go('review'); }
    else go('summary');
  }

  /* ---------- SUMMARY ---------- */
  function rankFor(acc) {
    let r = UI.ranks[0];
    UI.ranks.forEach(x => { if (acc >= x.min) r = x; });
    return L(r);
  }
  screens.summary = function () {
    const acc = session.answered ? session.correct / session.answered : 0;
    const c = session.desk === '__mixed' ? null : catById(session.desk);
    app().innerHTML = `
      <div class="screen" style="max-width:760px;margin:0 auto">
        <h2>${T('summary')}: ${c ? H(c.name) : T('mixed')}</h2>
        <div class="big-stats">
          <div class="tile"><div class="v">${session.correct}/${session.answered}</div><div class="k">${T('correctCount')}</div></div>
          <div class="tile"><div class="v">${Math.round(acc * 100)}%</div><div class="k">${T('accuracy')}</div></div>
          <div class="tile"><div class="v">${session.score}</div><div class="k">${T('score')}</div></div>
        </div>
        <div class="card">
          <div class="small muted">${T('rank')}</div>
          <div class="rank">${esc(rankFor(acc))}</div>
        </div>
        <div class="btn-row">
          <button class="btn" id="againBtn">${T('again')}</button>
          <button class="btn secondary" id="homeBtn2">${T('home')}</button>
          <button class="btn secondary" id="statsBtn2">${T('myStats')}</button>
        </div>
      </div>`;
    const d = session.desk;
    $('#againBtn').onclick = () => startDesk(d);
    $('#homeBtn2').onclick = () => { session = null; go('home'); };
    $('#statsBtn2').onclick = () => { session = null; go('stats'); };
  };

  /* ---------- MY STATISTICS ---------- */
  screens.stats = function () {
    const ans = prog.answers;
    const ids = Object.keys(ans);
    const total = ids.length, ok = ids.filter(i => ans[i].correct).length;
    const desks = CATEGORIES.map(c => {
      const s = deskStats(c.id);
      const pct = s.done ? Math.round(s.ok / s.done * 100) : 0;
      return `<div class="hbar"><span>${c.icon} ${H(c.name)}</span><div class="track"><div class="fill" style="width:${pct}%"></div></div><span class="num">${s.done ? pct + '%' : '—'}</span></div>`;
    }).join('');
    const cnt = { ps: 0, rf: 0, pf: 0, rs: 0 };
    const traps = {};
    ids.forEach(i => {
      const p = PAPERS.find(x => x.id === i); if (!p) return;
      const a = ans[i];
      if (p.verdict === 'publish') { a.choice === 'publish' ? cnt.ps++ : cnt.rs++; }
      else { a.choice === 'reject' ? cnt.rf++ : cnt.pf++; }
      if (!a.correct) { const k = L(p.flaw); traps[k] = (traps[k] || 0) + 1; }
    });
    const maxC = Math.max(1, cnt.ps, cnt.rf, cnt.pf, cnt.rs);
    const bar = (label, v, color) => `<div class="hbar"><span>${label}</span><div class="track"><div class="fill" style="width:${v / maxC * 100}%;background:${color}"></div></div><span class="num">${v}</span></div>`;
    const trapList = Object.entries(traps).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div class="trap"><span>${esc(k)}</span><b>×${v}</b></div>`).join('');
    app().innerHTML = `
      <div class="screen">
        <h2>${T('statsTitle')}</h2>
        <div class="big-stats">
          <div class="tile"><div class="v">${total}</div><div class="k">${T('totalReviewed')} / ${PAPERS.length}</div></div>
          <div class="tile"><div class="v">${ok}</div><div class="k">${T('totalCorrect')}</div></div>
          <div class="tile"><div class="v">${total ? Math.round(ok / total * 100) + '%' : '—'}</div><div class="k">${T('accuracy')}</div></div>
          <div class="tile"><div class="v">${prog.bestStreak || 0}</div><div class="k">${T('bestStreak')}</div></div>
          <div class="tile"><div class="v">${prog.score || 0}</div><div class="k">${T('totalScore')}</div></div>
        </div>
        <div class="grid-2">
          <div class="card"><h3>${T('byDesk')}</h3><div class="hbars">${desks}</div></div>
          <div class="card"><h3>${T('byDecision')}</h3><div class="hbars">
            ${bar('✔ ' + T('publishedSound'), cnt.ps, 'var(--publish)')}
            ${bar('✔ ' + T('rejectedFlawed'), cnt.rf, 'var(--good)')}
            ${bar('✘ ' + T('publishedFlawed'), cnt.pf, 'var(--reject)')}
            ${bar('✘ ' + T('rejectedSound'), cnt.rs, 'var(--s4)')}
          </div></div>
        </div>
        <div class="card" style="margin-top:14px"><h3>${T('fellFor')}</h3>
          <div class="trap-list">${trapList || `<p class="muted">${T('noneYet')}</p>`}</div>
        </div>
        <div class="btn-row">
          <button class="btn" id="sHome">${T('home')}</button>
          <button class="btn secondary" id="sReset">${T('resetStats')}</button>
        </div>
      </div>`;
    $('#sHome').onclick = () => go('home');
    let armed = false;
    $('#sReset').onclick = e => {
      if (!armed) { armed = true; e.target.textContent = T('resetConfirm'); return; }
      prog = { answers: {}, score: 0, bestStreak: 0 }; saveProg(); go('stats');
    };
  };

  /* ---------- HANDBOOK ---------- */
  screens.handbook = function () {
    app().innerHTML = `
      <div class="screen" style="max-width:760px;margin:0 auto">
        <h2>${T('handbook')}</h2>
        <p class="muted">${T('hbIntro')}</p>
        <div class="card">${HANDBOOK.map(h => `<div class="hb-item"><b>${H(h.name)}</b><div class="muted">${H(h.text)}</div></div>`).join('')}</div>
        <div class="btn-row"><button class="btn" id="hbHome">${T('home')}</button></div>
      </div>`;
    $('#hbHome').onclick = () => go('home');
  };

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', e => {
    if (current !== 'review' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target && /input|textarea/i.test(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    if (!reviewState && k === 'p') decide('publish');
    else if (!reviewState && k === 'r') decide('reject');
    else if (reviewState && (k === 'enter' || k === 'n' || k === 'arrowright')) next();
  });

  /* ---------- boot ---------- */
  $('#langBtn').onclick = () => setLang(window.LANG === 'zh' ? 'en' : 'zh');
  $('#themeBtn').onclick = () => applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  $('#homeBtn').onclick = () => { if (user) { session = null; reviewState = null; go('home'); } };
  $('#brandBtn').onclick = () => { if (user && current !== 'login' && current !== 'disclaimer') { session = null; reviewState = null; go('home'); } };
  if (user) loadProg();
  document.documentElement.lang = window.LANG === 'zh' ? 'zh-CN' : 'en';
  document.title = T('title');
  applyTheme(document.documentElement.getAttribute('data-theme'));
  go('login');
})();

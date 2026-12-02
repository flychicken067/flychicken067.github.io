/**
 * [INPUT]: 依赖 window.SOPHON_BOARD_DATA、sophon-board.css 与原生 localStorage / Canvas API
 * [OUTPUT]: 驱动唯一纯粹的「智子版 aihot.news」三档自适应导航（窄窗顶底栏 / 中窗 72px 图标轨 / 宽屏完整侧栏）与全部阅读栏目
 * [POS]: poteto-slide-craft/sophon-board-app.js（零依赖前端控制器，零虚构样板跳转、零社媒装饰）
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */
(function () {
  'use strict';

  const D = window.SOPHON_BOARD_DATA;
  const navRoot = document.getElementById('ah-nav');
  const railRoot = document.getElementById('ah-rail-nav');
  const bottomRoot = document.getElementById('ah-bottom-bar');
  const phoneSwitch = document.getElementById('phone-switch');
  const mainEl = document.getElementById('ah-main');
  const metaScheme = document.querySelector('meta[name="color-scheme"]');

  const READ_KEY = 'sophon_read_v2';
  const STAR_KEY = 'sophon_star_v2';

  const ICONS = {
    bolt: '<path d="M13 2.5L4.5 13.5H11l-1 8L19.5 10.5H13z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
    flame: '<path d="M12 22c4 0 7-2.7 7-7 0-3.6-2.4-6.2-4-8-.5 2-1.6 3.4-3 4 .3-3-1-6-4-8 0 4-4 6.5-4 11 0 4.3 3 8 8 8z"/>',
    daily: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    bookmark: '<path d="M6 3.5h12v17l-6-4-6 4z"/>',
    bars: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    clock: '<path d="M3.5 12a8.5 8.5 0 102.5-6"/><path d="M3.5 4v4h4"/><path d="M12 8v4l2.5 2"/>',
    gift: '<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v7.5a1 1 0 001 1h12a1 1 0 001-1V12M12 8v12.5"/>',
    plug: '<path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 01-10 0zM12 16v5"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
    more: '<circle cx="12" cy="8" r="3.8"/><path d="M4.8 20.2c.9-3.5 3.8-5.7 7.2-5.7s6.3 2.2 7.2 5.7"/>'
  };

  function svg(name, size = 18, fill = 'none') {
    return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg>`;
  }

  function loadJson(k) {
    try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch (_) { return {}; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {}
  }

  const state = {
    view: 'selected',
    cat: '全部',
    q: '',
    topicFilter: '全部',
    dailyDate: '2026-11-26',
    lbTab: 'table',
    onlyCn: false,
    onlyOss: false,
    openHot: { 1: true },
    readIds: loadJson(READ_KEY),
    starIds: loadJson(STAR_KEY)
  };

  const NAV_GROUPS = [
    ['内容', [
      ['selected', '精选', 'bolt', () => String(D.stats.selected24h)],
      ['all', '全部 AI 动态', 'list', () => '5,388'],
      ['hot', '热点榜', 'flame', () => 'Top 10'],
      ['daily', 'AI 日报', 'daily', () => D.stats.dailiesCount + '期'],
      ['topics', '主题与原典', 'grid', () => String(D.topics.length)],
      ['starred', '收藏', 'bookmark', () => String(Object.keys(state.starIds).length || '')]
    ]],
    ['模型', [
      ['leaderboard', '模型榜', 'bars', () => '94'],
      ['resets', '重置监控', 'clock', () => ''],
      ['tokens', 'Token 羊毛', 'gift', () => String(D.freeTokens.length)]
    ]],
    ['更多', [
      ['agent', 'Agent 接入', 'plug', () => 'MCP'],
      ['about', '关于', 'info', () => '']
    ]]
  ];

  const COMPACT_TABS = [
    ['selected', '精选', 'bolt'],
    ['all', '全部', 'list'],
    ['hot', '热点', 'flame'],
    ['daily', '日报', 'daily'],
    ['leaderboard', '模型榜', 'bars'],
    ['more', '我的', 'more']
  ];

  const MORE_VIEWS = new Set(['more', 'topics', 'starred', 'resets', 'tokens', 'agent', 'about']);

  /* Two-state color-scheme toggle (modern-web-guidance: dark-mode-toggle) */
  const darkMql = window.matchMedia('(prefers-color-scheme: dark)');
  function currentRenderedDark() {
    let stored = null;
    try { stored = localStorage.getItem('color-scheme'); } catch (_) {}
    if (stored === 'dark') return true;
    if (stored === 'light') return false;
    return darkMql.matches;
  }
  function flipTheme() {
    const target = currentRenderedDark() ? 'light' : 'dark';
    const sys = darkMql.matches ? 'dark' : 'light';
    if (target === sys) {
      try { localStorage.removeItem('color-scheme'); } catch (_) {}
      metaScheme.content = 'light dark';
    } else {
      try { localStorage.setItem('color-scheme', target); } catch (_) {}
      metaScheme.content = target;
    }
    if (state.view === 'leaderboard' && state.lbTab === 'chart') render();
  }

  document.getElementById('theme-toggle').addEventListener('click', flipTheme);
  document.getElementById('phone-theme-btn').addEventListener('click', flipTheme);
  window.addEventListener('storage', (e) => {
    if (e.key === 'color-scheme') {
      metaScheme.content = e.newValue ?? 'light dark';
      if (state.view === 'leaderboard' && state.lbTab === 'chart') render();
    }
  });
  darkMql.addEventListener('change', () => {
    if (state.view === 'leaderboard' && state.lbTab === 'chart') render();
  });

  ['brand-home', 'phone-home'].forEach((id) => {
    document.getElementById(id).addEventListener('click', (e) => {
      e.preventDefault();
      state.view = 'selected';
      render();
    });
  });

  function goView(id) {
    state.view = id;
    render();
    window.scrollTo({ top: 0 });
  }

  function renderNavShells() {
    // 1. Phone top segmented switch (精选 | 全部)
    phoneSwitch.replaceChildren();
    [['selected', '精选'], ['all', '全部']].forEach(([id, label]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ah-pill' + (state.view === id ? ' is-active' : '');
      b.textContent = label;
      b.onclick = () => goView(id);
      phoneSwitch.appendChild(b);
    });

    // 2. 700–940px 72px slim icon rail
    railRoot.replaceChildren();
    const logoDot = document.createElement('button');
    logoDot.type = 'button';
    logoDot.className = 'ah-rail-btn';
    logoDot.style.blockSize = '40px';
    logoDot.title = 'SOPHON 首页';
    logoDot.innerHTML = '<span class="ah-wordmark-dot"></span>';
    logoDot.onclick = () => goView('selected');
    railRoot.appendChild(logoDot);

    COMPACT_TABS.forEach(([id, label, icon]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ah-rail-btn';
      const active = state.view === id || (id === 'more' && MORE_VIEWS.has(state.view));
      if (active) b.setAttribute('aria-current', 'page');
      b.innerHTML = `${svg(icon, 19)}<span>${label}</span>`;
      b.onclick = () => goView(id);
      railRoot.appendChild(b);
    });

    // 3. < 700px bottom tab bar
    bottomRoot.replaceChildren();
    COMPACT_TABS.forEach(([id, label, icon]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ah-tab-btn';
      const active = state.view === id || (id === 'more' && MORE_VIEWS.has(state.view));
      if (active) b.setAttribute('aria-current', 'page');
      b.innerHTML = `${svg(icon, 19)}<span>${label}</span>`;
      b.onclick = () => goView(id);
      bottomRoot.appendChild(b);
    });

    // 4. >= 941px full grouped sidebar
    navRoot.replaceChildren();
    NAV_GROUPS.forEach(([groupTitle, items]) => {
      const wrap = document.createElement('div');
      const hd = document.createElement('div');
      hd.className = 'ah-nav-group-label';
      hd.textContent = groupTitle;
      wrap.appendChild(hd);

      const ul = document.createElement('ul');
      ul.className = 'ah-nav-list';
      items.forEach(([id, label, icon, countFn]) => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ah-nav-item';
        if (state.view === id) btn.setAttribute('aria-current', 'page');
        const cnt = countFn();
        btn.innerHTML = `<span class="ah-nav-icon">${svg(icon, 17)}</span><span>${label}</span>${cnt ? `<span class="ah-nav-count">${cnt}</span>` : ''}`;
        btn.onclick = () => goView(id);
        li.appendChild(btn);
        ul.appendChild(li);
      });
      wrap.appendChild(ul);
      navRoot.appendChild(wrap);
    });
  }

  function createItemCard(it, showCodex = true) {
    const li = document.createElement('li');
    li.className = 'ah-card ah-item' + (state.readIds[it.id] ? ' is-read' : '');
    const starred = Boolean(state.starIds[it.id]);
    const isHotScore = it.score >= 85;
    const codexParts = (it.codex || '').replace(/^原典坐标 · /, '智子原典 · ').split('：');
    const linksHtml = (it.links && it.links.length)
      ? `<div style="margin-block-start:8px;display:flex;flex-wrap:wrap;gap:6px">${it.links.map(([lbl, href]) => `<a class="ah-chip" href="${href}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">${lbl} ↗</a>`).join('')}</div>`
      : '';

    li.innerHTML = `
      <header class="ah-item-head">
        <span>${it.source}</span>
        ${it.firstParty ? '<span class="ah-chip ah-chip-first">一手</span>' : ''}
        ${it.also ? `<span>· ${it.also}</span>` : ''}
        <span class="mono">· ${it.time}</span>
        <span style="margin-inline-start:auto;display:inline-flex;align-items:center;gap:6px">
          <span class="ah-score-pill ${isHotScore ? 'is-hot' : ''}" title="双盲独立评分 ${it.score}/100">
            <span>AI 评分</span><span class="ah-score-sep" aria-hidden="true"></span><strong class="mono">${it.score}</strong>
          </span>
          <button type="button" class="ah-star-btn" aria-label="收藏" aria-pressed="${starred}">${svg('bookmark', 15, starred ? 'currentColor' : 'none')}</button>
        </span>
      </header>
      <article>
        <h3 class="ah-item-title">${it.title}</h3>
        <p class="ah-item-summary">${it.summary}</p>
        <p class="ah-item-reason">推荐理由：${it.reason}</p>
        ${linksHtml}
        ${showCodex && it.codex ? `<p class="ah-item-codex"><strong>${codexParts[0]}：</strong>${codexParts.slice(1).join('：')}</p>` : ''}
      </article>`;

    li.querySelector('.ah-item-title').onclick = () => {
      state.readIds[it.id] = 1;
      saveJson(READ_KEY, state.readIds);
      li.classList.add('is-read');
    };
    li.querySelector('.ah-star-btn').onclick = () => {
      if (state.starIds[it.id]) delete state.starIds[it.id];
      else state.starIds[it.id] = 1;
      saveJson(STAR_KEY, state.starIds);
      render();
    };
    return li;
  }

  function renderSelected(isAllMode = false) {
    const head = document.createElement('div');
    head.className = 'ah-page-head';
    head.innerHTML = `
      <h1 class="ah-h1">${isAllMode ? '全部 AI 动态' : '精选'}</h1>
      <span class="ah-meta-note mono">${D.stats.sources} 个信源 · 24h 收进 ${D.stats.raw24h.toLocaleString()} 条 → 精选 ${D.stats.selected24h} 条 · ${D.updatedAt}</span>
    `;
    mainEl.appendChild(head);

    if (!isAllMode) {
      const digest = document.createElement('section');
      digest.className = 'ah-well';
      digest.style.marginBlockEnd = '16px';
      digest.innerHTML = `
        <div style="font-size:12px;color:var(--accent);font-weight:600;margin-block-end:4px">${D.leadDigest.kicker}</div>
        <h2 style="font-size:15.5px;font-weight:650;color:var(--ink);margin-block-end:5px">${D.leadDigest.title}</h2>
        <p style="font-size:13.5px;line-height:1.7;color:var(--ink-2)">${D.leadDigest.body}</p>
      `;
      mainEl.appendChild(digest);
    }

    const bar = document.createElement('div');
    bar.className = 'ah-toolbar';
    const cats = ['全部', '一手', '模型', '产品', '行业', '论文', '教程'];
    const track = document.createElement('nav');
    track.className = 'ah-pill-track';
    track.setAttribute('aria-label', '分类筛选');
    cats.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ah-pill' + (state.cat === c ? ' is-active' : '');
      b.textContent = c;
      b.onclick = () => { state.cat = c; render(); };
      track.appendChild(b);
    });

    const inp = document.createElement('input');
    inp.type = 'search';
    inp.className = 'ah-search';
    inp.placeholder = '搜索模型、公司或原典…';
    inp.value = state.q;
    inp.oninput = (e) => { state.q = e.target.value; render(); inp.focus(); };

    bar.appendChild(track);
    bar.appendChild(inp);
    mainEl.appendChild(bar);

    const kw = state.q.trim().toLowerCase();
    const list = D.selectedItems.filter((it) => {
      if (state.cat === '一手' && !it.firstParty) return false;
      if (state.cat !== '全部' && state.cat !== '一手' && it.cat !== state.cat) return false;
      return !kw || (it.title + it.summary + it.source + (it.also || '') + (it.codex || '')).toLowerCase().includes(kw);
    });

    const groups = new Map();
    list.forEach((it) => {
      if (!groups.has(it.day)) groups.set(it.day, []);
      groups.get(it.day).push(it);
    });

    if (!groups.size) {
      const empty = document.createElement('div');
      empty.className = 'ah-well';
      empty.textContent = '当前筛选条件下暂无条目。';
      mainEl.appendChild(empty);
      return;
    }

    groups.forEach((items, dayName) => {
      const sec = document.createElement('section');
      const dbar = document.createElement('div');
      dbar.className = 'ah-daybar';
      dbar.innerHTML = `<span>${dayName}</span><span class="mono" style="color:var(--ink-4)">${items.length} 条</span>`;
      sec.appendChild(dbar);

      const ol = document.createElement('ol');
      ol.className = 'ah-feed-list';
      items.forEach((it) => ol.appendChild(createItemCard(it, !isAllMode)));
      sec.appendChild(ol);
      mainEl.appendChild(sec);
    });
  }

  function renderHot() {
    const head = document.createElement('div');
    head.className = 'ah-page-head';
    head.innerHTML = `
      <h1 class="ah-h1">热点榜</h1>
      <span class="ah-meta-note">过去 48 小时 AI 圈讨论最多的 10 个事件</span>
    `;
    mainEl.appendChild(head);

    const leadGrid = document.createElement('section');
    leadGrid.className = 'ah-hot-lead-grid';
    D.hotTopics.slice(0, 3).forEach((h) => {
      const art = document.createElement('article');
      art.className = 'ah-card ah-hot-lead';
      const open = Boolean(state.openHot[h.rank]);
      art.innerHTML = `
        <div>
          <div style="display:flex;align-items:center;gap:8px;margin-block-end:6px">
            <span class="ah-rank-tag ah-rank-${h.rank}">NO.0${h.rank}</span>
            <span class="mono" style="font-size:12px;color:var(--ink-4)">${h.trend}</span>
          </div>
          <h2 style="font-size:17px;font-weight:650;color:var(--ink);margin-block-end:6px">${h.title}</h2>
          <p class="ah-item-summary">${h.summary}</p>
          ${h.latest ? `<div class="ah-well" style="margin-block-start:10px;padding:9px 12px;font-size:13px"><strong style="color:var(--accent)">最新进展：</strong>${h.latest}</div>` : ''}
          <div style="margin-block-start:10px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:12px;color:var(--ink-4)">
            <span>${h.sourceLine}</span>
            <button type="button" class="ah-quiet-btn tl-btn">${open ? '收起时间线' : '事件时间线 (' + h.timeline.length + ')'}</button>
          </div>
          ${open ? `<div class="ah-timeline">${h.timeline.map(([t, s]) => `<div><span class="mono" style="color:var(--ink-4);margin-inline-end:8px">${t}</span>${s}</div>`).join('')}</div>` : ''}
        </div>
        <div class="ah-heat-box">
          <div class="ah-heat-num mono">${h.heat}</div>
          <div class="ah-heat-lbl">热度指数</div>
        </div>
      `;
      art.querySelector('.tl-btn').onclick = () => { state.openHot[h.rank] = !state.openHot[h.rank]; render(); };
      leadGrid.appendChild(art);
    });
    mainEl.appendChild(leadGrid);

    const restHead = document.createElement('div');
    restHead.className = 'ah-daybar';
    restHead.innerHTML = `<span>继续看 No.04–10</span><span style="color:var(--ink-4);font-weight:400">来源数 · 24h 走势 · 热度</span>`;
    mainEl.appendChild(restHead);

    const restCard = document.createElement('section');
    restCard.className = 'ah-card';
    D.hotTopics.slice(3).forEach((h) => {
      const row = document.createElement('article');
      row.className = 'ah-hot-rest-row';
      const up = h.trend.includes('↑');
      row.innerHTML = `
        <div class="mono" style="font-weight:700;color:var(--ink-4);padding-block-start:2px">${String(h.rank).padStart(2, '0')}</div>
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-block-end:4px">
            <h3 style="font-size:15px;font-weight:600;color:var(--ink)">${h.title}</h3>
            ${h.badge ? `<span class="ah-chip ah-chip-first">${h.badge}</span>` : ''}
          </div>
          <p style="font-size:13.8px;line-height:1.68;color:var(--ink-2)">${h.summary}</p>
        </div>
        <div class="mono" style="text-align:right;white-space:nowrap;font-size:12px">
          <div style="font-weight:700;color:var(--ink);font-size:14px">${h.heat}</div>
          <div style="color:${up ? 'var(--hot)' : 'var(--ink-4)'}">${h.sources} 源 · ${h.trend}</div>
        </div>
      `;
      restCard.appendChild(row);
    });
    mainEl.appendChild(restCard);

    const note = document.createElement('details');
    note.className = 'disclosure';
    note.style.marginBlockStart = '12px';
    note.innerHTML = `
      <summary>热度是怎么算的？了解榜单规则 ▾</summary>
      <div class="ah-well" style="font-size:13px;line-height:1.75;color:var(--ink-3)">
        热度看有多少独立账号和机构在讨论同一件事：同一机构重复发帖只计一次，越近的讨论权重越高，每过 24 小时减半；榜单只看过去 48 小时。
      </div>
    `;
    mainEl.appendChild(note);
  }

  function renderDaily() {
    const bar = document.createElement('div');
    bar.className = 'ah-toolbar';
    bar.innerHTML = `<h1 class="ah-h1">AI 日报</h1>`;
    const track = document.createElement('div');
    track.className = 'ah-pill-track';
    Object.keys(D.dailies).forEach((dt) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ah-pill mono' + (state.dailyDate === dt ? ' is-active' : '');
      b.textContent = dt + ' · ' + D.dailies[dt].issueNo;
      b.onclick = () => { state.dailyDate = dt; render(); };
      track.appendChild(b);
    });
    bar.appendChild(track);
    mainEl.appendChild(bar);

    const issue = D.dailies[state.dailyDate];
    const paper = document.createElement('article');
    paper.className = 'ah-report';
    paper.innerHTML = `
      <header class="ah-report-masthead">
        <div>
          <div class="mono" style="font-size:11.5px;letter-spacing:0.08em;color:var(--ink-4)">SOPHON · 每日 08:00 精编日报</div>
          <h2 style="font-size:20px;font-weight:650;margin-block-start:4px">${issue.dateLabel} · ${issue.issueNo}</h2>
        </div>
        <div style="font-size:12px;color:var(--ink-4)">${issue.windowNote}</div>
      </header>

      <div class="ah-report-stats">
        ${issue.metrics.map(([n, u]) => `
          <div class="ah-well" style="padding:10px 12px">
            <div class="mono" style="font-size:17px;font-weight:700;color:var(--ink)">${n}</div>
            <div style="font-size:11.5px;color:var(--ink-4)">${u}</div>
          </div>
        `).join('')}
      </div>

      <section>
        <div style="font-size:12px;font-weight:650;color:var(--hot);margin-block-end:6px">头条</div>
        <h3 style="font-size:18px;font-weight:650;line-height:1.42;color:var(--ink);margin-block-end:8px">${issue.headline.title}</h3>
        <p style="font-size:14.5px;line-height:1.76;color:var(--ink-2)">${issue.headline.summary}</p>
        <div style="margin-block-start:8px;font-size:12px;color:var(--ink-4)">${issue.headline.meta}</div>
        <div style="margin-block-start:5px;font-size:13px;color:var(--ink-3)">• ${issue.headline.related}</div>
      </section>

      ${issue.sections.map(([secName, entries]) => `
        <section class="ah-report-sec">
          <h3>${secName}</h3>
          <div style="display:flex;flex-direction:column;gap:13px">
            ${entries.map(([t, m, s]) => `
              <div>
                <div style="font-size:14.8px;font-weight:600;color:var(--ink)">${t} <span style="font-weight:400;font-size:12px;color:var(--ink-4)">· ${m}</span></div>
                ${s ? `<p style="font-size:13.8px;line-height:1.68;color:var(--ink-2);margin-block-start:3px">${s}</p>` : ''}
              </div>
            `).join('')}
          </div>
        </section>
      `).join('')}
    `;
    mainEl.appendChild(paper);
  }

  function renderLeaderboard() {
    const head = document.createElement('div');
    head.className = 'ah-page-head';
    head.innerHTML = `
      <h1 class="ah-h1">大模型排行榜（2026年11月）</h1>
      <span class="ah-meta-note mono">50 项评测 · 15 家机构 · 11/26 08:06 更新</span>
    `;
    mainEl.appendChild(head);

    const rule = document.createElement('p');
    rule.style.cssText = 'font-size:13.5px;line-height:1.7;color:var(--ink-3);margin-block-end:14px';
    rule.textContent = '只用第三方评测机构自己实测的成绩，厂商自报分数不计；权重：编程 38%、科研 19%、专业办公 19%、知识问答 14%、真人盲选 10%。';
    mainEl.appendChild(rule);

    const bar = document.createElement('div');
    bar.className = 'ah-toolbar';
    bar.innerHTML = `
      <div class="ah-pill-track">
        <button type="button" class="ah-pill ${state.lbTab === 'table' ? 'is-active' : ''}" id="lb-t">综合榜</button>
        <button type="button" class="ah-pill ${state.lbTab === 'chart' ? 'is-active' : ''}" id="lb-c">API 价格对比图</button>
      </div>
      <div class="ah-pill-track">
        <button type="button" class="ah-pill ${state.onlyCn ? 'is-active' : ''}" id="lb-cn">国产</button>
        <button type="button" class="ah-pill ${state.onlyOss ? 'is-active' : ''}" id="lb-oss">开源权重</button>
      </div>
    `;
    bar.querySelector('#lb-t').onclick = () => { state.lbTab = 'table'; render(); };
    bar.querySelector('#lb-c').onclick = () => { state.lbTab = 'chart'; render(); };
    bar.querySelector('#lb-cn').onclick = () => { state.onlyCn = !state.onlyCn; render(); };
    bar.querySelector('#lb-oss').onclick = () => { state.onlyOss = !state.onlyOss; render(); };
    mainEl.appendChild(bar);

    const rows = D.models.filter((m) => (!state.onlyCn || m.cn) && (!state.onlyOss || m.oss));

    if (state.lbTab === 'chart') {
      const panel = document.createElement('section');
      panel.className = 'ah-card';
      panel.style.cssText = 'padding:14px 16px;margin-block-end:14px';
      panel.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-block-end:8px;flex-wrap:wrap;gap:8px">
          <strong style="font-size:14px;color:var(--ink)">API 价格 × 实测评分前沿（越左越省，越高越强）</strong>
          <span style="font-size:12px;color:var(--ink-4)">连线为各成本档最高实测分</span>
        </div>
        <canvas id="pareto-cv" class="ah-chart-canvas" width="960" height="420"></canvas>
      `;
      mainEl.appendChild(panel);
      window.drawCleanPareto(panel.querySelector('#pareto-cv'), rows);
    }

    const wrap = document.createElement('div');
    wrap.className = 'table-wrapper';
    wrap.setAttribute('tabindex', '0');
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-labelledby', 'lb-caption');
    wrap.innerHTML = `
      <table class="ah-table" style="--label-2:'上线与覆盖';--label-3:'缓存命中';--label-4:'输入价';--label-5:'输出价';--label-6:'综合评分'">
        <caption id="lb-caption">当前展示 ${rows.length} 个代表模型（源自 94 模型完整榜），单位：人民币 / 百万 Token</caption>
        <thead>
          <tr>
            <th>模型</th><th>上线与评测覆盖</th><th>缓存命中</th><th>输入</th><th>输出</th><th>评分 ↓</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((m) => `
            <tr>
              <th scope="row">
                <span class="mono" style="color:var(--ink-4);margin-inline-end:6px">${String(m.rank).padStart(2, '0')}</span>
                <span>${m.name}</span>
                ${m.oss ? '<span class="ah-chip" style="margin-inline-start:6px">开源权重</span>' : ''}
                <div style="font-size:11.5px;font-weight:400;color:var(--ink-4);margin-inline-start:22px">${m.vendor}</div>
              </th>
              <td class="mono" style="font-size:12.5px;color:var(--ink-3)">${m.released} · ${m.cov}</td>
              <td class="mono">¥${m.cacheRmb}</td>
              <td class="mono">¥${m.inRmb}</td>
              <td class="mono">¥${m.outRmb}</td>
              <td class="mono"><strong style="font-size:14.5px;color:${m.frontier ? 'var(--accent)' : 'var(--ink)'}">${m.score.toFixed(1)}</strong></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
    mainEl.appendChild(wrap);
  }

  function renderTopics() {
    const head = document.createElement('div');
    head.className = 'ah-page-head';
    head.innerHTML = `
      <h1 class="ah-h1">主题与原典</h1>
      <span class="ah-meta-note">将短期 AI 动态对应到跨学科经典著作 · 避免重复视角</span>
    `;
    mainEl.appendChild(head);

    const groups = ['全部', ...new Set(D.topics.map((t) => t.group))];
    const bar = document.createElement('div');
    bar.className = 'ah-toolbar';
    const track = document.createElement('div');
    track.className = 'ah-pill-track';
    groups.forEach((g) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ah-pill' + (state.topicFilter === g ? ' is-active' : '');
      b.textContent = g;
      b.onclick = () => { state.topicFilter = g; render(); };
      track.appendChild(b);
    });
    bar.appendChild(track);
    mainEl.appendChild(bar);

    const list = document.createElement('div');
    list.className = 'ah-feed-list';
    D.topics.filter((t) => state.topicFilter === '全部' || t.group === state.topicFilter).forEach((t) => {
      const c = document.createElement('article');
      c.className = 'ah-card ah-item';
      c.innerHTML = `
        <div class="ah-item-head">
          <span class="ah-chip">${t.group}</span>
          <span class="mono" style="margin-inline-start:auto">${t.issue}</span>
        </div>
        <h3 style="font-size:15.5px;font-weight:600;color:var(--ink);margin-block-end:4px">${t.book}</h3>
        <p style="font-size:14px;color:var(--ink-2)">关联事实：${t.anchor}</p>
      `;
      list.appendChild(c);
    });
    mainEl.appendChild(list);
  }

  function renderStarred() {
    const head = document.createElement('div');
    head.className = 'ah-page-head';
    head.innerHTML = `<h1 class="ah-h1">收藏</h1><span class="ah-meta-note">保存在当前浏览器本地，无需注册</span>`;
    mainEl.appendChild(head);

    const items = D.selectedItems.filter((it) => state.starIds[it.id]);
    if (!items.length) {
      const w = document.createElement('div');
      w.className = 'ah-well';
      w.textContent = '还没有收藏的条目。在精选列表右上角点书签图标即可保存在本机。';
      mainEl.appendChild(w);
      return;
    }
    const ol = document.createElement('ol');
    ol.className = 'ah-feed-list';
    items.forEach((it) => ol.appendChild(createItemCard(it, true)));
    mainEl.appendChild(ol);
  }

  function renderResets() {
    const head = document.createElement('div');
    head.className = 'ah-page-head';
    head.innerHTML = `<h1 class="ah-h1">额度重置监控</h1><span class="ah-meta-note">每 10 分钟巡检官方公开动态</span>`;
    mainEl.appendChild(head);

    const list = document.createElement('div');
    list.className = 'ah-feed-list';
    D.resets.forEach((r) => {
      const sec = document.createElement('section');
      sec.className = 'ah-card';
      sec.style.padding = '16px 18px';
      sec.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;margin-block-end:12px">
          <h2 style="font-size:16px;font-weight:650">${r.name}</h2>
          <span class="ah-chip ah-chip-first">${r.state}</span>
        </div>
        <div class="ah-report-stats" style="margin-block-end:12px">
          ${r.metrics.map(([v, k]) => `<div class="ah-well" style="padding:10px 12px"><div class="mono" style="font-size:15.5px;font-weight:700">${v}</div><div style="font-size:11.5px;color:var(--ink-4)">${k}</div></div>`).join('')}
        </div>
        <p style="font-size:13.5px;line-height:1.7;color:var(--ink-2)">${r.note}</p>
      `;
      list.appendChild(sec);
    });
    mainEl.appendChild(list);
  }

  function renderTokens() {
    const head = document.createElement('div');
    head.className = 'ah-page-head';
    head.innerHTML = `<h1 class="ah-h1">Token 羊毛</h1><span class="ah-meta-note">官方公开渠道核实有效的免费 API 与试用额度</span>`;
    mainEl.appendChild(head);

    const wrap = document.createElement('div');
    wrap.className = 'table-wrapper';
    wrap.setAttribute('tabindex', '0');
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', '官方免费额度列表');
    wrap.innerHTML = `
      <table class="ah-table" style="--label-2:'免费额度';--label-3:'领取条件';--label-4:'核实时间'">
        <thead><tr><th>平台与模型</th><th>免费额度</th><th>适用条件</th><th>核实</th></tr></thead>
        <tbody>
          ${D.freeTokens.map((t) => `
            <tr>
              <th scope="row">${t.name}</th>
              <td class="mono" style="color:var(--accent);font-weight:600">${t.quota}</td>
              <td style="color:var(--ink-2)">${t.cond}</td>
              <td class="mono" style="font-size:12px;color:var(--ink-4)">${t.verified}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
    mainEl.appendChild(wrap);
  }

  function renderAgent() {
    const head = document.createElement('div');
    head.className = 'ah-page-head';
    head.innerHTML = `<h1 class="ah-h1">把 SOPHON 接进你的 Agent</h1><span class="ah-meta-note">Skill · MCP · RSS · API · 匿名只读，无需 API Key</span>`;
    mainEl.appendChild(head);

    const box = document.createElement('section');
    box.className = 'ah-card';
    box.style.padding = '20px 22px';
    box.innerHTML = `
      <h2 style="font-size:16px;font-weight:650;margin-block-end:6px">装一次，以后不用再更新</h2>
      <p style="font-size:14px;line-height:1.72;color:var(--ink-2)">Skill、MCP、RSS、API 读的是同一份数据：精选、热点、日报、周报。任意网址后加 <code>.md</code> 即返回给大模型读的纯净 Markdown。</p>

      <div class="ah-code-block">
        <div class="ah-code-head"><span>1. 远程 MCP 接入（Claude Code / Cursor / Codex）</span></div>
        <pre>claude mcp add --transport http sophon https://ivan-workshop.vercel.app/api/mcp</pre>
      </div>

      <div class="ah-code-block">
        <div class="ah-code-head"><span>2. 纯净 Markdown 版直接读取</span></div>
        <pre>curl -fsSL --compressed https://ivan-workshop.vercel.app/daily/2026-11-26.md
curl -fsSL --compressed https://ivan-workshop.vercel.app/leaderboard.md</pre>
      </div>
    `;
    mainEl.appendChild(box);
  }

  function renderAbout() {
    const box = document.createElement('section');
    box.className = 'ah-report';
    box.innerHTML = `
      <div style="font-size:12px;color:var(--accent);font-weight:600">关于 SOPHON</div>
      <h1 style="font-size:24px;font-weight:650;margin-block-start:6px;line-height:1.36">
        AI 圈每天都有新动静，<br><span style="color:var(--accent)">值得看的，只有几条。</span>
      </h1>
      <p style="font-size:14.5px;line-height:1.8;color:var(--ink-2);margin-block-start:12px">
        SOPHON 替你盯着 ${D.stats.sources} 个信源：抓取、归并、双盲打分、精选，每天 08:00 出一份日报，并为关键技术事件附上跨学科经典原典参照。免费，不用注册。
      </p>

      <div class="ah-report-stats" style="margin-block-start:18px">
        <div class="ah-well"><div class="mono" style="font-size:19px;font-weight:700">${D.stats.sources}</div><div style="font-size:12px;color:var(--ink-3);margin-block-start:2px">01 · 采集信源（最快 15min）</div></div>
        <div class="ah-well"><div class="mono" style="font-size:19px;font-weight:700">${D.stats.archivedTotal}</div><div style="font-size:12px;color:var(--ink-3);margin-block-start:2px">02 · 归并收录动态</div></div>
        <div class="ah-well"><div class="mono" style="font-size:19px;font-weight:700">${D.stats.selectedTotal.toLocaleString()}</div><div style="font-size:12px;color:var(--ink-3);margin-block-start:2px">03 · 双盲过线精选</div></div>
        <div class="ah-well"><div class="mono" style="font-size:19px;font-weight:700">${D.stats.dailiesCount} 期</div><div style="font-size:12px;color:var(--ink-3);margin-block-start:2px">04 · 每日 08:00 成刊</div></div>
      </div>

      <div class="ah-report-sec">
        <h3>做这个站的人</h3>
        <p style="font-size:14px;line-height:1.78;color:var(--ink-2)">
          Ivan 独立出品。每天抓 AI 圈的新动静，筛掉噪声，把真正值得看的几条留下来，放在更长的时间尺度里读懂它。原文版权归各来源所有。
        </p>
      </div>
    `;
    mainEl.appendChild(box);
  }

  function renderMoreHub() {
    const head = document.createElement('div');
    head.className = 'ah-page-head';
    head.innerHTML = `<h1 class="ah-h1">我的与更多栏目</h1><span class="ah-meta-note">在窄屏与分屏模式下快速进入全部子页</span>`;
    mainEl.appendChild(head);

    const grid = document.createElement('div');
    grid.className = 'ah-more-grid';
    [
      ['topics', '主题与原典', D.topics.length + ' 篇'],
      ['starred', '我的收藏', (Object.keys(state.starIds).length || 0) + ' 条'],
      ['resets', '额度重置监控', '10min 巡检'],
      ['tokens', 'Token 羊毛', D.freeTokens.length + ' 项'],
      ['agent', 'Agent 接入', 'MCP / .md'],
      ['about', '关于 SOPHON', D.stats.dailiesCount + ' 期']
    ].forEach(([id, label, sub]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ah-card ah-more-tile';
      b.innerHTML = `<strong style="font-size:14.5px;color:var(--ink)">${label}</strong><span class="mono" style="font-size:12px;color:var(--ink-4)">${sub} →</span>`;
      b.onclick = () => goView(id);
      grid.appendChild(b);
    });
    mainEl.appendChild(grid);

    const foot = document.createElement('div');
    foot.className = 'ah-well';
    foot.style.cssText = 'margin-block-start:14px;display:flex;justify-content:space-between;align-items:center';
    foot.innerHTML = `<span style="font-size:13px;color:var(--ink-2)">界面外观设置</span><button type="button" class="ah-quiet-btn" id="more-theme-btn"><span class="theme-to-dark">切换深色</span><span class="theme-to-light">切换浅色</span></button>`;
    foot.querySelector('#more-theme-btn').onclick = flipTheme;
    mainEl.appendChild(foot);
  }

  function render() {
    renderNavShells();
    mainEl.replaceChildren();
    if (state.view === 'selected') renderSelected(false);
    else if (state.view === 'all') renderSelected(true);
    else if (state.view === 'hot') renderHot();
    else if (state.view === 'daily') renderDaily();
    else if (state.view === 'leaderboard') renderLeaderboard();
    else if (state.view === 'topics') renderTopics();
    else if (state.view === 'starred') renderStarred();
    else if (state.view === 'resets') renderResets();
    else if (state.view === 'tokens') renderTokens();
    else if (state.view === 'agent') renderAgent();
    else if (state.view === 'more') renderMoreHub();
    else renderAbout();
  }

  render();
})();

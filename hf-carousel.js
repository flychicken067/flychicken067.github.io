/**
 * [INPUT]: Depends on window.IVAN_HF_DATA in ./studio-data.js and CSS classes (.hf-*) in ./studio.css.
 * [OUTPUT]: Exposes window.IvanHfCarousel.render(container, hooks) — renders Higgsfield SELECTED 3D metallic-bezel
 *           stacked card carousel (persistent DOM cards, zero side-card text bleed, keyboard/wheel/pointer swipe,
 *           dock rail) and the lower categorized 12-work plaza.
 * [POS]: ivan-studio/hf-carousel.js — Mode 1 (Stage & Works Plaza) view module (<=800 lines, zero inline styles).
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */
(() => {
  'use strict';

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  let activeIdx = 0;
  let keyBound = false;
  let latestSync = null;

  function relPos(idx, cur, total) {
    let diff = idx - cur;
    const half = Math.floor(total / 2);
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    if (diff === 0) return 'active';
    if (diff === -1) return 'prev';
    if (diff === 1) return 'next';
    if (diff === -2) return 'far-prev';
    if (diff === 2) return 'far-next';
    return 'off';
  }

  function renderStackCardHtml(sc, idx, hooks) {
    const work = hooks.getWork(sc.workId);
    const displayTitle = work ? work.title : sc.title;
    const rowsHtml = sc.rows.map(([hd, sub]) => `
      <div class="hf-sc-row">
        <strong>${esc(hd)}</strong>
        <span>${esc(sub)}</span>
      </div>`).join('');

    return `
      <article class="hf-stack-card" data-stack-idx="${idx}" data-work-id="${esc(sc.workId)}" data-pos="off">
        <div class="hf-bezel-screen">
          <div class="hf-selected-notch" aria-hidden="true">
            <span class="hf-notch-sub">当前预览</span>
            <span class="hf-notch-main">SELECTED</span>
          </div>

          <div class="hf-sc-stage">
            <div class="hf-sc-win">
              <div class="hf-sc-winbar">
                <i></i><i></i><i></i>
                <span class="hf-sc-addr">${esc(sc.addr)}</span>
              </div>
              <img class="hf-sc-pic" src="${esc(sc.shot)}" alt="${esc(displayTitle)}" loading="eager">
            </div>

            <aside class="hf-sc-side">
              <span class="hf-sc-kicker">${esc(sc.kicker)}</span>
              <div class="hf-sc-rows">${rowsHtml}</div>
              <div class="hf-sc-foot">${esc(sc.foot)}</div>
            </aside>
          </div>

          <div class="hf-bezel-overlay">
            <h2 class="hf-bezel-title">${esc(displayTitle)}</h2>
            <p class="hf-bezel-desc">${esc(sc.desc)}</p>
            <div class="hf-bezel-actions">
              <button type="button" class="hf-watch-btn" data-open-session="${esc(sc.workId)}">
                ▶ 打开体验与拆解
              </button>
              <button type="button" class="hf-creator-btn" data-open-profile="works">
                <span class="hf-creator-ava">IL</span>
                <span class="hf-creator-txt">
                  <span class="hf-creator-lbl">创作者主页</span>
                  <span class="hf-creator-name">一万刘 · @ivanliu</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderPlazaCardHtml(work) {
    return `
      <article class="hf-work-card" data-open-session="${esc(work.id)}" tabindex="0" role="button" aria-label="${esc(work.title)}">
        <div class="hf-wc-thumb">
          <img src="${esc(work.thumb)}" alt="${esc(work.title)}" loading="lazy">
          <span class="hf-wc-badge">${esc(work.catLabel)} · ${esc(work.liveBadge)}</span>
        </div>
        <div class="hf-wc-body">
          <h3 class="hf-wc-title">${esc(work.title)}</h3>
          <span class="hf-wc-go">打开拆解 →</span>
        </div>
      </article>`;
  }

  function render(container, hooks) {
    const data = window.IVAN_HF_DATA;
    const cards = hooks.getStackCards ? hooks.getStackCards() : data.stackCards;
    const total = cards.length;
    if (activeIdx >= total || activeIdx < 0) activeIdx = 0;

    const activeCat = hooks.getCategory();
    const allWorks = hooks.getAllWorks();
    const filtered = activeCat === 'all'
      ? allWorks
      : allWorks.filter((w) => w.cat === activeCat);

    container.innerHTML = `
      <section class="hf-cflow-wrap" aria-label="精选作品叠卡舞台">
        <div class="hf-cflow-stage" id="hf-cflow-stage">
          <div class="hf-stack-track" id="hf-stack-track">
            ${cards.map((sc, i) => renderStackCardHtml(sc, i, hooks)).join('')}
          </div>
        </div>

        <nav class="hf-dock-bar" aria-label="精选切换轨">
          <div class="hf-sku-dock-tabs" id="hf-dock-tabs">
            ${cards.map((sc, i) => `
              <button type="button" class="hf-sku-dock-pill" data-dock-idx="${i}">
                <span class="hf-pill-ava">${esc(sc.code)}</span>
                <span>${esc(sc.pillTitle)}</span>
              </button>`).join('')}
          </div>
        </nav>
      </section>

      <section class="hf-plaza-sec" id="hf-plaza-sec" aria-label="全部作品分类广场">
        <div class="hf-plaza-head">
          <h2 class="hf-plaza-ttl">全部真实作品（${filtered.length} / ${allWorks.length}）</h2>
          <div class="hf-cat-pills" role="tablist" aria-label="作品分类筛选">
            ${data.categories.map((c) => `
              <button type="button" class="hf-cat-pill${c.key === activeCat ? ' is-on' : ''}" data-cat-pick="${esc(c.key)}" role="tab" aria-selected="${c.key === activeCat}">
                ${esc(c.label)} (${c.count})
              </button>`).join('')}
          </div>
        </div>

        <div class="hf-plaza-grid">
          ${filtered.map(renderPlazaCardHtml).join('')}
        </div>
      </section>`;

    const cardEls = Array.from(container.querySelectorAll('.hf-stack-card'));
    const pillEls = Array.from(container.querySelectorAll('.hf-sku-dock-pill'));

    function syncPositions() {
      cardEls.forEach((el, i) => {
        el.setAttribute('data-pos', relPos(i, activeIdx, total));
      });
      pillEls.forEach((el, i) => {
        el.classList.toggle('is-active', i === activeIdx);
      });
    }

    function stepBy(delta) {
      activeIdx = (activeIdx + delta + total) % total;
      syncPositions();
    }

    latestSync = { stepBy, isStageVisible: hooks.isStageVisible };
    syncPositions();

    // Card clicks: side cards rotate to center; active card actions open session/profile
    cardEls.forEach((cardEl) => {
      cardEl.addEventListener('click', (ev) => {
        const sessBtn = ev.target.closest('[data-open-session]');
        if (sessBtn && cardEl.getAttribute('data-pos') === 'active') {
          ev.stopPropagation();
          hooks.openSession(sessBtn.getAttribute('data-open-session'));
          return;
        }
        const profBtn = ev.target.closest('[data-open-profile]');
        if (profBtn && cardEl.getAttribute('data-pos') === 'active') {
          ev.stopPropagation();
          hooks.openProfile(profBtn.getAttribute('data-open-profile'));
          return;
        }
        const idx = Number(cardEl.getAttribute('data-stack-idx'));
        if (idx !== activeIdx) {
          activeIdx = idx;
          syncPositions();
        } else if (!ev.target.closest('button')) {
          hooks.openSession(cardEl.getAttribute('data-work-id'));
        }
      });
    });

    // Dock pill clicks
    pillEls.forEach((pillEl) => {
      pillEl.addEventListener('click', () => {
        const idx = Number(pillEl.getAttribute('data-dock-idx'));
        if (idx === activeIdx) {
          hooks.openSession(cards[idx].workId);
        } else {
          activeIdx = idx;
          syncPositions();
        }
      });
    });

    // Horizontal wheel & pointer drag on stack stage
    const stageEl = container.querySelector('#hf-cflow-stage');
    let wheelLock = 0;
    stageEl.addEventListener('wheel', (ev) => {
      if (Math.abs(ev.deltaX) <= Math.abs(ev.deltaY) || Math.abs(ev.deltaX) < 18) return;
      ev.preventDefault();
      const now = Date.now();
      if (now - wheelLock < 320) return;
      wheelLock = now;
      stepBy(ev.deltaX > 0 ? 1 : -1);
    }, { passive: false });

    let dragStartX = null;
    stageEl.addEventListener('pointerdown', (ev) => {
      if (ev.target.closest('button')) return;
      dragStartX = ev.clientX;
    });
    stageEl.addEventListener('pointerup', (ev) => {
      if (dragStartX === null) return;
      const dx = ev.clientX - dragStartX;
      dragStartX = null;
      if (Math.abs(dx) > 48) stepBy(dx < 0 ? 1 : -1);
    });

    // Category filter pills & plaza cards
    container.querySelectorAll('[data-cat-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hooks.setCategory(btn.getAttribute('data-cat-pick'), true);
      });
    });

    container.querySelectorAll('.hf-work-card[data-open-session]').forEach((card) => {
      card.addEventListener('click', () => {
        hooks.openSession(card.getAttribute('data-open-session'));
      });
      card.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          hooks.openSession(card.getAttribute('data-open-session'));
        }
      });
    });

    if (!keyBound) {
      keyBound = true;
      window.addEventListener('keydown', (ev) => {
        if (!latestSync || !latestSync.isStageVisible()) return;
        const tag = (ev.target && ev.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || document.querySelector('dialog[open]')) return;
        if (ev.key === 'ArrowLeft') latestSync.stepBy(-1);
        if (ev.key === 'ArrowRight') latestSync.stepBy(1);
      });
    }
  }

  window.IvanHfCarousel = {
    render,
    setIndex(idx) {
      activeIdx = idx;
    },
  };
})();

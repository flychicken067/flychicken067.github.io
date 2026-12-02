/**
 * [INPUT]: Depends on ./studio-data.js, ./hf-carousel.js, ./hf-session.js, ./hf-profile.js,
 *          optional baked window.__IVAN_STATIC_STATE__, /api/profile-state, and /api/build-static.
 * [OUTPUT]: Coordinates SPA view routing (Stage / Session / @ivanliu Profile), top capsule navigation,
 *           persistent self-editing (bio slots, custom stack-card order, work briefs), and static dist export.
 * [POS]: ivan-studio/studio-app.js — Entry controller for 一万刘 · IVAN LIU standalone site (<=800 lines, zero inline styles).
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */
(() => {
  'use strict';

  const LS_KEY = 'ivan_hf_profile_state_v1';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const state = {
    mode: 'stage',       // 'stage' | 'session' | 'profile'
    activeCat: 'all',
    activeWorkId: 'w-hackertube',
    profileTab: 'works',
    editMode: false,
    persisted: {
      bio: {},           // { who, what, contact }
      works: {},         // { [workId]: { title, origin, process, boundary } }
      stackOrder: [],    // [workId, ...]
    },
  };

  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById('hf-toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2800);
  }

  function mergePersisted(raw) {
    if (!raw || typeof raw !== 'object') return;
    if (raw.bio && typeof raw.bio === 'object') {
      state.persisted.bio = { ...state.persisted.bio, ...raw.bio };
    }
    if (raw.works && typeof raw.works === 'object') {
      state.persisted.works = { ...state.persisted.works, ...raw.works };
    }
    if (Array.isArray(raw.stackOrder) && raw.stackOrder.length) {
      state.persisted.stackOrder = raw.stackOrder.filter((x) => typeof x === 'string');
    }
  }

  async function loadPersistedState() {
    if (typeof window.__IVAN_STATIC_STATE__ !== 'undefined') {
      mergePersisted(window.__IVAN_STATIC_STATE__);
    }
    try {
      const cached = localStorage.getItem(LS_KEY);
      if (cached) mergePersisted(JSON.parse(cached));
    } catch (_) { /* ignore storage errors */ }

    if (typeof window.__IVAN_STATIC_STATE__ !== 'undefined') return;

    try {
      const res = await fetch('/api/profile-state', { cache: 'no-store' });
      if (res.ok) {
        const payload = await res.json();
        if (payload && payload.state) {
          mergePersisted(payload.state);
          try { localStorage.setItem(LS_KEY, JSON.stringify(state.persisted)); } catch (_) {}
        }
      }
    } catch (_) { /* offline static host fallback keeps baked + localStorage */ }
  }

  async function savePersistedState() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state.persisted));
    } catch (_) {}

    try {
      const res = await fetch('/api/profile-state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state.persisted),
      });
      if (res.ok) {
        showToast('已保存至本机 profile_state.json');
        return;
      }
    } catch (_) {}
    showToast('已保存至浏览器本地记录');
  }

  async function triggerStaticBuild(btnEl) {
    if (btnEl) btnEl.disabled = true;
    showToast('正在通过门禁扫描并同步至 flychicken067.github.io …');
    try {
      const res = await fetch('/api/deploy-pages', { method: 'POST' });
      if (res.ok) {
        const info = await res.json();
        showToast(`已同步上线 (${info.commit})：flychicken067.github.io`);
        if (btnEl) btnEl.disabled = false;
        return;
      }
    } catch (_) {}
    showToast('当前为线上静态页，改完保存后在本地运行 python3 deploy_pages.py 即可同步');
    if (btnEl) btnEl.disabled = false;
  }

  function hydrateWork(base) {
    const ov = (state.persisted.works && state.persisted.works[base.id]) || {};
    return {
      ...base,
      title: ov.title && ov.title.trim() ? ov.title.trim() : base.title,
      brief: {
        origin: ov.origin && ov.origin.trim() ? ov.origin.trim() : base.brief.origin,
        process: ov.process && ov.process.trim() ? ov.process.trim() : base.brief.process,
        boundary: ov.boundary && ov.boundary.trim() ? ov.boundary.trim() : base.brief.boundary,
      },
    };
  }

  function getAllWorks() {
    return window.IVAN_HF_DATA.works.map(hydrateWork);
  }

  function getWork(workId) {
    const found = window.IVAN_HF_DATA.works.find((w) => w.id === workId) || window.IVAN_HF_DATA.works[0];
    return hydrateWork(found);
  }

  function getStackCards() {
    const baseCards = window.IVAN_HF_DATA.stackCards;
    const order = state.persisted.stackOrder || [];
    const byId = new Map(baseCards.map((c) => [c.workId, c]));
    const ordered = [];
    order.forEach((wid) => {
      if (byId.has(wid)) {
        ordered.push(byId.get(wid));
        byId.delete(wid);
      }
    });
    byId.forEach((card) => ordered.push(card));
    return ordered.map((card, idx) => ({
      ...card,
      code: String(idx + 1).padStart(2, '0'),
    }));
  }

  function getBioSlots() {
    return window.IVAN_HF_DATA.defaultBioSlots.map((slot) => ({
      ...slot,
      value: typeof state.persisted.bio[slot.key] === 'string' ? state.persisted.bio[slot.key] : slot.value,
    }));
  }

  function openBioEditor() {
    const dlg = document.getElementById('edit-dlg');
    if (!dlg) return;
    let draftOrder = getStackCards().map((c) => c.workId);
    const baseMap = new Map(window.IVAN_HF_DATA.stackCards.map((c) => [c.workId, c]));

    function paintModal(draftBio) {
      const slots = getBioSlots().map((s) => ({
        ...s,
        value: draftBio && typeof draftBio[s.key] === 'string' ? draftBio[s.key] : s.value,
      }));

      dlg.innerHTML = `
        <form class="hfs-fde-sheet" id="bio-edit-form">
          <div class="hfs-fde-hd">
            <span>本人设置：三栏原话 · 首屏叠卡顺序 · 静态打包</span>
            <button type="button" class="hfs-ghost-btn" data-close-edit>关闭 ✕</button>
          </div>

          ${slots.map((s) => `
            <label class="hfs-fde-field">
              <span class="hfs-fde-lbl">${esc(s.label)}（留空即显示未填写，绝不自动补词）</span>
              <textarea class="hfs-fde-ta" name="bio_${esc(s.key)}" placeholder="在这里输入你自己的原话…">${esc(s.value)}</textarea>
            </label>`).join('')}

          <div class="hfs-fde-field">
            <span class="hfs-fde-lbl">首屏 SELECTED 叠卡展示顺序（第 1 项为默认主卡）</span>
            <div class="hfs-order-list">
              ${draftOrder.map((wid, idx) => {
                const sc = baseMap.get(wid);
                const label = sc ? sc.pillTitle : wid;
                return `
                  <div class="hfs-order-row">
                    <span class="hfs-order-ttl">${String(idx + 1).padStart(2, '0')} · ${esc(label)}</span>
                    <span class="hfs-order-acts">
                      ${idx > 0 ? `<button type="button" class="hfs-ghost-btn" data-ord-top="${idx}">设为主卡</button>` : '<span class="hfs-tl-tag">当前主卡</span>'}
                      <button type="button" class="hfs-ghost-btn" data-ord-up="${idx}"${idx === 0 ? ' disabled' : ''}>↑</button>
                      <button type="button" class="hfs-ghost-btn" data-ord-dn="${idx}"${idx === draftOrder.length - 1 ? ' disabled' : ''}>↓</button>
                    </span>
                  </div>`;
              }).join('')}
            </div>
          </div>

          <div class="hfs-fde-ft">
            <button type="button" class="hfs-ghost-btn" data-export-dist>🚀 保存后同步到线上 (flychicken067.github.io)</button>
            <div class="hfs-fde-ft-right">
              <button type="button" class="hfs-ghost-btn" data-close-edit>取消</button>
              <button type="submit" class="hfs-lime-btn">保存设置</button>
            </div>
          </div>
        </form>`;

      const readDraftBio = () => {
        const fd = new FormData(dlg.querySelector('#bio-edit-form'));
        const out = {};
        slots.forEach((s) => { out[s.key] = String(fd.get(`bio_${s.key}`) || ''); });
        return out;
      };

      dlg.querySelectorAll('[data-close-edit]').forEach((b) => b.addEventListener('click', () => dlg.close()));
      dlg.querySelector('[data-export-dist]').addEventListener('click', (ev) => triggerStaticBuild(ev.currentTarget));

      dlg.querySelectorAll('[data-ord-top]').forEach((b) => {
        b.addEventListener('click', () => {
          const i = Number(b.getAttribute('data-ord-top'));
          const [picked] = draftOrder.splice(i, 1);
          draftOrder.unshift(picked);
          paintModal(readDraftBio());
        });
      });
      dlg.querySelectorAll('[data-ord-up]').forEach((b) => {
        b.addEventListener('click', () => {
          const i = Number(b.getAttribute('data-ord-up'));
          if (i > 0) {
            [draftOrder[i - 1], draftOrder[i]] = [draftOrder[i], draftOrder[i - 1]];
            paintModal(readDraftBio());
          }
        });
      });
      dlg.querySelectorAll('[data-ord-dn]').forEach((b) => {
        b.addEventListener('click', () => {
          const i = Number(b.getAttribute('data-ord-dn'));
          if (i < draftOrder.length - 1) {
            [draftOrder[i + 1], draftOrder[i]] = [draftOrder[i], draftOrder[i + 1]];
            paintModal(readDraftBio());
          }
        });
      });

      dlg.querySelector('#bio-edit-form').addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const latest = readDraftBio();
        Object.keys(latest).forEach((k) => { state.persisted.bio[k] = latest[k].trim(); });
        state.persisted.stackOrder = [...draftOrder];
        window.IvanHfCarousel.setIndex(0);
        dlg.close();
        await savePersistedState();
        renderApp();
      });
    }

    paintModal(null);
    if (!dlg.open) dlg.showModal();
  }

  function openWorkEditor(workId) {
    const dlg = document.getElementById('edit-dlg');
    if (!dlg) return;
    const work = getWork(workId);
    dlg.innerHTML = `
      <form class="hfs-fde-sheet" id="work-edit-form">
        <div class="hfs-fde-hd">
          <span>本人修改作品标题与三段说明</span>
          <button type="button" class="hfs-ghost-btn" data-close-edit>关闭 ✕</button>
        </div>
        <label class="hfs-fde-field">
          <span class="hfs-fde-lbl">作品标题</span>
          <input class="hfs-fde-inp" type="text" name="title" value="${esc(work.title)}">
        </label>
        <label class="hfs-fde-field">
          <span class="hfs-fde-lbl">为什么做这个</span>
          <textarea class="hfs-fde-ta" name="origin">${esc(work.brief.origin)}</textarea>
        </label>
        <label class="hfs-fde-field">
          <span class="hfs-fde-lbl">实际怎么做的</span>
          <textarea class="hfs-fde-ta" name="process">${esc(work.brief.process)}</textarea>
        </label>
        <label class="hfs-fde-field">
          <span class="hfs-fde-lbl">诚实边界（做到哪、没做哪）</span>
          <textarea class="hfs-fde-ta" name="boundary">${esc(work.brief.boundary)}</textarea>
        </label>
        <div class="hfs-fde-ft">
          <span></span>
          <div class="hfs-fde-ft-right">
            <button type="button" class="hfs-ghost-btn" data-close-edit>取消</button>
            <button type="submit" class="hfs-lime-btn">保存修改</button>
          </div>
        </div>
      </form>`;

    dlg.querySelectorAll('[data-close-edit]').forEach((b) => b.addEventListener('click', () => dlg.close()));
    dlg.querySelector('#work-edit-form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.currentTarget);
      state.persisted.works[workId] = {
        title: String(fd.get('title') || '').trim(),
        origin: String(fd.get('origin') || '').trim(),
        process: String(fd.get('process') || '').trim(),
        boundary: String(fd.get('boundary') || '').trim(),
      };
      dlg.close();
      await savePersistedState();
      renderApp();
    });
    if (!dlg.open) dlg.showModal();
  }

  function renderTopbar() {
    const bar = document.getElementById('hf-topbar');
    if (!bar) return;
    const cats = window.IVAN_HF_DATA.categories;

    bar.innerHTML = `
      <button type="button" class="hf-brand-btn" data-brand-home>
        <span class="hf-brand-ava">IL</span>
        <span class="hf-brand-cn">一万刘</span>
        <span class="hf-brand-hdl">@ivanliu</span>
      </button>

      <nav class="hf-pill-nav" aria-label="主导航">
        ${cats.map((c) => `
          <button type="button" class="hf-nav-tab${state.mode === 'stage' && state.activeCat === c.key ? ' is-on' : ''}" data-top-cat="${esc(c.key)}">
            <span>${esc(c.label)}</span>
            <span class="hf-nav-cnt">${c.count}</span>
          </button>`).join('')}
        <button type="button" class="hf-nav-tab" data-top-profile="trajectory">
          <span>来路与档案</span>
        </button>
      </nav>

      <div class="hf-top-right">
        <button type="button" class="hf-edit-toggle${state.editMode ? ' is-on' : ''}" data-top-edit>
          ${state.editMode ? '✓ 本人编辑中' : '✎ 本人编辑'}
        </button>
      </div>`;

    bar.querySelector('[data-brand-home]').addEventListener('click', () => {
      state.activeCat = 'all';
      openStage();
    });
    bar.querySelectorAll('[data-top-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-top-cat');
        setCategory(cat, cat !== 'all');
      });
    });
    bar.querySelector('[data-top-profile]').addEventListener('click', () => {
      openProfile('trajectory');
    });
    bar.querySelector('[data-top-edit]').addEventListener('click', () => {
      state.editMode = !state.editMode;
      renderTopbar();
      openBioEditor();
    });
  }

  const hooks = {
    getCategory: () => state.activeCat,
    setCategory(cat, scrollToPlaza) {
      state.activeCat = cat;
      state.mode = 'stage';
      renderApp();
      if (scrollToPlaza) {
        const sec = document.getElementById('hf-plaza-sec');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    getAllWorks,
    getWork,
    getStackCards,
    getBioSlots,
    getProfileTab: () => state.profileTab,
    setProfileTab(t) { state.profileTab = t; },
    isEditMode: () => state.editMode,
    toggleEditMode() {
      state.editMode = !state.editMode;
      showToast(state.editMode ? '本人编辑已开启，可点任意编辑按钮修改' : '已退出编辑提示状态');
    },
    isStageVisible: () => state.mode === 'stage',
    openStage,
    openSession,
    openProfile,
    openBioEditor,
    openWorkEditor,
  };

  function openStage(pushHash = true) {
    state.mode = 'stage';
    if (pushHash) history.replaceState(null, '', '#stage');
    renderApp();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openSession(workId, pushHash = true) {
    state.mode = 'session';
    state.activeWorkId = workId;
    if (pushHash) history.replaceState(null, '', `#work/${encodeURIComponent(workId)}`);
    renderApp();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openProfile(tab = 'works', pushHash = true) {
    state.mode = 'profile';
    state.profileTab = tab;
    if (pushHash) history.replaceState(null, '', `#profile/${encodeURIComponent(tab)}`);
    renderApp();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function syncFromHash() {
    const h = (location.hash || '').replace(/^#/, '');
    if (h.startsWith('work/')) {
      state.mode = 'session';
      state.activeWorkId = decodeURIComponent(h.slice(5)) || 'w-hackertube';
      return;
    }
    if (h.startsWith('profile')) {
      state.mode = 'profile';
      const sub = h.split('/')[1];
      state.profileTab = sub || 'works';
      return;
    }
    state.mode = 'stage';
  }

  function renderApp() {
    const elStage = document.getElementById('mode-stage');
    const elSess = document.getElementById('mode-session');
    const elProf = document.getElementById('mode-profile');

    elStage.hidden = state.mode !== 'stage';
    elSess.hidden = state.mode !== 'session';
    elProf.hidden = state.mode !== 'profile';

    if (state.mode === 'stage') {
      elSess.innerHTML = '';
      elProf.innerHTML = '';
      renderTopbar();
      window.IvanHfCarousel.render(document.getElementById('hf-stage-main'), hooks);
    } else if (state.mode === 'session') {
      elProf.innerHTML = '';
      window.IvanHfSession.render(elSess, getWork(state.activeWorkId), hooks);
    } else {
      elSess.innerHTML = '';
      window.IvanHfProfile.render(elProf, hooks);
    }
  }

  window.addEventListener('hashchange', () => {
    syncFromHash();
    renderApp();
  });

  document.addEventListener('DOMContentLoaded', async () => {
    await loadPersistedState();
    syncFromHash();
    renderApp();
  });
})();

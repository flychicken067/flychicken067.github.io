/**
 * [INPUT]: Depends on window.IVAN_HF_DATA in ./studio-data.js and CSS classes (.hfp-*, .hfs-*) in ./hf-session.css.
 * [OUTPUT]: Exposes window.IvanHfProfile.render(container, hooks) — renders Higgsfield @ivanliu 340px + fluid
 *           Creator Profile (left sticky identity card with 2x2 work stats & 3 self-editable empty-by-default bio slots;
 *           right segmented tabs for 12 works, verified 1991-2026 trajectory, and books & 4 rules).
 * [POS]: ivan-studio/hf-profile.js — Mode 3 (@ivanliu Creator Profile) view module (<=800 lines, zero inline styles).
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */
(() => {
  'use strict';

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  function render(container, hooks) {
    const data = window.IVAN_HF_DATA;
    let activeTab = hooks.getProfileTab() || 'works';

    function paint() {
      const bioSlots = hooks.getBioSlots();
      const allWorks = hooks.getAllWorks();

      let rightContent = '';
      if (activeTab === 'works') {
        rightContent = `
          <div class="hf-plaza-grid">
            ${allWorks.map((w) => `
              <article class="hf-work-card" data-prof-work="${esc(w.id)}" tabindex="0" role="button">
                <div class="hf-wc-thumb">
                  <img src="${esc(w.thumb)}" alt="${esc(w.title)}" loading="lazy">
                  <span class="hf-wc-badge">${esc(w.catLabel)} · ${esc(w.liveBadge)}</span>
                </div>
                <div class="hf-wc-body">
                  <h3 class="hf-wc-title">${esc(w.title)}</h3>
                  <span class="hf-wc-go">拆解 →</span>
                </div>
              </article>`).join('')}
          </div>`;
      } else if (activeTab === 'trajectory') {
        rightContent = `
          <div class="hfp-timeline">
            ${data.trajectory.map((row) => `
              <article class="hfp-tl-row">
                <div class="hfp-tl-yr">${esc(row.year)}</div>
                <div class="hfp-tl-body">
                  <strong>${esc(row.title)}</strong>
                  <p>${esc(row.detail)}</p>
                </div>
                <span class="hfp-tl-tag">${esc(row.badge)}</span>
              </article>`).join('')}
          </div>`;
      } else {
        rightContent = `
          <div class="hfp-timeline">
            ${data.booksAndRules.map((item) => `
              <article class="hfp-tl-row">
                <div class="hfp-tl-yr">${esc(item.kind)}</div>
                <div class="hfp-tl-body">
                  <strong>${esc(item.title)}</strong>
                  <p>${esc(item.detail)}</p>
                </div>
                <span class="hfp-tl-tag">${esc(item.tag)}</span>
              </article>`).join('')}
          </div>`;
      }

      container.innerHTML = `
        <div class="hfs-page">
          <header class="hfs-topbar">
            <div class="hfs-topbar-inner">
              <div class="hfs-crumb">
                <button type="button" class="hfs-back-btn" data-back-stage>← 返回展厅</button>
                <span class="hfs-crumb-sep">/</span>
                <span class="hfs-crumb-strong">一万刘 · @ivanliu</span>
              </div>
              <div class="hfs-top-acts">
                <button type="button" class="hfs-lime-btn" data-open-bio-edit>
                  ✎ 填写 / 修改个人三栏原话
                </button>
              </div>
            </div>
          </header>

          <div class="hfp-shell">
            <!-- 左侧 340px 固定创作者名片与三栏本人原话槽位 -->
            <aside class="hfp-aside" aria-label="创作者档案卡">
              <div class="hfp-ava-row">
                <div class="hfp-avatar">IL</div>
                <button type="button" class="hfs-ghost-btn" data-open-bio-edit>✎ 本人编辑</button>
              </div>
              <div>
                <h1 class="hfp-name">一万刘 · IVAN LIU</h1>
                <div class="hfp-handle">@ivanliu · 独立站</div>
              </div>

              <div class="hfp-stats">
                <div class="hfp-stat-cell"><strong>5 个</strong><span>网站与互动产品</span></div>
                <div class="hfp-stat-cell"><strong>2 套</strong><span>开源 Skills 与 MCP</span></div>
                <div class="hfp-stat-cell"><strong>3 篇</strong><span>公众号深度拆解</span></div>
                <div class="hfp-stat-cell"><strong>2 支</strong><span>程序化科普短片</span></div>
              </div>

              ${bioSlots.map((slot) => {
                const filled = Boolean(slot.value && slot.value.trim());
                return `
                  <div class="hfp-slot-box${filled ? ' is-filled' : ''}">
                    <div class="hfp-slot-lbl">
                      <span>${esc(slot.label)}</span>
                      <button type="button" class="hfs-ghost-btn" data-open-bio-edit>编辑</button>
                    </div>
                    <p class="hfp-slot-val${filled ? '' : ' is-empty'}">${filled ? esc(slot.value) : '【留空 · 点右上“编辑”填入本人原话，AI 不代写】'}</p>
                  </div>`;
              }).join('')}
            </aside>

            <!-- 右侧宽栏：全部作品 / 1991—2026 核验来路 / 书稿与四条戒尺 -->
            <main class="hfp-main">
              <div class="hf-cat-pills" role="tablist" aria-label="档案分页">
                <button type="button" class="hf-cat-pill${activeTab === 'works' ? ' is-on' : ''}" data-ptab="works" role="tab" aria-selected="${activeTab === 'works'}">
                  全部作品 (${allWorks.length})
                </button>
                <button type="button" class="hf-cat-pill${activeTab === 'trajectory' ? ' is-on' : ''}" data-ptab="trajectory" role="tab" aria-selected="${activeTab === 'trajectory'}">
                  1991—2026 核验来路 (${data.trajectory.length})
                </button>
                <button type="button" class="hf-cat-pill${activeTab === 'books' ? ' is-on' : ''}" data-ptab="books" role="tab" aria-selected="${activeTab === 'books'}">
                  书稿与四条戒尺 (${data.booksAndRules.length})
                </button>
              </div>

              ${rightContent}
            </main>
          </div>
        </div>`;

      container.querySelector('[data-back-stage]').addEventListener('click', () => hooks.openStage());
      container.querySelectorAll('[data-open-bio-edit]').forEach((b) => {
        b.addEventListener('click', () => hooks.openBioEditor());
      });
      container.querySelectorAll('[data-ptab]').forEach((b) => {
        b.addEventListener('click', () => {
          activeTab = b.getAttribute('data-ptab');
          hooks.setProfileTab(activeTab);
          paint();
        });
      });
      container.querySelectorAll('[data-prof-work]').forEach((card) => {
        card.addEventListener('click', () => hooks.openSession(card.getAttribute('data-prof-work')));
        card.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            hooks.openSession(card.getAttribute('data-prof-work'));
          }
        });
      });
    }

    paint();
  }

  window.IvanHfProfile = { render };
})();

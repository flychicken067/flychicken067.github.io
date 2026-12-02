/**
 * [INPUT]: Depends on CSS classes (.hfs-*) in ./hf-session.css and work items provided by studio-app.js.
 * [OUTPUT]: Exposes window.IvanHfSession.render(container, work, hooks) — renders Higgsfield let-me-grow
 *           1060px + 332px dual-column Session Inspector (breadcrumb bar, live iframe/video/image stage,
 *           4-cell metrics + expandable SVG stack bar, 214px SVG folder explorer + 4px 4-col contact sheet,
 *           frosted #insp-dlg modal inspector, 88px indented brief, and 332px sticky @ivanliu stream).
 * [POS]: ivan-studio/hf-session.js — Mode 2 (Session Inspector) view module (<=800 lines, zero inline styles).
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */
(() => {
  'use strict';

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const FOLDER_PATH = 'M2 3.5A1.5 1.5 0 0 1 3.5 2h3.88a1.5 1.5 0 0 1 1.06.44l1.12 1.12H16.5A1.5 1.5 0 0 1 18 5.06v8.44A1.5 1.5 0 0 1 16.5 15h-13A1.5 1.5 0 0 1 2 13.5v-10Z';

  function buildStackSvg(stack) {
    let cursor = 0;
    const rects = stack.map((item) => {
      const w = Math.max(2, Number(item.pct) || 0);
      const x = cursor;
      cursor += w;
      return `<rect class="hfs-stack-rect ${esc(item.cls || 'is-lime')}" x="${x}" y="0" width="${w}" height="6"></rect>`;
    }).join('');
    return `<svg class="hfs-stack-svg" viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true">${rects}</svg>`;
  }

  function buildStageViewport(work) {
    if (work.stageKind === 'video') {
      return `<video class="hfs-live-video" src="${esc(work.stageSrc)}" controls playsinline preload="metadata"></video>`;
    }
    if (work.stageKind === 'image') {
      return `<img class="hfs-live-heroimg" src="${esc(work.stageSrc)}" alt="${esc(work.title)}">`;
    }
    return `<iframe class="hfs-live-iframe" src="${esc(work.stageSrc)}" title="${esc(work.title)}" loading="eager"></iframe>`;
  }

  function openAssetModal(asset, work) {
    const dlg = document.getElementById('insp-dlg');
    if (!dlg) return;
    const visual = asset.img
      ? `<img class="hfs-modal-img" src="${esc(asset.img)}" alt="${esc(asset.title)}">`
      : `<div class="hfs-studio-card"><span class="hfs-studio-kicker">${esc(asset.pkgCode || 'MODULE')}</span><h3 class="hfs-studio-ttl">${esc(asset.title)}</h3><p class="hfs-studio-desc">${esc(asset.note)}</p></div>`;

    dlg.innerHTML = `
      <div class="hfs-modal-grid">
        <div class="hfs-modal-stage">${visual}</div>
        <aside class="hfs-modal-side">
          <div class="hfs-fde-hd">
            <span>模块与实拍检视</span>
            <button type="button" class="hfs-ghost-btn" data-close-insp>关闭 ✕</button>
          </div>
          <span class="hfs-studio-kicker">${esc(work.catLabel)} · ${esc(asset.pkgCode || 'ASSET')}</span>
          <h3 class="hfs-studio-ttl">${esc(asset.title)}</h3>
          <p class="hfs-studio-desc">${esc(asset.note)}</p>
          <div class="hfs-stack-item">
            <strong>所属作品</strong>
            <span>${esc(work.title)}</span>
          </div>
        </aside>
      </div>`;

    dlg.querySelector('[data-close-insp]').addEventListener('click', () => dlg.close());
    if (!dlg.open) dlg.showModal();
  }

  function render(container, work, hooks) {
    let activeFolder = 'all';
    let stackExpanded = false;
    const allWorks = hooks.getAllWorks();
    const topModel = work.stack[0] || { model: '原生工程构建', pct: 100, cls: 'is-lime' };

    function countInFolder(key) {
      return key === 'all'
        ? work.assets.length
        : work.assets.filter((a) => a.folder === key).length;
    }

    function paint() {
      const visibleAssets = activeFolder === 'all'
        ? work.assets
        : work.assets.filter((a) => a.folder === activeFolder);

      container.innerHTML = `
        <div class="hfs-page">
          <header class="hfs-topbar">
            <div class="hfs-topbar-inner">
              <div class="hfs-crumb">
                <button type="button" class="hfs-back-btn" data-back-stage>← 返回展厅</button>
                <span class="hfs-crumb-sep">/</span>
                <button type="button" class="hfs-ghost-btn" data-go-profile>@ivanliu</button>
                <span class="hfs-crumb-sep">/</span>
                <span class="hfs-crumb-cur">${esc(work.catLabel)}</span>
                <span class="hfs-crumb-sep">/</span>
                <span class="hfs-crumb-strong">${esc(work.title)}</span>
              </div>
              <div class="hfs-top-acts">
                <button type="button" class="hf-edit-toggle${hooks.isEditMode() ? ' is-on' : ''}" data-toggle-edit>
                  ${hooks.isEditMode() ? '✓ 本人编辑已开' : '✎ 本人编辑'}
                </button>
                <a class="hfs-lime-btn" href="${esc(work.externalUrl)}" target="_blank" rel="noopener noreferrer">
                  独立窗口打开 ↗
                </a>
              </div>
            </div>
          </header>

          <div class="hfs-shell">
            <main class="hfs-main">
              <!-- 1. 实机交互 / 原片 / 全文舞台 -->
              <section class="hfs-stage-frame" aria-label="作品实机交互窗口">
                <div class="hfs-stage-toolbar">
                  <span class="hfs-web-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                  <span class="hfs-web-addr">${esc(work.addrLabel)}</span>
                  <span class="hfs-live-pill"><span class="hfs-live-dot"></span>${esc(work.liveBadge)}</span>
                </div>
                <div class="hfs-stage-viewport">
                  ${buildStageViewport(work)}
                </div>
              </section>

              <!-- 2. 标题与创作者条 -->
              <section class="hfs-head-block">
                <h1 class="hfs-h1">${esc(work.title)}</h1>
                <div class="hfs-author-row">
                  <button type="button" class="hfs-author-btn" data-go-profile>
                    <span class="hf-creator-ava">IL</span>
                    <span>一万刘 · @ivanliu</span>
                    <span class="hfs-talent-silver">${esc(work.catLabel)}</span>
                  </button>
                  <button type="button" class="hfs-ghost-btn" data-edit-work>
                    ✎ 编辑标题与说明
                  </button>
                </div>
              </section>

              <!-- 3. 四格事实指标 + 彩色工程构成条 -->
              <section class="hfs-metrics-wrap" aria-label="客观规格与工程构成">
                <div class="hfs-metrics-row">
                  <div class="hfs-metrics-cells">
                    ${work.metrics.map(([lbl, val, isAcc]) => `
                      <div class="hfs-mcell">
                        <span class="hfs-mcell-lbl">${esc(lbl)}</span>
                        <span class="hfs-mcell-val${isAcc ? ' is-accent' : ''}">${esc(val)}</span>
                      </div>`).join('')}
                  </div>

                  <div class="hfs-stack-box">
                    ${buildStackSvg(work.stack)}
                    <div class="hfs-stack-bottom">
                      <span>
                        <i class="hfs-stack-dot ${esc(topModel.cls || '')}"></i>
                        ${esc(topModel.model)} (${topModel.pct}%)
                      </span>
                      <button type="button" class="hfs-ghost-btn" data-toggle-stack>
                        ${stackExpanded ? '收起构成 ▲' : `+${Math.max(0, work.stack.length - 1)} 展开构成 ▼`}
                      </button>
                    </div>
                  </div>
                </div>

                <div class="hfs-stack-drawer"${stackExpanded ? '' : ' hidden'}>
                  ${work.stack.map((s) => `
                    <div class="hfs-stack-item">
                      <strong><i class="hfs-stack-dot ${esc(s.cls || '')}"></i>${esc(s.model)} · ${s.pct}%</strong>
                      <span>${esc(s.detail)}</span>
                    </div>`).join('')}
                </div>
              </section>

              <!-- 4. 214px 文件夹树 + 4px 间距实拍/模块接触表 -->
              <section class="hfs-assets-sec" aria-label="项目模块与实拍接触表">
                <div class="hfs-explorer">
                  <nav aria-label="模块目录">
                    <div class="hfs-col-head">
                      <span>模块目录</span>
                      <span>${work.folders.length}</span>
                    </div>
                    <div class="hfs-folder-list">
                      ${work.folders.map((f) => `
                        <button type="button" class="hfs-folder-row${f.key === activeFolder ? ' is-on' : ''}" data-folder-key="${esc(f.key)}">
                          <svg class="hfs-folder-svg" viewBox="0 0 20 16" aria-hidden="true"><path d="${FOLDER_PATH}"></path></svg>
                          <span class="hfs-folder-name">${esc(f.name)}</span>
                          <span class="hfs-folder-cnt">${countInFolder(f.key)}</span>
                        </button>`).join('')}
                    </div>
                  </nav>

                  <div>
                    <div class="hfs-col-head">
                      <span>实拍与工程模块（点击任意卡片放大核查）</span>
                      <span>${visibleAssets.length} 项</span>
                    </div>
                    <div class="hfs-masonry-grid">
                      ${visibleAssets.map((a) => `
                        <button type="button" class="hfs-asset-tile" data-asset-id="${esc(a.id)}" aria-label="${esc(a.title)}">
                          ${a.img ? `<img class="hfs-tile-img" src="${esc(a.img)}" alt="${esc(a.title)}" loading="lazy">` : ''}
                          ${a.pkgCode ? `
                            <span class="hfs-pkg-label">
                              <span class="hfs-pkg-ico">[ ${esc(a.pkgCode)} ]</span>
                              <span class="hfs-pkg-name">${esc(a.title)}</span>
                            </span>` : ''}
                        </button>`).join('')}
                    </div>
                  </div>
                </div>
              </section>

              <!-- 5. 88px 缩进项目来由、做法与边界 -->
              <section class="hfs-brief-sec" aria-label="作品来由与证据边界">
                <div class="hfs-brief-top">
                  <span class="hfs-col-head">作品记录 · 零代写口号</span>
                  <button type="button" class="hfs-ghost-btn" data-edit-work>✎ 本人修改这段说明</button>
                </div>
                <div class="hfs-brief-indent">
                  <div class="hfs-brief-block">
                    <h3>为什么做这个</h3>
                    <p>${esc(work.brief.origin)}</p>
                  </div>
                  <div class="hfs-brief-block">
                    <h3>实际怎么做的</h3>
                    <p>${esc(work.brief.process)}</p>
                  </div>
                  <div class="hfs-brief-block">
                    <h3>诚实边界（做到哪、没做哪）</h3>
                    <p>${esc(work.brief.boundary)}</p>
                  </div>
                </div>
              </section>
            </main>

            <!-- 右侧 332px 顶对齐创作者卡片 + 12 件作品直切流 -->
            <aside class="hfs-sidebar" aria-label="创作者与全部作品切换">
              <div class="hfs-studio-card">
                <span class="hfs-studio-kicker">CREATOR · @IVANLIU</span>
                <h2 class="hfs-studio-ttl">一万刘 · IVAN LIU</h2>
                <p class="hfs-studio-desc">5 个网站产品 · 2 个开源 Skills/MCP 工具 · 3 篇公众号拆解全文 · 2 支程序化短片。站内个人介绍留给本人原话填写。</p>
                <button type="button" class="hfs-lime-btn is-full" data-go-profile>
                  查看 @ivanliu 档案与来路 →
                </button>
              </div>

              <div class="hfs-sample-stream">
                <div class="hfs-stream-hd">同站全部作品切换 (${allWorks.length})</div>
                ${allWorks.map((item) => `
                  <button type="button" class="hfs-sample-row${item.id === work.id ? ' is-on' : ''}" data-switch-work="${esc(item.id)}">
                    <img class="hfs-sample-thumb" src="${esc(item.thumb)}" alt="${esc(item.title)}" loading="lazy">
                    <span>
                      <span class="hfs-sample-name">${esc(item.title)}</span>
                      <span class="hfs-sample-meta">${esc(item.catLabel)} · ${esc(item.liveBadge)}</span>
                    </span>
                  </button>`).join('')}
              </div>
            </aside>
          </div>
        </div>`;

      container.querySelector('[data-back-stage]').addEventListener('click', () => hooks.openStage());
      container.querySelectorAll('[data-go-profile]').forEach((b) => {
        b.addEventListener('click', () => hooks.openProfile('works'));
      });
      container.querySelector('[data-toggle-edit]').addEventListener('click', () => {
        hooks.toggleEditMode();
        paint();
      });
      container.querySelectorAll('[data-edit-work]').forEach((b) => {
        b.addEventListener('click', () => hooks.openWorkEditor(work.id));
      });
      container.querySelector('[data-toggle-stack]').addEventListener('click', () => {
        stackExpanded = !stackExpanded;
        paint();
      });
      container.querySelectorAll('[data-folder-key]').forEach((b) => {
        b.addEventListener('click', () => {
          activeFolder = b.getAttribute('data-folder-key');
          paint();
        });
      });
      container.querySelectorAll('[data-asset-id]').forEach((tile) => {
        tile.addEventListener('click', () => {
          const id = tile.getAttribute('data-asset-id');
          const found = work.assets.find((x) => x.id === id);
          if (found) openAssetModal(found, work);
        });
      });
      container.querySelectorAll('[data-switch-work]').forEach((row) => {
        row.addEventListener('click', () => {
          const nextId = row.getAttribute('data-switch-work');
          if (nextId !== work.id) hooks.openSession(nextId);
        });
      });
    }

    paint();
  }

  window.IvanHfSession = { render };
})();

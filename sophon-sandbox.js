/**
 * [INPUT]: 挂载于 /codex/ 页面 DOM（.press-book、.press-plate 与右侧 .monolith-item），支持 URL 参数 ?vol=1..5 深度定位
 * [OUTPUT]: 驱动左侧五卷古今对审书架与右侧常驻五阶价值观碑双向联动、键盘 ←/→ 导航及来自 /trial/ 的卷宗展开
 * [POS]: public/ 下的 /codex/ 轻量交互脚本，零第三方依赖
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */

(() => {
  const books = Array.from(document.querySelectorAll('.press-book'));
  const plates = Array.from(document.querySelectorAll('.press-plate'));
  const codexItems = Array.from(document.querySelectorAll('.monolith-item'));
  const counter = document.getElementById('shelf-counter');
  const badge = document.getElementById('monolith-badge');
  if (!books.length) return;

  let currentVol = 0;

  function selectVolume(index) {
    currentVol = (index + books.length) % books.length;
    const volStr = String(currentVol + 1).padStart(2, '0');
    const targetId = books[currentVol].dataset.vol;

    books.forEach((b, i) => b.setAttribute('aria-pressed', String(i === currentVol)));
    plates.forEach((p) => { p.hidden = p.id !== targetId; });

    codexItems.forEach((item, i) => {
      const active = i === currentVol;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
      const stateEl = item.querySelector('.monolith-state');
      if (stateEl) stateEl.textContent = active ? '● READING' : '✓ SEALED';
    });

    if (counter) {
      counter.textContent = volStr + ' of 05 · 点击左侧书脊或右侧价值观条目双向联动（支持 ← / → 键）';
    }
    if (badge) {
      badge.textContent = 'VOL. ' + volStr + ' ACTIVE';
    }
  }

  books.forEach((b, i) => b.addEventListener('click', () => selectVolume(i)));
  codexItems.forEach((c, i) => c.addEventListener('click', () => selectVolume(i)));

  window.addEventListener('keydown', (ev) => {
    if (ev.target && /INPUT|TEXTAREA/.test(ev.target.tagName)) return;
    if (ev.key === 'ArrowRight') selectVolume(currentVol + 1);
    if (ev.key === 'ArrowLeft') selectVolume(currentVol - 1);
  });

  const params = new URLSearchParams(window.location.search);
  const volParam = Number(params.get('vol'));
  if (volParam >= 1 && volParam <= books.length) {
    selectVolume(volParam - 1);
  }
})();

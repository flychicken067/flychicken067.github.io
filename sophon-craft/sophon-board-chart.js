/**
 * [INPUT]: 依赖浏览器 2D Canvas API 与 document.documentElement 上的 CSS 自定义属性
 * [OUTPUT]: 导出 window.drawCleanPareto(canvas, rows) 绘制 API 价格 × 实测评分帕累托前沿图（含标签防重叠避让）
 * [POS]: poteto-slide-craft/sophon-board-chart.js（模型榜独立图表渲染模块，确保全目录单文件严格 ≤800 行）
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */
(function () {
  'use strict';

  window.drawCleanPareto = function drawCleanPareto(cv, rows) {
    const cs = getComputedStyle(document.documentElement);
    const colSurface = cs.getPropertyValue('--surface').trim() || '#ffffff';
    const colLine = cs.getPropertyValue('--line-soft').trim() || '#e9ede9';
    const colAxis = cs.getPropertyValue('--line-strong').trim() || '#d1d9d5';
    const colInk = cs.getPropertyValue('--ink').trim() || '#202a30';
    const colMuted = cs.getPropertyValue('--ink-4').trim() || '#657176';
    const colAccent = cs.getPropertyValue('--accent').trim() || '#176b75';

    const ctx = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    ctx.fillStyle = colSurface;
    ctx.fillRect(0, 0, W, H);

    const padL = 60, padR = 32, padT = 26, padB = 44;
    const pw = W - padL - padR, ph = H - padT - padB;
    const costOf = (m) => m.inRmb * 0.7 + m.outRmb * 0.3;
    const xOf = (c) => padL + ((Math.log10(Math.max(0.8, c)) - Math.log10(0.8)) / (Math.log10(160) - Math.log10(0.8))) * pw;
    const yOf = (s) => padT + ((81 - s) / (81 - 58)) * ph;

    ctx.font = '500 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'right';
    [60, 65, 70, 75, 80].forEach((sc) => {
      const y = yOf(sc);
      ctx.strokeStyle = colLine; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      ctx.fillStyle = colMuted;
      ctx.fillText(String(sc), padL - 10, y + 4);
    });

    ctx.strokeStyle = colAxis; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(padL, H - padB); ctx.lineTo(W - padR, H - padB); ctx.stroke();

    ctx.textAlign = 'center';
    [1, 2, 5, 10, 25, 60, 130].forEach((v) => {
      ctx.fillStyle = colMuted;
      ctx.fillText('¥' + v, xOf(v), H - 22);
    });
    ctx.font = '400 11.5px system-ui, -apple-system, sans-serif';
    ctx.fillText('综合成本（人民币 / 百万 Token，7:3 输入输出折算）', padL + pw / 2, H - 5);

    const sorted = [...rows].sort((a, b) => costOf(a) - costOf(b));
    const frontier = [];
    let maxS = -1;
    sorted.forEach((m) => { if (m.score > maxS) { maxS = m.score; frontier.push(m); } });

    if (frontier.length > 1) {
      ctx.strokeStyle = colAccent; ctx.lineWidth = 2;
      ctx.beginPath();
      frontier.forEach((m, i) => {
        const px = xOf(costOf(m)), py = yOf(m.score);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();
    }

    const boxes = [];
    const ordered = [...rows].sort((a, b) => Number(frontier.includes(b)) - Number(frontier.includes(a)) || b.score - a.score);
    ordered.forEach((m) => {
      const px = xOf(costOf(m)), py = yOf(m.score);
      const onF = frontier.includes(m);
      ctx.beginPath();
      ctx.arc(px, py, onF ? 5 : 4, 0, Math.PI * 2);
      ctx.fillStyle = onF ? colAccent : colMuted;
      ctx.fill();

      ctx.font = (onF ? '600 ' : '400 ') + '11.5px system-ui, -apple-system, sans-serif';
      const rightSide = px > W - 185;
      const tw = ctx.measureText(m.name).width + 6, th = 14;
      const cands = onF ? [-10, 4, -22, 16] : [13, -10, 25, -22, 36];
      let dy = cands[0];
      for (const c of cands) {
        const lx = rightSide ? px - 9 - tw : px + 9, ly = py + c - 11;
        if (!boxes.some((b) => lx < b.x + b.w && lx + tw > b.x && ly < b.y + b.h && ly + th > b.y)) {
          dy = c; break;
        }
      }
      boxes.push({ x: rightSide ? px - 9 - tw : px + 9, y: py + dy - 11, w: tw, h: th });
      ctx.fillStyle = onF ? colInk : colMuted;
      ctx.textAlign = rightSide ? 'right' : 'left';
      ctx.fillText(m.name, px + (rightSide ? -9 : 9), py + dy);
    });
  };
})();

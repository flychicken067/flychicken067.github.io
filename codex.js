/**
 * [INPUT]: depends on local /vendor/three.module.js and transparent museum engravings in /codex-art/vol[1-5].png
 * [OUTPUT]: full-viewport 100vw×100vh Three.js 3D antique library desk with rounded-spine leatherbound 3D volumes (raised ribs, recessed gold-edged page blocks, cover art), curved open-book vertex-bent page turning, real per-row alpha scanline contour text reflow, and Web Audio paper Foley
 * [POS]: Core Three.js 3D Living Codex interactive engine for /codex/
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */

import * as THREE from 'three';

const VOLUMES = [
  {
    id: 'vol1',
    roman: 'I',
    year: '1687',
    spineShort: '星球作息',
    title: '恒纪元的错觉与不眠算力',
    classic: '《自然哲学的数学原理》· 牛顿',
    clothHex: '#253242',
    accentHex: '#d4af63',
    artUrl: '/codex-art/vol1.png',
    quote: '“I can calculate the motions of heavenly bodies, but not the madness of people.”',
    leftBody: '【智子观测 · 反常识铁证】一七二零年南海泡沫里，发明微积分的牛顿其实早就看穿了泡沫。当年四月他提前清仓离场，大赚一笔安全落袋。按三体人的绝对理性，故事到此结束。可眼睁睁看不如自己聪明的朋友继续暴富，他在山顶重仓杀回，一把亏掉两万英镑（约合今日三百万英镑）。地球奢侈的二十四小时恒纪元，惯出了人类线性外推与嫉妒暴富的温室错觉。',
    rightTitle: '人类学习手册 · 卷一',
    rightBody: '【第一条 · 认清恒纪元温室与不眠算力】当不睡觉、不情绪波动的 AI 智慧降临，人类不再与机器比拼连续执行时长，而要守住周期转折点上的方向判断。看懂泡沫提前获利后，绝不因眼红邻居暴富而二次杀回山顶；把重复执行交给不眠算力，把清醒时间留给定义问题与识别非线性拐点。',
    sources: '牛顿《原理》(1687 公版) · 1720 南海泡沫史料 · Quarterly Review (1850)',
    links: [{ label: '1993 对照记 →', href: '/signals/' }, { label: '曾鸣原文地图 →', href: '/' }],
  },
  {
    id: 'vol2',
    roman: 'II',
    year: '1841',
    spineShort: '泡沫遗忘',
    title: '上半场铺路人 vs 下半场收割者',
    classic: '《大众幻想与群众性癫狂》· 麦凯',
    clothHex: '#632528',
    accentHex: '#dfbb6f',
    artUrl: '/codex-art/vol2.png',
    quote: '“Men think in herds; they go mad in herds, while they only recover their senses slowly, and one by one.”',
    leftBody: '【智子观测 · 反常识铁证】三体人能遗传记忆，而人类不能。一八四零年代全英砸进百分之七 GDP 修出七千三百英里铁轨，收入仅预期四分之一、一代投资人破产，却留下英国近九成核心铁路网。两千年思科靠供应商融资冲上五千亿美元全球第一后暴跌百分之八十八——它从未破产、利润连涨二十五年，山顶接盘者却依然套牢整整二十五年。',
    rightTitle: '人类学习手册 · 卷二',
    rightBody: '【第二条 · 标普五百百年周期铁律】伟大的技术和好价格从来是两回事。每一次科技大浪潮都分上下半场：上半场是举债铺硬件的基建泡沫期（一八四零铁路、两千年思科、二零二六年发高息债抢建算力的云厂），估值极易透支；下半场等算力与带宽变成白菜价后，真正长出十倍标普赢家的，是用廉价基建做出刚需应用的收割者。',
    sources: 'Charles Mackay (1841, Gutenberg #24518) · Andrew Odlyzko / IEEE ComSoc · Cisco Form 10-K (2000)',
    links: [{ label: '决策轨迹详述 →', href: '/signals/#context-graph' }, { label: 'SherlockCite 原型 →', href: '/east/sherlockcite/' }],
  },
  {
    id: 'vol3',
    roman: 'III',
    year: '1024',
    spineShort: '黑箱问责',
    title: '从北宋交子、1994 HTTPS 到 AI 问责层',
    classic: '《宋史·食货志》· 《伦巴第街》',
    clothHex: '#1f494c',
    accentHex: '#d9b56a',
    artUrl: '/codex-art/vol3.png',
    quote: '“初，蜀民以铁钱重，私为券，谓之交子。后豪民不能偿，天圣元年乃置益州交子务，官为印造。”',
    leftBody: '【智子观测 · 反常识铁证】世界第一张纸币北宋交子，最初根本不是皇帝发明的，而是四川十六家富商私下印的铁钱收据。直到富商挪用储备违约引发挤兑诉讼，北宋朝廷才在一零二四年一月被迫接管官办。一千年后历史重演：互联网一九九三年已然成型，却要等到一九九四年网景推出加密协议，人类才敢在网页里填下信用卡号。',
    rightTitle: '人类学习手册 · 卷三',
    rightBody: '【第三条 · AI 可以生成，不能接凌晨三点的电话】思维黑箱里的生物，信任从来靠谁来最后兜底，而不靠技术本身多强。任何高自动化系统上线前，必须先建好人类的 HTTPS 问责层：锁定可信资料版本哈希、隔离沙箱写盘权限、在关键节点强制挂起人工审批。谁签字、谁验收、谁担责，组织才敢真正放权。',
    sources: '《宋史·食货志》(四库全书公版) · 《续资治通鉴长编》卷 101 · Tim O’Reilly (2026-11-11)',
    links: [{ label: 'HTTPS 问责层实证 →', href: '/signals/#accountability' }, { label: 'Agent 验证链 →', href: '/east/agent/' }],
  },
  {
    id: 'vol4',
    roman: 'IV',
    year: '1832',
    spineShort: '脑力分工',
    title: '巴黎理发师算微积分与 RLI 41.3%',
    classic: '《论机器与制造业的经济》· 巴贝奇',
    clothHex: '#2c3d59',
    accentHex: '#d9b56a',
    artUrl: '/codex-art/vol4.png',
    quote: '“The division of labour can be applied with equal success to mental as to mechanical operations.”',
    leftBody: '【智子观测 · 反常识铁证】一七九四年法国政府要算天文级对数表，数学家普罗尼没有雇几十个顶级数学家，而是把微积分拆成最傻瓜的加减法，雇了六十到八十名刚失业的巴黎理发师，算出了全欧洲最精密的数学表。两百年后硅基理发师降临：二零二六年十一月 RLI 实测，Claude Fable 5.2 独立交付率一年从百分之二点五飙至百分之四十一点三——但用 AI 自动验收 AI 却彻底失败。',
    rightTitle: '人类学习手册 · 卷四',
    rightBody: '【第四条 · 执行归零，验收暴涨】所有能被拆成流水线的白领动作，门槛正在趋近于零。剩余百分之五十八点七的失败集中在跨视图逻辑自相矛盾与表面工整的次品，AI 评审极易被骗过。人类必须从流水线上的理发师升级为普罗尼：写清分阶段任务边界，并亲自在真机里打开核对每一处边界。',
    sources: 'Charles Babbage (1832, Ch. XX §241–246, Gutenberg #4238) · Scale Labs × CAIS RLI (Nov 2026)',
    links: [{ label: 'RLI 41.3% 完整实证 →', href: '/signals/#rli' }, { label: 'HackerTube 实战 →', href: '/hackertube/' }],
  },
  {
    id: 'vol5',
    roman: 'V',
    year: '1688',
    spineShort: '资本暗涌',
    title: '从 1688 股市首书到 2026 算力电网',
    classic: '《困惑之困惑》· 《股票大作手回忆录》',
    clothHex: '#523b22',
    accentHex: '#e2bd70',
    artUrl: '/codex-art/vol5.png',
    quote: '“There is nothing new in Wall Street. Because speculation is as old as the hills.”',
    leftBody: '【智子观测 · 终极归档】三百三十八年前阿姆斯特丹证交所的假船失事谣言砸盘，两千年五千亿美元光缆泡沫破灭时百分之九十五从未穿过一束光的死光纤，到二零二六年十一月甲骨文股价回撤近七成仍以百分之八点六五高息发债叠加供应商融资建德州吉瓦级算力中心——硬件从铁轨、光纤换成芯片，人性与财报里的词汇连拼写都没变。',
    rightTitle: '人类学习手册 · 卷五',
    rightBody: '【第五条 · 永远不要嘲笑人类的泡沫】泡沫毁掉的是山顶追高的投资人，但留下的铁轨、暗光纤与算力电网，正在加速整个人类文明的技术爆炸。面对 AI 浪潮，用一手财报与历史周期校准情绪，把每一次决策轨迹沉淀成不可复制的外部记忆，守住人的判断、温度与长期复利。',
    sources: 'Joseph de la Vega (1688) · Edwin Lefèvre (1923) · Oracle Statement (Nov 20, 2026) · 24/7 Wall St.',
    links: [{ label: '进入 Ivan 工作台 →', href: '/east/' }, { label: '回看 1993 对照记 →', href: '/signals/' }],
  },
];

// =========================================================================
// 1. PROCEDURAL WEB AUDIO FOLEY
// =========================================================================
let audioCtx = null;
let soundEnabled = true;

function playFoley(kind) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const dur = kind === 'turn' ? 0.34 : kind === 'open' ? 0.42 : 0.14;
    const buf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * dur), audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      const env = kind === 'turn' ? Math.sin(Math.PI * t) ** 1.4 : Math.exp(-t * 6.5);
      data[i] = (Math.random() * 2 - 1) * env * (kind === 'turn' ? 0.22 : 0.12);
    }
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(kind === 'turn' ? 1450 : kind === 'open' ? 420 : 950, now);
    filter.Q.setValueAtTime(1.6, now);
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.42, now);
    src.connect(filter).connect(gain).connect(audioCtx.destination);
    src.start(now);
  } catch { /* optional */ }
}

// =========================================================================
// 2. REAL PER-ROW ALPHA CONTOUR EXTRACTOR
// =========================================================================
const ART_CACHE = new Map();

function loadArtAndContours(vol) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const sw = 160, sh = 160;
      const off = document.createElement('canvas');
      off.width = sw; off.height = sh;
      const octx = off.getContext('2d');
      octx.drawImage(img, 0, 0, sw, sh);
      const pixels = octx.getImageData(0, 0, sw, sh).data;
      const rows = new Array(sh).fill(null);
      for (let y = 0; y < sh; y++) {
        let minX = sw, maxX = -1;
        for (let x = 0; x < sw; x++) {
          if (pixels[(y * sw + x) * 4 + 3] > 36) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
          }
        }
        if (maxX >= minX) rows[y] = { minU: minX / sw, maxU: (maxX + 1) / sw };
      }
      ART_CACHE.set(vol.id, { img, rows, sh });
      resolve();
    };
    img.onerror = () => resolve();
    img.src = vol.artUrl;
  });
}

// =========================================================================
// 3. THREE.JS WARM-LIT ANTIQUE LIBRARY DESK & BACKDROP (ZERO DEAD BLACK!)
// =========================================================================
const canvasEl = document.getElementById('codex-gl');
const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x140e0a);
scene.fog = new THREE.FogExp2(0x140e0a, 0.036);

const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 80);
camera.position.set(0, 2.5, 6.8);

// Warm Museum Three-Point Library Lighting (sculpts leather, brass ribs, and walnut wood!)
scene.add(new THREE.HemisphereLight(0xffecd1, 0x2b1c12, 1.05));

const keySpot = new THREE.SpotLight(0xffe2b5, 65, 28, Math.PI / 3.4, 0.65, 1.3);
keySpot.position.set(1.2, 7.6, 6.2);
keySpot.castShadow = true;
keySpot.shadow.mapSize.set(2048, 2048);
keySpot.shadow.bias = -0.0004;
scene.add(keySpot);

const candle = new THREE.PointLight(0xffae4a, 18, 16, 1.5);
candle.position.set(-4.0, 2.6, 3.8);
scene.add(candle);

const warmFill = new THREE.PointLight(0xd9a86c, 12, 18, 1.6);
warmFill.position.set(4.5, 2.8, 4.2);
scene.add(warmFill);

// Procedural Rich Walnut Wood Desk + Warm Wainscot Library Backdrop
function makeWoodTex(baseR, baseG, baseB) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = `rgb(${baseR},${baseG},${baseB})`; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.05) * 9 + Math.cos(y * 0.17) * 4;
    g.fillStyle = `rgba(${baseR + 18 + wave}, ${baseG + 11 + wave * 0.7}, ${baseB + 5 + wave * 0.4}, 0.65)`;
    g.fillRect(0, y, 512, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const deskMat = new THREE.MeshStandardMaterial({ map: makeWoodTex(44, 28, 18), roughness: 0.44, metalness: 0.08 });
const desk = new THREE.Mesh(new THREE.PlaneGeometry(34, 24), deskMat);
desk.rotation.x = -Math.PI / 2;
desk.receiveShadow = true;
scene.add(desk);

// Library walnut back wall & brass shelf rail behind the 5 volumes
const backWall = new THREE.Mesh(
  new THREE.PlaneGeometry(34, 16),
  new THREE.MeshStandardMaterial({ map: makeWoodTex(30, 19, 13), roughness: 0.78 })
);
backWall.position.set(0, 7.5, -3.2);
scene.add(backWall);

const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4ae62, roughness: 0.28, metalness: 0.88 });
const shelfLedge = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.18, 2.8), deskMat);
shelfLedge.position.set(0, 0.09, -0.4);
shelfLedge.receiveShadow = true;
scene.add(shelfLedge);

const brassRail = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 9.6, 16), brassMat);
brassRail.rotation.z = Math.PI / 2;
brassRail.position.set(0, 0.22, 0.92);
scene.add(brassRail);

// Floating golden dust motes
const dustCount = 140;
const dustPos = new Float32Array(dustCount * 3);
for (let i = 0; i < dustCount; i++) {
  dustPos[i * 3] = (Math.random() - 0.5) * 12;
  dustPos[i * 3 + 1] = 0.5 + Math.random() * 4.5;
  dustPos[i * 3 + 2] = (Math.random() - 0.5) * 8;
}
const dustGeo = new THREE.BufferGeometry();
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xf0cf88, size: 0.032, transparent: true, opacity: 0.48 }));
scene.add(dust);

// =========================================================================
// 4. FIVE REAL 5-PART 3D ANTIQUE LEATHERBOUND VOLUMES (ROUND SPINES + RIBS + DECKLE PAGES!)
// =========================================================================
const shelfGroup = new THREE.Group();
scene.add(shelfGroup);
const bookHitTargets = [];

function makePageBlockTex() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#e2d4b7'; g.fillRect(0, 0, 256, 512);
  for (let x = 0; x < 256; x += 3) {
    g.fillStyle = x % 6 === 0 ? 'rgba(130,104,68,0.28)' : 'rgba(255,248,232,0.35)';
    g.fillRect(x, 0, 1.5, 512);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSpineTex(vol) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 1024;
  const g = c.getContext('2d');
  g.fillStyle = vol.clothHex; g.fillRect(0, 0, 256, 1024);
  // Subtle leather grain
  for (let i = 0; i < 1600; i++) {
    g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.028)' : 'rgba(0,0,0,0.06)';
    g.fillRect(Math.random() * 256, Math.random() * 1024, 3, 2);
  }
  // Ornate gold double-rule border with generous safe margins (ZERO overflow!)
  g.strokeStyle = vol.accentHex; g.lineWidth = 4;
  g.strokeRect(24, 34, 208, 956);
  g.strokeStyle = 'rgba(217,181,106,0.45)'; g.lineWidth = 1.5;
  g.strokeRect(34, 44, 188, 936);

  // Top Roman volume badge
  g.fillStyle = vol.accentHex;
  g.font = '700 44px "Didot", Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(vol.roman, 128, 126);

  // Horizontal decorative dividers
  g.fillRect(46, 196, 164, 3);
  g.fillRect(46, 816, 164, 3);

  // Clean 4-character vertical Chinese title centered safely between y=290..720!
  g.fillStyle = '#f5ebd6';
  g.font = '600 58px "Songti SC", Georgia, serif';
  const chars = Array.from(vol.spineShort);
  chars.forEach((ch, idx) => {
    g.fillText(ch, 128, 316 + idx * 126);
  });

  // Clean horizontal year inside bottom compartment (ZERO collision with borders!)
  g.fillStyle = vol.accentHex;
  g.font = '600 32px Menlo, monospace';
  g.fillText(vol.year, 128, 902);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFrontCoverTex(vol, artImg) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 768;
  const g = c.getContext('2d');
  g.fillStyle = vol.clothHex; g.fillRect(0, 0, 512, 768);
  for (let i = 0; i < 2000; i++) {
    g.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.06)';
    g.fillRect(Math.random() * 512, Math.random() * 768, 3, 2);
  }
  g.strokeStyle = vol.accentHex; g.lineWidth = 4;
  g.strokeRect(28, 28, 456, 712);
  g.strokeStyle = 'rgba(217,181,106,0.45)'; g.lineWidth = 1.5;
  g.strokeRect(42, 42, 428, 684);

  g.fillStyle = vol.accentHex; g.textAlign = 'center';
  g.font = '600 20px Menlo, monospace';
  g.fillText(`SOPHON CODEX · VOL. ${vol.roman}`, 256, 102);

  g.fillStyle = '#f5ebd6';
  g.font = '600 46px "Songti SC", serif';
  g.fillText(vol.spineShort, 256, 174);

  // Parchment inset medallion displaying the volume's real copperplate/sumi-e artwork!
  g.fillStyle = '#f0e4cc';
  g.beginPath(); g.arc(256, 420, 146, 0, Math.PI * 2); g.fill();
  g.strokeStyle = vol.accentHex; g.lineWidth = 4; g.stroke();
  if (artImg) {
    g.save();
    g.beginPath(); g.arc(256, 420, 138, 0, Math.PI * 2); g.clip();
    g.drawImage(artImg, 126, 290, 260, 260);
    g.restore();
  }

  g.fillStyle = vol.accentHex;
  g.font = '500 22px "Songti SC", serif';
  g.fillText(vol.classic.slice(0, 16), 256, 634);
  g.font = '600 20px Menlo, monospace';
  g.fillText(vol.year, 256, 682);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const pageBlockMat = new THREE.MeshStandardMaterial({ map: makePageBlockTex(), roughness: 0.85, metalness: 0.04 });

function build3DShelf() {
  VOLUMES.forEach((vol, i) => {
    const bGroup = new THREE.Group();
    const artData = ART_CACHE.get(vol.id);
    const clothMat = new THREE.MeshStandardMaterial({ color: vol.clothHex, roughness: 0.62, metalness: 0.12 });
    const spineMat = new THREE.MeshStandardMaterial({ map: makeSpineTex(vol), roughness: 0.50, metalness: 0.22 });
    const frontMat = new THREE.MeshStandardMaterial({ map: makeFrontCoverTex(vol, artData?.img), roughness: 0.54, metalness: 0.18 });

    const H = 2.65, D = 1.88, thick = 0.44;

    // 1. Recessed gilded deckle-edge paper block (inset from covers for realistic overhang!)
    const pages = new THREE.Mesh(new THREE.BoxGeometry(thick - 0.09, H - 0.12, D - 0.10), pageBlockMat);
    pages.position.set(0, H / 2 + 0.18, -0.02);
    pages.castShadow = true;
    bGroup.add(pages);

    // 2. Front & Back rigid hardcover boards (with realistic overhang!)
    const frontBoard = new THREE.Mesh(new THREE.BoxGeometry(0.055, H, D), [frontMat, clothMat, clothMat, clothMat, clothMat, clothMat]);
    frontBoard.position.set(thick / 2 - 0.02, H / 2 + 0.18, 0);
    frontBoard.castShadow = true;
    bGroup.add(frontBoard);

    const backBoard = new THREE.Mesh(new THREE.BoxGeometry(0.055, H, D), clothMat);
    backBoard.position.set(-thick / 2 + 0.02, H / 2 + 0.18, 0);
    backBoard.castShadow = true;
    bGroup.add(backBoard);

    // 3. True Rounded Half-Cylinder Leather Spine (NO sharp brick corners!)
    const spineGeo = new THREE.CylinderGeometry(thick / 2, thick / 2, H, 20, 1, false, -Math.PI / 2, Math.PI);
    const spineMesh = new THREE.Mesh(spineGeo, spineMat);
    spineMesh.position.set(0, H / 2 + 0.18, D / 2 - 0.02);
    spineMesh.castShadow = true;
    bGroup.add(spineMesh);

    // 4. Five 3D Raised Leather/Brass Binding Ribs across the rounded spine!
    for (const ry of [0.48, 0.72, 2.26, 2.50]) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(thick / 2 + 0.014, 0.022, 8, 18, Math.PI), brassMat);
      rib.rotation.x = Math.PI / 2;
      rib.position.set(0, ry + 0.18, D / 2 - 0.02);
      bGroup.add(rib);
    }

    // Invisible unified raycast collider for crisp hover & click
    const hitBox = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.12, H + 0.06, D + 0.26), new THREE.MeshBasicMaterial({ visible: false }));
    hitBox.position.set(0, H / 2 + 0.18, 0.06);
    hitBox.userData = { volIndex: i };
    bGroup.add(hitBox);
    bookHitTargets.push(hitBox);

    // Angled exhibition stance showing BOTH rounded gold-stamped spine AND illustrated medallion cover!
    const baseX = (i - 2) * 1.42;
    bGroup.position.set(baseX, 0, -0.35 + Math.abs(i - 2) * 0.14);
    bGroup.rotation.y = -0.38 + (i - 2) * -0.04;
    bGroup.userData = { baseX, baseZ: bGroup.position.z, baseRotY: bGroup.rotation.y, volIndex: i };
    shelfGroup.add(bGroup);
  });
}

// =========================================================================
// 5. TRUE 3D CURVED OPEN BOOK SPREAD + ANIMATED PAGE-TURN LEAF MESH
// =========================================================================
const openBookGroup = new THREE.Group();
openBookGroup.position.set(0, 0.18, 0.35);
openBookGroup.visible = false;
scene.add(openBookGroup);

const boardMesh = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.12, 4.75), new THREE.MeshStandardMaterial({ color: 0x2b1b12, roughness: 0.62, metalness: 0.14 }));
boardMesh.position.y = 0.06; boardMesh.castShadow = true; boardMesh.receiveShadow = true;
openBookGroup.add(boardMesh);

const trimMesh = new THREE.Mesh(new THREE.BoxGeometry(6.86, 0.05, 4.81), brassMat);
trimMesh.position.y = 0.04; openBookGroup.add(trimMesh);

const spreadCanvas = document.createElement('canvas');
spreadCanvas.width = 2048; spreadCanvas.height = 1408;
const sctx = spreadCanvas.getContext('2d');
const spreadTex = new THREE.CanvasTexture(spreadCanvas);
spreadTex.colorSpace = THREE.SRGBColorSpace;
spreadTex.anisotropy = 8;

function makeCurvedSpreadGeo(w = 6.45, h = 4.45) {
  const geo = new THREE.PlaneGeometry(w, h, 72, 24);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = Math.abs(pos.getX(i)) / (w * 0.5);
    pos.setY(i, Math.sin(u * Math.PI * 0.88) * 0.36 + (1 - Math.exp(-u * 6.5)) * 0.08 + 0.14);
  }
  geo.computeVertexNormals();
  return geo;
}

const spreadMesh = new THREE.Mesh(
  makeCurvedSpreadGeo(),
  new THREE.MeshStandardMaterial({ map: spreadTex, roughness: 0.84, metalness: 0.02 })
);
spreadMesh.receiveShadow = true; spreadMesh.castShadow = true;
openBookGroup.add(spreadMesh);

const leafW = 3.22, leafH = 4.42;
const leafGeo = new THREE.PlaneGeometry(leafW, leafH, 32, 16);
leafGeo.translate(leafW / 2, 0, 0);
leafGeo.rotateX(-Math.PI / 2);
const leafBasePos = leafGeo.attributes.position.array.slice();
const leafMesh = new THREE.Mesh(leafGeo, new THREE.MeshStandardMaterial({ color: 0xf1e5ce, roughness: 0.82, side: THREE.DoubleSide }));
leafMesh.position.y = 0.22; leafMesh.visible = false;
openBookGroup.add(leafMesh);

function updateTurningLeaf(p) {
  if (p >= 1 || p <= 0) { leafMesh.visible = false; return; }
  leafMesh.visible = true;
  const pos = leafGeo.attributes.position;
  const angle = p * Math.PI;
  const curlAmt = Math.sin(p * Math.PI) * 0.65;
  for (let i = 0; i < pos.count; i++) {
    const bx = leafBasePos[i * 3], bz = leafBasePos[i * 3 + 2];
    const u = bx / leafW;
    const localAngle = angle - u * curlAmt * 0.45;
    pos.setXYZ(i, Math.cos(localAngle) * bx, Math.max(0.18, Math.sin(localAngle) * bx + Math.sin(u * Math.PI) * curlAmt * 0.32 + 0.18), bz);
  }
  pos.needsUpdate = true;
  leafGeo.computeVertexNormals();
}

// =========================================================================
// 6. WORD-SAFE PER-ROW ALPHA CONTOUR TEXT REFLOW ENGINE
// =========================================================================
let mode = 'shelf';
let currentIdx = 0;
let hoveredIdx = -1;
let showContours = false;
let paused = false;
let turnProgress = 1;
let animTime = 0;

const creature = { u: 0.50, v: 0.56, targetU: 0.50, targetV: 0.56, dart: 0 };
const pointerUV = { u: 0.5, v: 0.5, onPage: false };

// Tokenize so English words NEVER split mid-word (fixes "p / eople"!)
function tokenizeProse(text) {
  return text.match(/[A-Za-z0-9.,'"“”\-]+|\s+|[^\sA-Za-z0-9]/g) || [];
}

function drawReflowAroundContour(text, x, y, maxW, lineH, font, color, artBox, artData) {
  sctx.save();
  sctx.font = font;
  sctx.fillStyle = color;
  sctx.textBaseline = 'top';
  const tokens = tokenizeProse(text);
  let cursor = 0, curY = y;
  const pad = 22;

  while (cursor < tokens.length && curY < y + 920) {
    const midY = curY + lineH * 0.5;
    let segments = [[x, x + maxW]];
    if (artData && midY >= artBox.y - pad && midY <= artBox.y + artBox.h + pad) {
      const normV = Math.max(0, Math.min(0.999, (midY - artBox.y) / artBox.h));
      const rowInfo = artData.rows[Math.floor(normV * artData.sh)];
      if (rowInfo) {
        const cutL = artBox.x + rowInfo.minU * artBox.w - pad;
        const cutR = artBox.x + rowInfo.maxU * artBox.w + pad;
        segments = [];
        if (cutL - x > 64) segments.push([x, Math.min(x + maxW, cutL)]);
        if (x + maxW - cutR > 64) segments.push([Math.max(x, cutR), x + maxW]);
      }
    }
    for (const [sx, ex] of segments) {
      let line = '';
      while (cursor < tokens.length) {
        const tok = tokens[cursor];
        if (!line && /^\s+$/.test(tok)) { cursor++; continue; }
        const next = line + tok;
        if (sctx.measureText(next).width > ex - sx && line.length > 0) break;
        line = next;
        cursor++;
      }
      if (line.trim()) sctx.fillText(line.trimEnd(), sx, curY);
    }
    curY += lineH;
  }
  sctx.restore();
}

function paintLivingSpread() {
  const W = spreadCanvas.width, H = spreadCanvas.height;
  const vol = VOLUMES[currentIdx];
  const artData = ART_CACHE.get(vol.id);

  const bgL = sctx.createLinearGradient(0, 0, W * 0.5, 0);
  bgL.addColorStop(0, '#e9dcc2'); bgL.addColorStop(0.86, '#f4ebd7'); bgL.addColorStop(1, '#baa789');
  sctx.fillStyle = bgL; sctx.fillRect(0, 0, W * 0.5, H);

  const bgR = sctx.createLinearGradient(W * 0.5, 0, W, 0);
  bgR.addColorStop(0, '#b5a284'); bgR.addColorStop(0.14, '#f4ebd7'); bgR.addColorStop(1, '#e6d7ba');
  sctx.fillStyle = bgR; sctx.fillRect(W * 0.5, 0, W * 0.5, H);

  sctx.strokeStyle = 'rgba(130, 100, 52, 0.34)'; sctx.lineWidth = 2;
  sctx.strokeRect(56, 56, W * 0.5 - 104, H - 112);
  sctx.strokeRect(W * 0.5 + 48, 56, W * 0.5 - 104, H - 112);

  const artSize = 510;
  const ax = creature.u * W - artSize / 2, ay = creature.v * H - artSize / 2;
  const artBox = { x: ax, y: ay, w: artSize, h: artSize };

  const lx = 104, colW = W * 0.5 - 208;
  sctx.fillStyle = '#b83b2a'; sctx.font = '700 24px Menlo, monospace';
  sctx.fillText(`SOPHON LOG · VOL. ${vol.roman} · ${vol.classic}`, lx, 108);

  sctx.fillStyle = '#1b1713'; sctx.font = '700 46px "Songti SC", Georgia, serif';
  sctx.fillText(vol.title, lx, 162);

  drawReflowAroundContour(vol.quote, lx, 240, colW, 38, 'italic 25px Georgia, serif', '#655644', artBox, artData);
  drawReflowAroundContour(vol.leftBody, lx, 385, colW, 56, '400 32px "Songti SC", serif', '#1c1814', artBox, artData);

  const rx = W * 0.5 + 96;
  sctx.fillStyle = '#24585c'; sctx.font = '700 24px Menlo, monospace';
  sctx.fillText('HUMAN LEARNING MANUAL · AFTER AI', rx, 108);
  sctx.fillStyle = '#1b1713'; sctx.font = '700 46px "Songti SC", Georgia, serif';
  sctx.fillText(vol.rightTitle, rx, 162);
  drawReflowAroundContour(vol.rightBody, rx, 258, colW, 58, '400 32px "Songti SC", serif', '#1c1814', artBox, artData);

  sctx.strokeStyle = 'rgba(184, 59, 42, 0.78)'; sctx.lineWidth = 3;
  sctx.strokeRect(W - 310, H - 165, 210, 62);
  sctx.fillStyle = '#b83b2a'; sctx.font = '700 26px "Songti SC", serif'; sctx.textAlign = 'center';
  sctx.fillText('一手实证已核', W - 205, H - 126); sctx.textAlign = 'left';

  if (artData && artData.img) {
    sctx.save();
    sctx.translate(ax + artSize / 2, ay + artSize / 2);
    sctx.rotate(Math.sin(animTime * 0.9) * 0.045 + creature.dart * 0.14);
    const breath = 1 + Math.sin(animTime * 1.4) * 0.025;
    sctx.scale(breath, breath);
    sctx.globalCompositeOperation = 'multiply';
    sctx.drawImage(artData.img, -artSize / 2, -artSize / 2, artSize, artSize);
    sctx.restore();

    if (showContours) {
      sctx.save();
      sctx.strokeStyle = 'rgba(184, 59, 42, 0.72)'; sctx.lineWidth = 2; sctx.beginPath();
      for (let r = 0; r < artData.sh; r += 3) {
        const row = artData.rows[r]; if (!row) continue;
        const py = artBox.y + (r / artData.sh) * artBox.h;
        sctx.moveTo(artBox.x + row.minU * artBox.w - 18, py); sctx.lineTo(artBox.x + row.minU * artBox.w - 12, py);
        sctx.moveTo(artBox.x + row.maxU * artBox.w + 12, py); sctx.lineTo(artBox.x + row.maxU * artBox.w + 18, py);
      }
      sctx.stroke(); sctx.restore();
    }
  }
  spreadTex.needsUpdate = true;
}

// =========================================================================
// 7. INTERACTION & ANIMATION LOOP
// =========================================================================
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const hudTitle = document.getElementById('hud-vol-title');
const hudCaption = document.getElementById('hud-caption');
const drawer = document.getElementById('hud-citation-drawer');
const drawerTitle = document.getElementById('drawer-title');
const drawerBody = document.getElementById('drawer-body');
const drawerLinks = document.getElementById('drawer-links');

function updateDrawer() {
  const vol = VOLUMES[currentIdx];
  drawerTitle.textContent = `VOL. ${vol.roman} · ${vol.classic} (${vol.year})`;
  drawerBody.textContent = `一手出处：${vol.sources}`;
  drawerLinks.innerHTML = vol.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join('');
}

function openVolume(idx, playTurn = false) {
  currentIdx = (idx + VOLUMES.length) % VOLUMES.length;
  mode = 'open';
  openBookGroup.visible = true;
  turnProgress = 0.01;
  playFoley(playTurn ? 'turn' : 'open');
  const vol = VOLUMES[currentIdx];
  hudTitle.textContent = `VOL. ${vol.roman} · ${vol.title}`;
  hudCaption.textContent = '移动鼠标拂过 3D 弯曲书页，活插画会随指针游动，文字沿插画真实轮廓实时绕流';
  updateDrawer();
}

function returnToShelf() {
  mode = 'shelf';
  drawer.hidden = true;
  playFoley('hover');
  hudTitle.textContent = 'AI 降临后的人类学习手册';
  hudCaption.textContent = '悬停 3D 精装古书查看卷宗 · 点击任意一卷展卷细读';
}

window.addEventListener('pointermove', (ev) => {
  ndc.x = (ev.clientX / window.innerWidth) * 2 - 1;
  ndc.y = -(ev.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(ndc, camera);
  if (mode === 'shelf') {
    const hits = raycaster.intersectObjects(bookHitTargets, false);
    const nextHover = hits.length > 0 ? hits[0].object.userData.volIndex : -1;
    if (nextHover !== hoveredIdx) {
      hoveredIdx = nextHover;
      document.body.style.cursor = hoveredIdx >= 0 ? 'pointer' : 'default';
      if (hoveredIdx >= 0) {
        const v = VOLUMES[hoveredIdx];
        hudCaption.textContent = `VOL. ${v.roman} · ${v.title}（${v.classic} · ${v.year}）— 点击展卷`;
        playFoley('hover');
      } else {
        hudCaption.textContent = '悬停 3D 精装古书查看卷宗 · 点击任意一卷展卷细读';
      }
    }
  } else {
    const hits = raycaster.intersectObject(spreadMesh, false);
    if (hits.length > 0 && hits[0].uv) {
      pointerUV.u = hits[0].uv.x; pointerUV.v = 1 - hits[0].uv.y; pointerUV.onPage = true;
      document.body.style.cursor = 'crosshair';
    } else {
      pointerUV.onPage = false; document.body.style.cursor = 'default';
    }
  }
});

canvasEl.addEventListener('click', () => { if (mode === 'shelf' && hoveredIdx >= 0) openVolume(hoveredIdx, false); });

document.getElementById('btn-prev').addEventListener('click', () => openVolume(currentIdx - 1, true));
document.getElementById('btn-next').addEventListener('click', () => openVolume(currentIdx + 1, true));
document.getElementById('btn-turn').addEventListener('click', () => mode === 'shelf' ? openVolume(currentIdx, false) : openVolume(currentIdx + 1, true));
document.getElementById('btn-shelf').addEventListener('click', returnToShelf);
document.getElementById('btn-contours').addEventListener('click', (e) => { showContours = !showContours; e.currentTarget.setAttribute('aria-pressed', String(showContours)); });
document.getElementById('btn-pause').addEventListener('click', (e) => { paused = !paused; e.currentTarget.setAttribute('aria-pressed', String(paused)); e.currentTarget.textContent = paused ? '继续' : '暂停'; });
document.getElementById('btn-sound').addEventListener('click', (e) => { soundEnabled = !soundEnabled; e.currentTarget.setAttribute('aria-pressed', String(soundEnabled)); e.currentTarget.textContent = soundEnabled ? '音效开' : '静音'; });
document.getElementById('btn-cite').addEventListener('click', () => { updateDrawer(); drawer.hidden = !drawer.hidden; });
document.getElementById('btn-close-drawer').addEventListener('click', () => { drawer.hidden = true; });

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const camTargetPos = new THREE.Vector3();
const camTargetLook = new THREE.Vector3();
const curLook = new THREE.Vector3(0, 1.35, -0.2);

function animate() {
  requestAnimationFrame(animate);
  if (!paused) {
    animTime += 0.016;
    if (turnProgress < 1) {
      turnProgress = Math.min(1, turnProgress + 0.032);
      updateTurningLeaf(turnProgress);
    }
  }
  candle.intensity = 17.5 + Math.sin(animTime * 4.3) * 1.4 + Math.sin(animTime * 9.7) * 0.6;
  dust.rotation.y = animTime * 0.016;

  shelfGroup.children.forEach((b) => {
    const idx = b.userData.volIndex;
    const isHov = mode === 'shelf' && hoveredIdx === idx;
    const targetZ = mode === 'open' ? -5.0 : b.userData.baseZ + (isHov ? 0.92 : 0);
    const targetY = mode === 'open' ? -0.4 : (isHov ? 0.16 : 0);
    const targetRot = isHov ? -0.22 : b.userData.baseRotY;
    b.position.z += (targetZ - b.position.z) * 0.10;
    b.position.y += (targetY - b.position.y) * 0.10;
    b.rotation.y += (targetRot - b.rotation.y) * 0.10;
  });

  if (mode === 'shelf') {
    camTargetPos.set(ndc.x * 0.42, 2.65 + ndc.y * 0.16, 8.25);
    camTargetLook.set(0, 1.42, -0.25);
    openBookGroup.scale.lerp(new THREE.Vector3(0.01, 0.01, 0.01), 0.14);
    if (openBookGroup.scale.x < 0.04) openBookGroup.visible = false;
  } else {
    openBookGroup.visible = true;
    openBookGroup.scale.lerp(new THREE.Vector3(1, 1, 1), 0.12);
    camTargetPos.set(ndc.x * 0.22, 5.85, 3.65);
    camTargetLook.set(0, 0.30, 0.45);
    if (pointerUV.onPage) {
      creature.targetU = Math.max(0.24, Math.min(0.76, pointerUV.u));
      creature.targetV = Math.max(0.32, Math.min(0.72, pointerUV.v));
    } else {
      creature.targetU = 0.50 + Math.cos(animTime * 0.48) * 0.16;
      creature.targetV = 0.56 + Math.sin(animTime * 0.72) * 0.09;
    }
    const du = creature.targetU - creature.u;
    creature.dart += (du * 2.5 - creature.dart) * 0.1;
    creature.u += du * 0.055;
    creature.v += (creature.targetV - creature.v) * 0.055;
    paintLivingSpread();
  }

  camera.position.lerp(camTargetPos, 0.085);
  curLook.lerp(camTargetLook, 0.085);
  camera.lookAt(curLook);
  renderer.render(scene, camera);
}

Promise.all(VOLUMES.map(loadArtAndContours)).then(() => {
  build3DShelf();
  updateDrawer();
  animate();
});

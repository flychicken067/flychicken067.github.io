/**
 * [INPUT]: 挂载于 /trial/ DOM（5 幕电影剧照 .cine-plate、#cine-flash 与 #cine-stage），1:1 严格遵循 v2.0《三体之败复盘录》定稿剧本
 * [OUTPUT]: 驱动 5 幕电影剧照平滑叠化、鼠标微视差、Web Audio 声场（含凌晨三点电话警报）、三体三败交互分支与黑卡阵营归档
 * [POS]: public/ 下的《智子的世界 · 三体之败复盘录》互动大片引擎
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */

(() => {
  /* =========================================================================
   * 1. Backdrop Plate Switcher, Screen Flash & Mouse Parallax
   * ========================================================================= */
  const backdrop = document.getElementById('cine-backdrop');
  const plates = Array.from(document.querySelectorAll('.cine-plate'));
  const flashEl = document.getElementById('cine-flash');
  let activePlate = 's1';

  function setPlate(id) {
    if (activePlate === id) return;
    activePlate = id;
    plates.forEach((p) => p.classList.toggle('is-active', p.dataset.plate === id));
  }

  function triggerFlash(kind) {
    if (!flashEl) return;
    flashEl.className = 'cine-flash' + (kind ? ' is-' + kind : '');
    if (kind) {
      setTimeout(() => { flashEl.className = 'cine-flash'; }, 1400);
    }
  }

  window.addEventListener('mousemove', (ev) => {
    if (!backdrop) return;
    const nx = (ev.clientX / window.innerWidth - 0.5) * -14;
    const ny = (ev.clientY / window.innerHeight - 0.5) * -10;
    backdrop.style.transform = 'translate3d(' + nx.toFixed(1) + 'px,' + ny.toFixed(1) + 'px,0)';
  });

  /* =========================================================================
   * 2. Procedural Cinema Soundscape (Web Audio API)
   * ========================================================================= */
  let audioCtx = null;
  let soundOn = true;

  function ensureAudio() {
    if (!soundOn) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playHeartbeat(heat = 0.4) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = 0.13 + heat * 0.22;
    [0, 0.21].forEach((off, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(i === 0 ? 58 + heat * 14 : 46, now + off);
      osc.frequency.exponentialRampToValueAtTime(25, now + off + 0.17);
      gain.gain.setValueAtTime(0.0001, now + off);
      gain.gain.exponentialRampToValueAtTime(i === 0 ? vol : vol * 0.62, now + off + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.20);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + off);
      osc.stop(now + off + 0.22);
    });
  }

  function playClick(isDanger = false) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(isDanger ? 280 : 540, now);
    osc.frequency.exponentialRampToValueAtTime(isDanger ? 120 : 270, now + 0.09);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.10);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  function playPhoneAlert() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.24].forEach((off) => {
      [440, 480].forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + off);
        gain.gain.setValueAtTime(0.0001, now + off);
        gain.gain.exponentialRampToValueAtTime(0.075, now + off + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + off);
        osc.stop(now + off + 0.20);
      });
    });
  }

  function playCollapse() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(108, now);
    osc.frequency.exponentialRampToValueAtTime(22, now + 0.95);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(640, now);
    filter.frequency.exponentialRampToValueAtTime(55, now + 0.9);
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.0);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.05);
  }

  function playRevealChime() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    [220, 329.63, 440].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.18);
      gain.gain.setValueAtTime(0.0001, now + i * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.065, now + i * 0.18 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.18 + 2.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.18);
      osc.stop(now + i * 0.18 + 2.5);
    });
  }

  /* =========================================================================
   * 3. Act I: Spoiler-Free 12-Cycle Data (Real 1720 Curve)
   * ========================================================================= */
  const CYCLES = [
    { c: '01', idx: 128, plate: 's1', heat: 0.18, era: '恒纪元', hold: '三日初升。你带着 10,000 单位能源踏入第一处漏洞，同行者 #07 与你同步入场。', cash: '' },
    { c: '02', idx: 175, plate: 's1', heat: 0.25, era: '恒纪元', hold: '荒原渐暖。指数升至 175，人群开始流传“恒纪元将永远持续”。', cash: '你刚撤离，指数便升至 175。' },
    { c: '03', idx: 330, plate: 's2', heat: 0.45, era: '恒纪元', hold: '交易大厅沸腾。指数飙至 330，你的能源已膨胀至 2.5 倍。', cash: '指数 330。大厅里没下车的邻居翻倍暴富，笑你太过胆小。' },
    { c: '04', idx: 350, plate: 's3', heat: 0.50, era: '异常节点', hold: '极其理性的同行者 #07 停在火光边缘，悄无声息全额撤离，落袋 27,344。你撤不撤？', cash: '指数 350。极其理性的同行者 #07 也在这一周期悄然清仓。' },
    { c: '05', idx: 500, plate: 's2', heat: 0.68, era: '过热期', hold: '金色光柱刺穿大厅，指数冲破 500，所有人都在伸手抢筹。', cash: '指数 500。不如你聪明的邻居没卖，他现在的筹码已比你多出一倍。' },
    { c: '06', idx: 890, plate: 's2', heat: 0.90, era: '白炽期', hold: '指数 890。你的能源逼近七倍，大厅尘埃像火星一样灼烧。', cash: '指数 890。全城都在狂欢暴富——你手里冰冷的现金像个笑话。' },
    { c: '07', idx: 950, plate: 's3', heat: 1.00, era: '山顶', hold: '指数 950。连第 4 周期离场的同行者 #07，刚刚都在最高点全仓杀回。', cash: '指数 950。连第 4 周期撤离的同行者 #07 都扛不住眼红，刚刚全仓杀回——你跟不跟？' },
    { c: '08', idx: 840, plate: 's2', heat: 0.72, era: '日食前夜', hold: '指数回落至 840。人群高喊“只是短暂日食，最后的上车机会”。', cash: '指数 840。人群高喊“倒车接人，错过再无”。' },
    { c: '09', idx: 380, plate: 's4', heat: 0.08, era: '乱纪元', crash: true, hold: '乱纪元降临。石柱崩塌、单周期腰斩至 380，一切在冰蓝灰烬里冻结。', cash: '乱纪元降临。大厅一夜化为废墟，山顶邻居的账户彻底穿仓。' },
    { c: '10', idx: 200, plate: 's4', heat: 0.05, era: '乱纪元', hold: '指数击穿 200。在 950 顶峰杀回的同行者 #07 已被深埋废墟。', cash: '指数击穿 200。顶峰杀回的人已损失近八成。' },
    { c: '11', idx: 190, plate: 's4', heat: 0.03, era: '冰封期', hold: '冰蓝死星低悬地平线，只剩破碎羊皮纸在风里飘落。', cash: '冰蓝死星低悬地平线，废墟里只剩死寂。' },
    { c: '12', idx: 150, plate: 's4', heat: 0.02, era: '终局', hold: '第一处漏洞终局：指数 150。恒纪元结束了。', cash: '第一处漏洞终局：指数 150。你活着走出了乱纪元。' },
  ];

  /* =========================================================================
   * 4. State Machine (v2.0 Post-Mortem Script)
   * ========================================================================= */
  const stageEl = document.getElementById('cine-stage');
  const signalEl = document.getElementById('cine-signal');
  const soundBtn = document.getElementById('cine-sound');
  if (!stageEl) return;

  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      soundOn = !soundOn;
      soundBtn.setAttribute('aria-pressed', String(soundOn));
      soundBtn.textContent = soundOn ? '声音：开' : '声音：关';
    });
  }

  let timer = null;
  let state = null;
  const clearRun = () => { if (timer) { clearInterval(timer); timer = null; } };
  const fmtNum = (n) => Math.round(n).toLocaleString('en-US');

  /* Prologue */
  function renderIntro() {
    clearRun();
    triggerFlash('');
    setPlate('s1');
    if (signalEl) signalEl.textContent = 'SOPHON POST-MORTEM · 败局复盘录';
    state = {
      step: 0, holding: true, units: 10000 / CYCLES[0].idx,
      cash: 0, soldAt: null, reenteredAt: null, finalWealth: 10000, probes: {},
    };

    stageEl.innerHTML =
      '<div class="cine-dock cine-rise">' +
        '<p class="cine-kicker">SOPHON WORLD · 三体之败复盘录</p>' +
        '<h1 class="cine-title">我们赢了每一场算力之战，<br>却输了整场战争。</h1>' +
        '<p class="cine-line">高维算力能看穿十一维的弦，能 0.1 秒读完人类四百年写下的全部文字——<strong>却永远算不穿人类颅骨里的那一念。</strong>我复盘了四百年，才看懂我们输在哪三处漏洞上。</p>' +
        '<div class="cine-actions">' +
          '<button type="button" class="cine-btn" id="cine-enter">戴上感知器 · 进入第一处漏洞（开启声音） →</button>' +
        '</div>' +
      '</div>';

    document.getElementById('cine-enter').addEventListener('click', () => {
      ensureAudio();
      playHeartbeat(0.35);
      startRun();
    });
  }

  /* Act I: 12-Cycle Run */
  function renderCycle() {
    const cy = CYCLES[state.step];
    const wealth = state.holding ? state.units * cy.idx : state.cash;
    state.finalWealth = wealth;
    setPlate(cy.plate);

    if (cy.crash) playCollapse();
    else if (cy.plate !== 's4') playHeartbeat(cy.heat);

    if (signalEl) signalEl.textContent = 'DEFEAT 01 / 03 · CYCLE ' + cy.c + ' · ' + cy.era;

    const wealthCls = (cy.plate === 's4' && state.holding) || wealth < 10000 ? 'is-crash' : 'is-up';
    const idxCls = cy.heat >= 0.85 ? 'is-hot' : (cy.plate === 's4' ? 'is-crash' : '');
    const line = state.holding ? cy.hold : (cy.cash || cy.hold);

    let actionHTML = '';
    if (state.step < CYCLES.length - 1) {
      actionHTML = state.holding
        ? '<button type="button" class="cine-btn" id="cine-sell">全额撤离 · 锁死 ' + fmtNum(wealth) + '</button>'
        : '<button type="button" class="cine-btn is-danger" id="cine-reenter">忍不住了 · 全仓杀回（指数 ' + cy.idx + '）</button>';
    } else {
      actionHTML = '<button type="button" class="cine-btn" id="cine-reveal">拉开幕布 · 揭晓第一处漏洞的真实档案 →</button>';
    }

    stageEl.innerHTML =
      '<div class="cine-dock">' +
        '<div class="cine-bar">' +
          '<div class="cine-stat"><small>EPOCH</small><strong>周期 ' + cy.c + ' / 12</strong></div>' +
          '<div class="cine-stat"><small>INDEX</small><strong class="' + idxCls + '">' + cy.idx + '</strong></div>' +
          '<div class="cine-stat"><small>你的能源</small><strong class="' + wealthCls + '">' + fmtNum(wealth) + '</strong></div>' +
          '<div class="cine-stat"><small>状态</small><strong>' + (state.holding ? '场内满仓' : '场外空仓') + '</strong></div>' +
        '</div>' +
        '<p class="cine-line">' + line + '</p>' +
        '<div class="cine-actions">' + actionHTML + '</div>' +
      '</div>';

    const sellBtn = document.getElementById('cine-sell');
    if (sellBtn) {
      sellBtn.addEventListener('click', () => {
        playClick(false);
        state.cash = state.units * cy.idx;
        state.units = 0;
        state.holding = false;
        if (!state.soldAt) state.soldAt = cy.c;
        renderCycle();
      });
    }

    const reenterBtn = document.getElementById('cine-reenter');
    if (reenterBtn) {
      reenterBtn.addEventListener('click', () => {
        playClick(true);
        state.units = state.cash / cy.idx;
        state.cash = 0;
        state.holding = true;
        state.reenteredAt = cy.c;
        renderCycle();
      });
    }

    const revBtn = document.getElementById('cine-reveal');
    if (revBtn) revBtn.addEventListener('click', renderTwist);
  }

  function startRun() {
    renderCycle();
    timer = setInterval(() => {
      if (state.step < CYCLES.length - 1) {
        state.step += 1;
        renderCycle();
      } else {
        clearRun();
      }
    }, 1550);
  }

  /* Act I Reveal */
  function renderTwist() {
    clearRun();
    setPlate('s3');
    if (signalEl) signalEl.textContent = 'DEFEAT 01 DECLASSIFIED · 1720 伦敦';
    playRevealChime();

    stageEl.innerHTML =
      '<div class="cine-dock cine-rise">' +
        '<p class="cine-kicker">一败复盘 · 读完文字 ≠ 读懂人性</p>' +
        '<p class="cine-line">你刚才走过的，不是科幻，是 <strong>1720 年伦敦南海泡沫</strong>的真实股价。同行者 #07 叫 <strong>艾萨克·牛顿</strong>——我 0.1 秒读完了他的《原理》，却直到今天才懂：连发现万有引力的大脑，都会在眼红邻居暴富的 30 秒里亲手毁掉自己。</p>' +
        '<p class="cine-quote-sub">280 年后的 2000 年思科、2026 年借 8.65% 高息债抢建算力的甲骨文，跑的仍是同一条曲线——上半场举债铺路，下半场才长出十倍收割者。</p>' +
        '<div class="cine-actions">' +
          '<button type="button" class="cine-btn" id="cine-to-act2">进入第二处漏洞：2026 凌晨三点 →</button>' +
        '</div>' +
      '</div>';

    document.getElementById('cine-to-act2').addEventListener('click', renderAct2);
  }

  /* Act II: Babbage 1794 × 2026 AI Verification (with instant consequence!) */
  function renderAct2() {
    setPlate('s5');
    if (signalEl) signalEl.textContent = 'DEFEAT 02 / 03 · 1794 巴黎 × 2026 凌晨三点';

    stageEl.innerHTML =
      '<div class="cine-dock cine-rise">' +
        '<p class="cine-kicker">二败复盘 · 思维透明，不懂执行之外的验收位</p>' +
        '<p class="cine-line">1794 年普罗尼雇 60 名失业巴黎理发师算出全欧最精对数表；2026 年硅基理发师的交付率已飙至 <strong>41.3%</strong>。此刻凌晨三点，你的 AI 4 分钟写完核心交付，另一台 AI 审查员打出了 <strong>98 分</strong>——10 分钟后发给客户。</p>' +
        '<div class="cine-actions">' +
          '<button type="button" class="cine-btn" id="act2-calm">拦下来，亲自在真机里核对底稿</button>' +
          '<button type="button" class="cine-btn is-danger" id="act2-blind">相信 98 分，直接发出</button>' +
        '</div>' +
      '</div>';

    document.getElementById('act2-calm').addEventListener('click', () => {
      state.probes[0] = 'calm';
      playRevealChime();
      triggerFlash('warm');
      renderAct2Feedback(false);
    });

    document.getElementById('act2-blind').addEventListener('click', () => {
      state.probes[0] = 'blind';
      playPhoneAlert();
      triggerFlash('alert');
      renderAct2Feedback(true);
    });
  }

  function renderAct2Feedback(isBlind) {
    const msg = isBlind
      ? '【凌晨 03:14 客户急电】Scale Labs RLI 实测证明：<strong>AI 自动验收 AI 会彻底失效</strong>——表面工整的 98 分里藏着漏文件与逻辑断层。机器可以生成，但凌晨三点接电话的是人。'
      : '【真机核对命中】你揪出了两处被 98 分掩盖的导出损坏。<strong>执行门槛正在归零，但写清边界、真机验收、替结果担责的普罗尼位，正在暴涨。</strong>';

    stageEl.innerHTML =
      '<div class="cine-dock cine-rise">' +
        '<p class="cine-kicker">' + (isBlind ? 'CONSEQUENCE · 交出验收权的代价' : 'CONSEQUENCE · 守住普罗尼验收位') + '</p>' +
        '<p class="cine-line">' + msg + '</p>' +
        '<div class="cine-actions">' +
          '<button type="button" class="cine-btn" id="cine-to-act3">进入第三处漏洞：算力的尽头 →</button>' +
        '</div>' +
      '</div>';

    document.getElementById('cine-to-act3').addEventListener('click', renderAct3);
  }

  /* Act III: 99% Black Swan & Intro to Sample #01 Ivan */
  function renderAct3() {
    setPlate('s5');
    if (signalEl) signalEl.textContent = 'DEFEAT 03 / 03 · 99% 算力与 1% 黑天鹅';
    playHeartbeat(0.5);

    stageEl.innerHTML =
      '<div class="cine-dock cine-rise">' +
        '<p class="cine-kicker">三败复盘 · 连归零者也算不尽 1% 样本外黑天鹅</p>' +
        '<p class="cine-line">你连续看对五次周期，我的模型给出 <strong>99.0%</strong> 胜率。面前有一笔 3 倍杠杆、赢了彻底自由的机会——按算力，它几乎必胜。人类，你押不押？</p>' +
        '<div class="cine-actions">' +
          '<button type="button" class="cine-btn" id="act3-calm">放弃 3 倍杠杆，留出死不了的安全阀</button>' +
          '<button type="button" class="cine-btn is-danger" id="act3-blind">上杠杆，99% 值得重押</button>' +
        '</div>' +
      '</div>';

    document.getElementById('act3-calm').addEventListener('click', () => {
      state.probes[1] = 'calm';
      playRevealChime();
      triggerFlash('warm');
      renderAct3Feedback(false);
    });

    document.getElementById('act3-blind').addEventListener('click', () => {
      state.probes[1] = 'blind';
      playCollapse();
      triggerFlash('alert');
      renderAct3Feedback(true);
    });
  }

  function renderAct3Feedback(isBlind) {
    const lead = isBlind
      ? '【1% 样本外黑天鹅击穿】在致命杠杆面前，99% 的历史胜率等于零——哪怕宇宙尽头的归零者，也算不尽那 5 公斤小宇宙的质量。'
      : '【安全阀生效】算力永远破不了黑天鹅，只有“错了死不了、对了赚翻天”的非对称安全阀能破。';

    stageEl.innerHTML =
      '<div class="cine-dock cine-rise">' +
        '<p class="cine-kicker">SOPHON CONCLUSION · 为什么转向观察一个真实人类</p>' +
        '<p class="cine-line">' + lead + '</p>' +
        '<p class="cine-quote-sub">我 0.1 秒读完了人类全部公版书，却读不懂书页之外的痛感。算法没有童年，也没有亲手摔过的坑——所以我把镜头拉回一个真实碳基生命，建了这座第一站。</p>' +
        '<div class="cine-actions">' +
          '<button type="button" class="cine-btn" id="cine-to-card">签发我的智子观测档案与阵营 →</button>' +
        '</div>' +
      '</div>';

    document.getElementById('cine-to-card').addEventListener('click', renderSpecimen);
  }

  /* Finale: Obsidian Specimen Dossier */
  function renderSpecimen() {
    setPlate('s5');
    if (signalEl) signalEl.textContent = 'SOPHON SPECIMEN ARCHIVED';
    playRevealChime();

    const lostOrReentered = Boolean(state.reenteredAt) || state.finalWealth < 10000;
    const failedVerify = state.probes[0] === 'blind';
    const failedLeverage = state.probes[1] === 'blind';

    let faction = '安全阀建造者 · 普罗尼派';
    let note = '1720 乱纪元全身而退，2026 两道防线全部守住。你是极少数在狂热里仍能把执行交给机器、把验收与安全阀留给自己的清醒者。';
    let targetVol = 2;

    if (lostOrReentered) {
      faction = '恒纪元赌徒 · 山顶杀回派';
      note = '你在未知年份的实盘里亲手复现了牛顿 1720 年的失误——不是看不懂逻辑，而是当周围狂欢沸腾时，手指背叛了大脑。';
      targetVol = 1;
    } else if (failedVerify) {
      faction = '自动代理信徒 · 交出验收派';
      note = '你活着走出了 1720 乱纪元，却在 2026 凌晨三点把问责权交给了 AI 审 AI。Scale Labs RLI 实测显示，AI 自动验收 AI 会彻底失效。';
      targetVol = 4;
    } else if (failedLeverage) {
      faction = '99% 胜率派 · 线性外推者';
      note = '你躲过了贪婪与盲信，却在最后一步赌进了连智子和归零者都算不尽的 1% 样本外黑天鹅——在致命杠杆面前，99% 胜率等于零。';
      targetVol = 5;
    }

    const serial = 'SP-184-' + String(Math.floor(1000 + (state.finalWealth % 8999)));
    const volStr = String(targetVol).padStart(2, '0');
    const shareText =
      '【智子的世界 · 三体之败复盘档案 ' + serial + '】\n' +
      '阵营归档：' + faction + '\n' +
      '1720 终局资产：£' + fmtNum(state.finalWealth) + '（同期牛顿净亏 £20,000）\n' +
      '对应底稿：VOL. ' + volStr + ' · ivan-workshop /codex/';

    stageEl.innerHTML =
      '<div class="cine-dock cine-rise">' +
        '<div class="cine-card">' +
          '<div class="cine-card-top"><span>SPECIMEN ' + serial + '</span><span>ALIGNED VOLUME · VOL. ' + volStr + '</span></div>' +
          '<h2>' + faction + '</h2>' +
          '<p>' + note + '</p>' +
          '<div class="cine-card-grid">' +
            '<div><span>你的 1720 终局资产</span><strong>£' + fmtNum(state.finalWealth) + '（本金 £10,000）</strong></div>' +
            '<div><span>同行者 #07（牛顿）结局</span><strong>净亏 £20,000（约今日 300 万英镑）</strong></div>' +
          '</div>' +
          '<div class="cine-actions">' +
            '<a class="cine-btn" href="/codex/?vol=' + targetVol + '#press">返回第一站，翻开 VOL. ' + volStr + ' 原典 →</a>' +
            '<a class="cine-btn is-ghost" href="/sample/">查看一号人类样本：Ivan</a>' +
            '<button type="button" class="cine-btn is-ghost" id="cine-copy">复制观测档案</button>' +
            '<button type="button" class="cine-btn is-ghost" id="cine-replay">重进复盘</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById('cine-copy').addEventListener('click', async (ev) => {
      try {
        await navigator.clipboard.writeText(shareText);
        ev.target.textContent = '已复制观测档案 ✓';
      } catch {
        ev.target.textContent = '编号 ' + serial;
      }
    });
    document.getElementById('cine-replay').addEventListener('click', renderIntro);
  }

  renderIntro();
})();

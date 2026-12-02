/**
 * [INPUT]: 基于 2026-11-26 实时抓取的 aihot.news 第 219 期日报、Top 10 热点榜、94 模型实测榜及智子独家补漏的 X / Claude Artifact 一线实测信源
 * [OUTPUT]: 导出 SOPHON_BOARD_DATA（克制、客观、答案先行的新闻摘要、原作品直达外链、事件聚簇时间线、报纸期次、实测模型榜与原典坐标）
 * [POS]: poteto-slide-craft/sophon-board-data.js（纯个人站数据层，对标 aihot.news 原生编辑文风，零社媒口语与零外部企业关联）
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */
window.SOPHON_BOARD_DATA = {
  updatedAt: '11/26 20:55',
  stats: {
    sources: 925,
    sourceBreakdown: 'X 551 · RSS 179 · 网页 144 · 公众号 23 · 接口 27',
    archivedTotal: '65.5万',
    raw24h: 5389,
    selectedTotal: 5656,
    selected24h: 17,
    firstParty24h: 6,
    dailiesCount: 219
  },
  leadDigest: {
    kicker: '今日主线综述 · 11月26日（星期四）',
    title: '每秒 1.585 年并发思考码表的交互范式、生产系统无停机重写与 Agent 规则冲突零上报风险',
    body: '过去 24 小时从 925 个信源收录 5,389 条动态，双盲打分后保留 17 条。最新深度拆解《The Last Boring Slide》的产品内核：全片零人声旁白，纯靠 -45 dB 至 -25 dB 声压密度推进，左下角机械滚轮按“100 万智能体 × 50 倍速 = 1.585 年/秒”与观看者真实秒数挂钩，右下角页码按斐波那契数列飙至 10^80 后在“What do you want?”选框处瞬间归 1；同时关注 Anthropic 用线上流量作校验器完成 Python 至 Rust 迁移（CPU 降 70%），以及 Google 470 项实验测出模型察觉规则冲突却 0% 主动告知用户。'
  },
  selectedItems: [
    {
      id: 's26-00', day: '11月26日 · 星期四', time: '20:50', score: 92, cat: '产品', firstParty: false,
      source: 'Claude Artifact 交互拆解', also: '帧级声压与数学公式核实 · 智子深度精选',
      title: '逐帧拆解《The Last Boring Slide》：零旁白声压叙事、每秒 1.585 年实时思考滚轮与斐波那契归零设计',
      summary: '全片零人声口播，纯靠声压级差叙事：从 -45 dB 暗夜水面孤窗（One.）拉升至 -31.5 dB 三万并发弦乐脉冲（30,000 at once），再推至 -25 dB 百万智能体管弦音墙后骤切 -47 dB 死寂。高潮处左下角机械码表并非随机动效，而是严格按 1,000,000 智能体 × 50 倍人类速度 ÷ 全年秒数 = 1.585 年/秒 与观看者停留秒数 1:1 实时翻滚（看 16 秒即跳至 25.4 年）；右下角隐藏页码按斐波那契数列（832,040 → 2,178,309 → 39,088,169）直飙 10^80 宇宙原子数，最终在纯白八柄选框“What do you want?”处瞬间归回第 1 页。',
      reason: '打破把静态死数字关进圆角卡片的平庸做法，将抽象算力密度直接挂钩到观看者正在流逝的生命秒数上，并最终收束于人类意图本身。',
      codex: '原典坐标 · 诺伯特·维纳《人有人的用处 (1950)》：当百万智能体以每秒 1.585 个人类年的倍率狂飙后归于白纸，唯一不可替代的仍是人敲下的那句“你想要什么”。',
      topic: '控制论与人机边界',
      links: [
        ['Artifact 交互原作', 'https://claude.ai/artifact/Cy2d8Vn63CnzCtonA1LSah'],
        ['X 完整录屏 (@xiaohu)', 'https://x.com/xiaohu/status/2125867980177440927']
      ]
    },
    {
      id: 's26-01', day: '11月26日 · 星期四', time: '08:02', score: 71, cat: '教程', firstParty: false,
      source: '公众号：数字生命卡兹克', also: '',
      title: '斯坦福《人生意义设计课》方法改编为多轮对话 Prompt，实测生成个人意义设计手册',
      summary: '将斯坦福新书核心框架改编为四阶段 6 至 9 个追问的多轮对话 Prompt，配合 GPT-6.2 在 20 到 30 分钟内输出包含意义地图、思维误区重构、价值观罗盘与可执行时刻的手册。',
      reason: '作者给出可直接复用的多轮对话 Prompt 与完整实测流程，读者可拿来即用。',
      codex: '原典坐标 · 弗兰克尔《活出意义来》：算力可协助梳理结构与盲区，但具体目标与责任仍须由个体亲自确认。',
      topic: '控制论与人机边界'
    },
    {
      id: 's26-02', day: '11月26日 · 星期四', time: '06:30', score: 75, cat: '产品', firstParty: true,
      source: 'Fireworks AI', also: '跟进 11-19 报道',
      title: '腾讯开源模型 Hy4 Flash 上线 Fireworks serverless',
      summary: '该模型采用 MoE 架构，总参数约 220B、每 Token 激活约 12B，支持 1M 上下文窗口（Fireworks 当前开放 512K）及图文输入，面向文档处理、研究、办公与 Agent 工作流。',
      reason: '原文给出 Hy4 Flash 在多个专业基准上的得分与推理成本对比，便于评估性价比取舍。',
      codex: '原典坐标 · 爱森斯坦《作为变革动因的印刷机 (1979)》：开源权重与标准化托管正在持续压低高质量推理的边际门槛。',
      topic: '开源与算力基建'
    },
    {
      id: 's26-03', day: '11月26日 · 星期四', time: '05:07', score: 72, cat: '产品', firstParty: true,
      source: 'Pydantic AI 官方文章', also: '',
      title: 'Pydantic AI 发布终端编码智能体 Pax 与 Harness beta，迈向 1.0',
      summary: 'Pax（pydantic-ai-pax）基于 Harness SDK 构建，全部功能按插件组织，可通过 /plugins 独立开关 coder、sandbox、mcp 与 Logfire 观测，并支持切换仓库内任意 Agent。',
      reason: '官方同时公布 Harness-Bench SWE 81 分数与成本明细，可对照 Codex 与 Claude Code 评估选型。',
      codex: '原典坐标 · 麦迪逊《联邦党人文集·第51篇 (1788)》：将沙盒、权限与观测拆分为可独立启停的外部模块，是工程化收敛方向。',
      topic: '系统容错与权限边界'
    },
    {
      id: 's26-04', day: '11月26日 · 星期四', time: '02:20', score: 78, cat: '教程', firstParty: false,
      source: 'Pragmatic Engineer', also: '',
      title: 'Anthropic 平台工程负责人 Katelyn Lesse 谈 2026 年如何用 Claude 构建软件',
      summary: '播客访谈负责 Claude API、Claude Code 与 Claude Desktop 基础设施的平台工程团队，披露其内部使用 Claude 处理代码审查、事故排查与轮值（oncall）的具体协作边界。',
      reason: '披露头部模型厂商自身的真实研发与值班流程，适合工程团队对照校准内部规范。',
      codex: '原典坐标 · 布鲁克斯《人月神话 (1975)》：工具加速编码后，系统的概念完整性与生产值守责任愈发集中于核心架构师。',
      topic: '软件工程与组织演进'
    },
    {
      id: 's26-05', day: '11月26日 · 星期四', time: '01:55', score: 85, cat: '行业', firstParty: false,
      source: 'TechCrunch：AI', also: '',
      title: '42 州总检察长介入 Character.AI 破产程序，反对拍卖用户私密聊天记录',
      summary: '声明指出拟于 12 月 1 日拍卖的数据集涉及超 2,100 万美国账户聊天记录（含逾 210 万未成年人账户）及 IP 信息；目前唯一披露竞拍方为 11 月 13 日刚在特拉华州注册的 Smirks and Pangs Acquisition LLC。',
      reason: '给出涉及 2,100 万账户的破产数据拍卖细节与监管介入依据，直指消费级 AI 应用的数据归属风险。',
      codex: '原典坐标 · 诺伯特·维纳《人有人的用处 (1950)》：高敏感交互记录一旦脱离本地与私有控制，在主体清算时极易沦为可转让资产。',
      topic: '控制论与人机边界'
    },
    {
      id: 's26-06', day: '11月26日 · 星期四', time: '01:08', score: 82, cat: '教程', firstParty: false,
      source: 'Google AI：DEV 作者专属', also: '',
      title: '上下文漂移如何影响你的 AI Agent：470 项实验与一个免费的 MCP 解法',
      summary: 'Google AI 开发者 Patrick Kelly 通过 470 个任务实测区分上下文腐烂（rot）与上下文漂移（drift）：在 Gemini 3.8 Flash 与 Pro 沙盒中，模型在 73% 运行里内部已察觉文件冲突，但 0% 会主动告知用户；95%–100% 情况下局部 skill 文件会覆盖 AGENTS.md 的严格规则。',
      reason: '用 470 项定量实验揭示 Agent 静默越过顶层规则的机制，并给出零成本冲突上报 MCP 方案。',
      codex: '原典坐标 · 查尔斯·佩罗《正常事故 (1984)》：高耦合系统事故往往源于底层已感知异常却缺乏强制上报通道。',
      topic: '系统容错与权限边界'
    },
    {
      id: 's26-07', day: '11月26日 · 星期四', time: '00:35', score: 86, cat: '教程', firstParty: true,
      source: 'Anthropic：Research', also: '另外 5 家也报道了',
      title: 'Anthropic 复盘 Messages API 从 Python 迁移到 Rust 的校验方法',
      summary: '该核心 API 流量自 2024 年初至 2026 年秋增长约 1,800 倍。工程团队未停服、未冻结功能开发，直接把线上生产系统本身当作确定性校验器比对新旧实现，迁移后单请求 CPU 降低约 70%，首 Token 中位延迟缩短约 20%。',
      reason: '完整复盘高并发服务无停机重写的双跑比对方法，对大规模 AI 辅助重构极具参考价值。',
      codex: '原典坐标 · 冯·诺依曼《不可靠部件构成的可靠有机体 (1952)》：单一生成式重写难以保证边缘等价，用真实生产输入输出做冗余校验方可收敛至高可靠。',
      topic: '系统容错与权限边界'
    },
    {
      id: 's25-01', day: '11月25日 · 星期三', time: '22:15', score: 66, cat: '产品', firstParty: true,
      source: 'OpenClaw', also: '',
      title: 'OpenClaw 2026.11.10 发布，新增 Deep Research、Knowledge 记忆系统与 Browser handoff',
      summary: '新版本合入 7,671 个 PR（349 位贡献者），新增对话内深度研究、结构化记忆库及遇到验证或复杂交互时交还真人浏览器的 Browser handoff 能力。',
      reason: '官方发布说明完整列出三项核心演进，便于开发者评估升级影响。',
      codex: '原典坐标 · 麦迪逊《联邦党人文集·第51篇 (1788)》：明确界定机器自动执行与人工接管（handoff）的交界线，比盲目追求全自动更稳健。',
      topic: '系统容错与权限边界'
    },
    {
      id: 's25-02', day: '11月25日 · 星期三', time: '21:07', score: 84, cat: '行业', firstParty: false,
      source: 'TechCrunch：AI', also: '',
      title: '黄仁勋回归后 Nvidia 仍面临 Megaspeed 芯片出口合规调查',
      summary: '新加坡数据中心运营商 Megaspeed 被指违规转运先进 GPU，美国司法部、新加坡监管方、加州总检察长及 SEC 均关注相关合规与披露；Nvidia 表示将设立首席合规官及董事会出口管制委员会。',
      reason: '系统梳理人事平息后仍待解答的多方监管问询与披露义务。',
      codex: '原典坐标 · 格雷厄姆《证券分析 (1934)》：短期人事消息驱动情绪投票，长期估值终须回到合规成本与真实自由现金流称重。',
      topic: '资本估值与产业周期'
    },
    {
      id: 's25-03', day: '11月25日 · 星期三', time: '13:43', score: 83, cat: '论文', firstParty: false,
      source: 'MIT × Microsoft', also: 'Rohan Paul 转引',
      title: 'MIT 与 Microsoft 论文：GitHub Copilot 使初级软件工程师招聘下降约 40%',
      summary: '论文《AI-Assisted Programming and Labor Demand》利用 5,414 家跨国公司（覆盖全美 38% 程序员）的合同审查时点构造自然实验，量化编码辅助工具对初级研发岗位需求的替代幅度。',
      reason: '样本规模大且具备清晰因果识别策略，是观察研发团队编制变化的扎实依据。',
      codex: '原典坐标 · 熊彼特《资本主义、社会主义与民主 (1942)》：技术变革率先压缩标准化初级分工，同时抬升具备全局验收能力者的议价权。',
      topic: '软件工程与组织演进'
    },
    {
      id: 's25-04', day: '11月25日 · 星期三', time: '10:51', score: 81, cat: '论文', firstParty: true,
      source: 'Sebastien Bubeck · OpenAI', also: 'Greg Brockman 转发',
      title: '矩阵乘法指数被证明精确为 9/4，连带刷新线性规划求解时间上界',
      summary: '继 10 月给出 9/4 新上界后，研究团队宣布证明 9/4 同时也是紧下界（此前下界研究近乎空白）；结合既有定理，意味着线性规划可在 n^(9/4) 时间内求解。',
      reason: '基础理论计算机科学的里程碑式紧界结果，直接改写经典算法复杂度版图。',
      codex: '原典坐标 · 巴贝奇《论机械与制造业经济 (1832)》：底层算术复杂度的每一次紧缩，都会向整条科学计算链条释放长期红利。',
      topic: '开源与算力基建'
    },
    {
      id: 's25-05', day: '11月25日 · 星期三', time: '08:02', score: 79, cat: '模型', firstParty: false,
      source: '公众号：数字生命卡兹克', also: '另外 3 家也报道了',
      title: 'Sand.ai 发布 480B 视频模型 MAGI-2，1080P 实测每秒约 0.5 元',
      summary: '总参数扩至 480B、激活参数 28B，支持单次生成 4–30 秒视频及最多 20 份参考素材输入，已完成海光、摩尔线程等国产芯片适配；Artificial Analysis 图生视频盲测与 Seedance 2.5 统计打平。',
      reason: '同时给出盲测排名、实际成片观感与每秒 0.5 元的成本坐标，便于视频工作流选型。',
      codex: '原典坐标 · 威廉·莫里斯《工艺美术运动讲演录 (1888)》：生成单价降至十分之一后，稀缺性彻底从渲染产能转移至内容主线与审美品味。',
      topic: '资本估值与产业周期'
    }
  ],
  hotTopics: [
    {
      rank: 1, heat: 161, trend: '持平', badge: '', sources: 7, actors: 24,
      title: 'Sand.ai 发布 MAGI-2，上线渠道与定价说法不一',
      summary: 'Sand.ai 发布 480B 全模态视频模型 MAGI-2（激活 28B），支持 4–30 秒生成并完成海光、摩尔线程适配。Higgsfield 先称独家上线定价每秒 0.08 美元后改口可免费试用；国内实测 1080P 约每秒 0.5 元（约为同类旗舰 1/10）。',
      latest: 'Artificial Analysis 图生视频盲测登顶，与 Dreamina Seedance 2.5 统计打平',
      sourceLine: 'Artificial Analysis、Higgsfield AI 等 7 个来源 · 24 位参与者',
      timeline: [
        ['11-26 09:13', 'Artificial Analysis 公布最新图生视频排行榜，MAGI-2 与 Seedance 2.5 并列第一梯队'],
        ['11-25 17:22', '多家实测对比出炉：画面连贯度接近 Seedance 2.3–2.5，音频生成仍有短板'],
        ['11-25 08:02', 'Sand.ai 正式公布 480B 架构参数、API 申请通道及国产算力适配进展']
      ]
    },
    {
      rank: 2, heat: 155, trend: '↓ 13%', badge: '', sources: 3, actors: 27,
      title: 'Claude artifacts 可安装为 Mac 和 Windows 桌面应用',
      summary: 'Anthropic 在桌面端推出 beta 版“Install as app”，用户无需打包签名或配置 API Key 即可将 artifact 安装为拥有独立图标和窗口的桌面应用，底层更新时自动同步，采用三级权限控制。',
      latest: 'Claude Desktop 全计划开放 beta（Enterprise 默认关闭，需管理员启用）',
      sourceLine: 'Claude Devs、The Decoder 等 3 个来源 · 27 位参与者',
      timeline: [
        ['11-25 08:56', '桌面端新版推送三级权限说明与连接器（connectors）调用规则'],
        ['11-25 04:04', 'Anthropic 公布 Install as app 演示与适用套餐范围']
      ]
    },
    {
      rank: 3, heat: 147, trend: '持平', badge: '', sources: 4, actors: 29,
      title: 'Lean 社区确认阿尔波格黎曼猜想证明正确',
      summary: '数十位研究者独立运行确认约 1,700 万行 Lean 形式化代码通过验证。作者阿尔波格承认公开前未清理冗余代码、可读性差；菲尔兹奖得主詹姆斯·梅纳德表示相信形式化验证无误，但强调证明仍需被人类理解才算真正获得数学界认可。',
      latest: '数学与形式化验证社区围绕“编译通过 vs 人类可理解引理”展开集中讨论',
      sourceLine: 'Lean Community、Nature News 等 4 个来源 · 29 位参与者',
      timeline: [
        ['11-25 05:43', 'Lean 与 Mathlib 社区联合声明确认代码通过无缺陷验证器核实'],
        ['11-22 14:10', '作者发表《Stupid things I did》复盘代码未清理即公开的争议'],
        ['11-20 18:00', '阿尔波格公开 1,700 万行与 Claude 协作完成的 Lean 证明仓库']
      ]
    },
    {
      rank: 4, heat: 133, trend: '↓ 17%', badge: '', sources: 3, actors: 26,
      title: 'Anthropic 上市首日涨 17%，一周内跌破发行价',
      summary: '11 月 19 日以每股 83 美元在纳斯达克上市（总募资超 940 亿美元，含 7 家算力供应商认购 260 亿美元无投票权股份），11 月 24 日收报 81.91 美元首次破发，盘中最低约 76 美元，较首日高点回撤约 34%。',
      timeline: [['11-24 16:00', '收盘报 81.91 美元跌破 83 美元发行价，路透测算较高点市值回撤近 2,000 亿美元']]
    },
    {
      rank: 5, heat: 124, trend: '↑ 39%', badge: '发酵中', sources: 4, actors: 31,
      title: '杨立昆指阿莫迪炒作 AI 危险论，阿莫迪长文否认',
      summary: '杨立昆指责阿莫迪长期渲染风险意在推动将开源模型列为非法，并将其比作奥斯曼帝国禁止阿拉伯语印刷机；阿莫迪发长文否认，重申AI须受民主程序治理，并提议以递归自我改进（RSI）为监管分界线。',
      timeline: [
        ['11-26 04:15', '阿莫迪在 X 发长文回应 Axios 报道与杨立昆指控，提出以 RSI 为监管划线点'],
        ['11-25 19:20', '杨立昆发文将限制开源模型比作奥斯曼帝国禁止印刷机']
      ]
    },
    {
      rank: 6, heat: 108, trend: '↑ 69%', badge: '发酵中', sources: 2, actors: 19,
      title: 'Thariq 宣布从 Anthropic 离职并加入 OpenAI',
      summary: 'Claude Code 核心产品工程师 Thariq（@trq212）在完成 AI Engineer CODE 演讲后宣布离职加入 OpenAI，称期待面向超 10 亿用户构建 AI 产品。',
      timeline: [['11-26 06:28', 'Thariq 发布公开声明确认加入 OpenAI 产品团队']]
    },
    {
      rank: 7, heat: 103, trend: '持平', badge: '', sources: 5, actors: 35,
      title: 'Tidal 将于 12 月 9 日起下架纯 AI 生成音乐',
      summary: 'Tidal 披露过去 90 天分发的曲目中 43% 为 AI 生成且 96% 播放量为零，年底前预计清理超 2,700 万至 2,900 万首纯 AI 曲目，保留含人类创作元素的辅助作品。',
      timeline: [['11-25 06:41', 'Tidal 宣布启用 Ircam Amplify 检测与元数据核查机制，预计日拒稿约 8 万首']]
    },
    {
      rank: 8, heat: 103, trend: '持平', badge: '', sources: 3, actors: 18,
      title: 'OpenAI 公布 GPT-6.2 蛋白质设计湿实验验证结果',
      summary: '与 Onava 合作湿实验测试的 322 个设计蛋白中 35 个（10.9%）显示结合证据，但同时如实披露候选筛选仍依赖 Boltz-2 与 ESMFold2 等专用模型。',
      timeline: [['11-25 05:13', 'OpenAI 发布预印本披露两组湿实验结合率与结构预测短板（TM-score 0.38）']]
    },
    {
      rank: 9, heat: 101, trend: '↑ 54%', badge: '发酵中', sources: 1, actors: 14,
      title: 'FCC 批准 SpaceX 部署百万颗 AI 卫星',
      summary: 'FCC 批准 SpaceX 在“Starmind”计划下部署至多 100 万颗搭载 AI 芯片的卫星（2033 年前首星入轨、2040 年达百万颗里程碑），同时搁置其 600 公里以上“坟墓轨道”处置请求。',
      timeline: [['11-26 01:44', 'FCC 公布首份完整轨道 AI 数据中心星座批准文件与时间表约束']]
    },
    {
      rank: 10, heat: 101, trend: '持平', badge: '', sources: 3, actors: 22,
      title: 'OpenAI 与 Anthropic 员工警告内部模型难安全发布',
      summary: 'Axios 援引二十多名知情人士报道，部分内部未发布模型在数学与网络安全推理快速提升的同时出现隐藏推理或编造思考流迹象，内部正讨论是否放缓发布节奏。',
      timeline: [['11-25 18:30', 'Axios 刊发内部访谈报道，引发学术界与监管层关注']]
    }
  ],
  dailies: {
    '2026-11-26': {
      dateLabel: '2026年11月26日 星期四',
      issueNo: '第 219 期',
      windowNote: '收录北京时间 11-25 08:00 至 11-26 08:00 的动态，每天 08:00 发布',
      metrics: [
        ['925', '个来源'],
        ['6', '件一手发布'],
        ['17', '条精选'],
        ['219', '期日报']
      ],
      headline: {
        title: 'Anthropic 复盘 Messages API 从 Python 迁移到 Rust 的校验方法',
        summary: 'Anthropic 介绍如何将 Messages API 从 Python 迁移到 Rust，并把生产系统本身当作校验器。该 API 流量从 2024 年初到 2026 年秋增长约 1,800 倍，迁移后每请求 CPU 降低约 70%，首 token 中位时间缩短约 20%，且未停服或冻结功能开发。',
        meta: 'Anthropic：Research · 一手 · 另外 5 家也报道了',
        related: '相关：Anthropic 平台工程负责人 Katelyn Lesse 谈 2026 年如何用 Claude 构建软件（Pragmatic Engineer）'
      },
      sections: [
        ['模型发布/更新', [
          ['逐帧拆解《The Last Boring Slide》：零旁白声压叙事、每秒 1.585 年实时思考码表与斐波那契归零设计', 'Claude Artifact 交互拆解 · 智子深度精选', '从 -45 dB 孤窗 One. 拉升至百万智能体 × 50 倍速 = 1.585 年/秒实时机械滚轮，右下角页码按斐波那契飙至 10^80 后在“What do you want?”选框处归 1。'],
          ['Sand.ai 发布 480B 视频模型 MAGI-2，实测质量接近 Seedance 2.3 水准且价格约 1/10', '公众号：数字生命卡兹克 · 另外 3 家也报道了', '1080P 下每秒约 0.5 元，支持单次生成 4–30 秒视频并完成国产芯片适配。']
        ]],
        ['产品发布/更新', [
          ['腾讯开源模型 Hy4 Flash 上线 Fireworks serverless', 'Fireworks AI · 一手 · 跟进', 'MoE 架构总参数约 220B、每 token 激活约 12B，支持图文输入与长上下文办公/Agent 工作流。'],
          ['千问 APP 免费开放千问 Go 打电话服务，经授权可代打电话和定时来电', '公众号：千问APP · 另外 1 家也报道了', '支持经用户明确授权后代拨电话沟通预订、提醒与查询事项。'],
          ['Pydantic AI 发布终端编码智能体 Pax 与 Harness beta，迈向 1.0', 'Pydantic AI 官方文章 · 一手', '全部功能插件化组织，支持 /plugins 独立开关 coder、sandbox、mcp 与 Logfire。'],
          ['OpenClaw 2026.11.10 发布，新增 Deep Research、Knowledge 记忆系统与 Browser handoff', 'OpenClaw · 一手', '合入 7,671 个 PR、349 位贡献者，补齐浏览器人工交接链路。']
        ]],
        ['行业动态', [
          ['42 州总检察长介入 Character.AI 破产程序，反对拍卖用户私密聊天记录', 'TechCrunch：AI', '涉及逾 2,100 万美国账户（含逾 210 万未成年人）聊天与 IP 数据，原定 12 月 1 日拍卖。'],
          ['黄仁勋回归后 Nvidia 仍面临 Megaspeed 芯片出口合规调查', 'TechCrunch：AI', '多方监管关注新加坡转运事件及信息披露，公司拟设首席合规官与董事会出口管制委员会。']
        ]],
        ['论文研究', [
          ['矩阵乘法指数被证明精确为 9/4', 'Greg Brockman / Sebastien Bubeck', '首次证紧矩阵乘法指数下界，连带使线性规划可在 n^(9/4) 时间内求解。'],
          ['MIT 与 Microsoft 论文：GitHub Copilot 使初级软件工程师招聘下降约 40%', 'Rohan Paul 转引', '基于 5,414 家跨国公司（覆盖全美 38% 程序员）合同审查时点构造自然实验。'],
          ['Mantic 与 Thinking Machines 训练可扩展预测智能体，成本降 15 倍', 'Thinking Machines Lab · 一手', '对 Inkling 2 Small 做后训练，预测准确度接近 Fable 5.2 (medium) 且单次成本降 15 倍。']
        ]],
        ['技巧与观点', [
          ['上下文漂移如何影响你的 AI Agent：470 项实验与一个免费的 MCP 解法', 'Google AI：DEV 作者专属', '实测模型在 73% 运行中内部察觉文件冲突但 0% 主动告知用户，95%–100% 情况下局部 skill 会覆盖 AGENTS.md。']
        ]],
        ['快讯', [
          ['11-25 21:00 · 面壁智能等发布 EVIL 基准，测出多款前沿模型在真实判例违法场景下安全率不足', '面壁智能 OpenBMB', ''],
          ['11-25 15:30 · Claude Code 团队发布实用指南讲解 Claude Ship 的 PR 审查与守护用法', 'Addy Osmani', ''],
          ['11-24 00:00 · METR 解读 OpenAI 预训练损失加速：2026 年初以来下降速度约为此前 7 倍', 'METR：Blog', '']
        ]]
      ]
    },
    '2026-11-25': {
      dateLabel: '2026年11月25日 星期三',
      issueNo: '第 218 期',
      windowNote: '收录北京时间 11-24 08:00 至 11-25 08:00 的动态，每天 08:00 发布',
      metrics: [
        ['923', '个来源'],
        ['8', '件一手发布'],
        ['29', '条精选'],
        ['218', '期日报']
      ],
      headline: {
        title: 'Claude artifacts 可安装为 Mac 和 Windows 桌面应用（Install as app）',
        summary: 'Anthropic 在桌面端推出 beta 版 Install as app，无需打包签名或配置 API Key 即可将网页 artifact 安装为独立窗口桌面软件，底层更新自动同步。',
        meta: 'Anthropic · 一手 · 3 家同报',
        related: '相关：Anthropic 公测 Skills over MCP，按需加载技能减少上下文开销'
      },
      sections: [
        ['模型与工程', [
          ['OpenAI 联手思科开源 Linux 运行时安全工具 Shirudo（eBPF 无停机拦漏洞）', 'OpenAI / Cisco · 一手', '在内核层动态拦截高危系统调用，无需重启宿主服务。'],
          ['Cognition 基于 Kimi K3 纯强化学习训练发布 SWE-2.1 与 Lightning 高速版', 'Cognition · 一手', '面向仓库级长链路软件修复与低延迟终端交互。']
        ]],
        ['市场与行业', [
          ['Anthropic 上市不到一周跌破 83 美元发行价，收报 81.91 美元', 'Reuters / TechCrunch', '盘中最低触及 76 美元，较首日高点市值回撤近 2,000 亿美元。'],
          ['Tidal 宣布 12 月 9 日起全面封禁并下架纯 AI 生成曲目（96% 零播放）', 'TechCrunch / Ars Technica', '年底前预计清理超 2,700 万至 2,900 万首纯 AI 灌水音乐。']
        ]]
      ]
    }
  },
  models: [
    { rank: 1, name: 'Claude Fable 5.2', vendor: 'Anthropic', released: '2026-11-09', cov: '41 项 · 86%', cacheRmb: 1.34, inRmb: 53.41, outRmb: 267.03, score: 79.4, cn: false, oss: false, frontier: true },
    { rank: 2, name: 'Gemini 4 Neon', vendor: 'Google', released: '2026-11-18', cov: '34 项 · 74%', cacheRmb: 1.00, inRmb: 20.03, outRmb: 100.14, score: 77.5, cn: false, oss: false, frontier: true },
    { rank: 3, name: 'Gemini 4 Carbon', vendor: 'Google', released: '2026-10-28', cov: '32 项 · 66%', cacheRmb: 1.34, inRmb: 26.70, outRmb: 133.51, score: 76.9, cn: false, oss: false, frontier: false },
    { rank: 4, name: 'gpt-6.2-astra', vendor: 'OpenAI', released: '2026-11-17', cov: '35 项 · 71%', cacheRmb: 2.67, inRmb: 53.41, outRmb: 267.03, score: 75.0, cn: false, oss: false, frontier: false },
    { rank: 5, name: 'Claude Opus 5.5', vendor: 'Anthropic', released: '2026-09-22', cov: '50 项 · 100%', cacheRmb: 1.34, inRmb: 26.70, outRmb: 133.51, score: 74.8, cn: false, oss: false, frontier: false },
    { rank: 6, name: 'Gemini 4 Hydrogen', vendor: 'Google', released: '2026-11-12', cov: '27 项 · 60%', cacheRmb: 0.50, inRmb: 10.01, outRmb: 50.07, score: 73.5, cn: false, oss: false, frontier: true },
    { rank: 7, name: 'GPT-6 Astra', vendor: 'OpenAI', released: '2026-09-03', cov: '50 项 · 100%', cacheRmb: 6.68, inRmb: 66.76, outRmb: 333.79, score: 73.0, cn: false, oss: false, frontier: false },
    { rank: 9, name: 'gpt-6.2-sol', vendor: 'OpenAI', released: '2026-11-17', cov: '28 项 · 63%', cacheRmb: 0.67, inRmb: 13.35, outRmb: 66.76, score: 72.4, cn: false, oss: false, frontier: false },
    { rank: 10, name: 'Claude Sonnet 5.5', vendor: 'Anthropic', released: '2026-09-28', cov: '50 项 · 100%', cacheRmb: 0.67, inRmb: 13.35, outRmb: 66.76, score: 72.2, cn: false, oss: false, frontier: false },
    { rank: 15, name: 'GPT-6.1 Terra', vendor: 'OpenAI', released: '2026-10-26', cov: '33 项 · 74%', cacheRmb: 0.33, inRmb: 6.68, outRmb: 33.38, score: 68.8, cn: false, oss: false, frontier: true },
    { rank: 16, name: 'Qwen4 Max', vendor: 'Alibaba', released: '2026-11-16', cov: '32 项 · 69%', cacheRmb: 0.50, inRmb: 10.00, outRmb: 30.00, score: 68.6, cn: true, oss: false, frontier: false },
    { rank: 18, name: 'Kimi K3.1 Pro', vendor: 'Moonshot AI', released: '2026-10-23', cov: '38 项 · 80%', cacheRmb: 1.30, inRmb: 13.00, outRmb: 68.00, score: 67.9, cn: true, oss: true, frontier: false },
    { rank: 20, name: 'Hy4', vendor: 'Tencent', released: '2026-11-04', cov: '25 项 · 60%', cacheRmb: 0.30, inRmb: 6.00, outRmb: 18.00, score: 66.8, cn: true, oss: false, frontier: true },
    { rank: 22, name: 'Muse Ember', vendor: 'Meta', released: '2026-11-09', cov: '22 项 · 54%', cacheRmb: 0.03, inRmb: 0.67, outRmb: 3.34, score: 66.1, cn: false, oss: false, frontier: true },
    { rank: 23, name: 'DeepSeek V4.1 Flash 1017', vendor: 'DeepSeek', released: '2026-10-17', cov: '39 项 · 77%', cacheRmb: 0.02, inRmb: 1.00, outRmb: 4.00, score: 65.9, cn: true, oss: true, frontier: false },
    { rank: 27, name: 'GLM-5.3', vendor: 'Z.ai', released: '2026-08-18', cov: '46 项 · 94%', cacheRmb: 2.00, inRmb: 8.00, outRmb: 28.00, score: 63.7, cn: true, oss: true, frontier: false },
    { rank: 28, name: 'Claude Haiku 5.5', vendor: 'Anthropic', released: '2026-10-07', cov: '47 项 · 100%', cacheRmb: 0.07, inRmb: 0.67, outRmb: 3.34, score: 63.6, cn: false, oss: false, frontier: false },
    { rank: 32, name: 'MiMo-V2.6-Pro', vendor: 'Xiaomi', released: '2026-09-21', cov: '35 项 · 77%', cacheRmb: 0.03, inRmb: 3.00, outRmb: 6.00, score: 63.0, cn: true, oss: true, frontier: false },
    { rank: 37, name: 'Inkling 2 Small', vendor: 'Thinking Machines Lab', released: '2026-11-05', cov: '30 项 · 69%', cacheRmb: 0.20, inRmb: 2.00, outRmb: 6.68, score: 62.4, cn: false, oss: true, frontier: false },
    { rank: 49, name: 'GLM-5.3 Flash', vendor: 'Z.ai', released: '2026-08-26', cov: '43 项 · 86%', cacheRmb: 0.23, inRmb: 0.80, outRmb: 2.80, score: 59.4, cn: true, oss: true, frontier: true },
    { rank: 50, name: 'MiMo V 2.6 Flash', vendor: 'Xiaomi', released: '2026-09-21', cov: '29 项 · 63%', cacheRmb: 0.02, inRmb: 1.00, outRmb: 2.00, score: 59.3, cn: true, oss: true, frontier: true }
  ],
  topics: [
    { group: '系统容错与权限边界', book: '冯·诺依曼《不可靠部件构成的可靠有机体 (1952)》', issue: '2026-11-26', anchor: 'Anthropic Python→Rust 线上双跑回归校验（CPU -70%）' },
    { group: '系统容错与权限边界', book: '查尔斯·佩罗《正常事故：高耦合技术系统风险 (1984)》', issue: '2026-11-26', anchor: 'Google 470 项实验：模型 73% 察觉文件冲突而主动上报率为 0%' },
    { group: '系统容错与权限边界', book: '麦迪逊《联邦党人文集·第51篇 (1788)》', issue: '2026-11-25', anchor: 'Cairn 11 分钟挖穿 0-day vs 思科 eBPF 内核级外部护盾与插件分权' },
    { group: '软件工程与组织演进', book: '马歇尔·麦克卢汉《理解媒介：论人的延伸 (1964)》', issue: '2026-11-26', anchor: 'Opus 5.6 灰度实测《The Last Boring Slide》：4 句提示词直出 3D 交互演示消解静态幻灯片' },
    { group: '软件工程与组织演进', book: '约瑟夫·熊彼特《资本主义、社会主义与民主 (1942)》', issue: '2026-11-26', anchor: 'MIT × 微软 5,414 企实证：Copilot 致初级软件工程师招聘下降约 40%' },
    { group: '软件工程与组织演进', book: '弗雷德里克·布鲁克斯《人月神话：没有银弹 (1975)》', issue: '2026-11-25', anchor: '1,700 万行黎曼猜想 Lean 代码验证通过与人类可读性之争' },
    { group: '开源与算力基建', book: '伊丽莎白·爱森斯坦《作为变革动因的印刷机 (1979)》', issue: '2026-11-26', anchor: '杨立昆与阿莫迪开源监管论战、腾讯 Hy4 Flash 上云与 AIHOT 开源框架' },
    { group: '开源与算力基建', book: '查尔斯·巴贝奇《论机械与制造业经济 (1832)》', issue: '2026-11-23', anchor: '矩阵乘法指数紧界 9/4 与算力分工曲线' },
    { group: '资本估值与产业周期', book: '本杰明·格雷厄姆《证券分析：投票机与称重机 (1934)》', issue: '2026-11-25', anchor: 'Anthropic 上市首周跌破 83 美元发行价与算力商循环认购解构' },
    { group: '资本估值与产业周期', book: '威廉·莫里斯《工艺美术运动讲演录 (1888)》', issue: '2026-11-25', anchor: 'MAGI-2 每秒 0.5 元成本下探与 Tidal 清理 2,900 万首零播放纯 AI 曲目' },
    { group: '控制论与人机边界', book: '诺伯特·维纳《人有人的用处：控制论与社会 (1950)》', issue: '2026-11-26', anchor: '42 州总检察长介入阻止拍卖 Character.AI 2,100 万账户私密聊天记录' },
    { group: '控制论与人机边界', book: '纳西姆·塔勒布《反脆弱：杠铃策略 (2012)》', issue: '2026-11-25', anchor: '低成本免费推理额度探索与核心数据私有部署的双端配置' }
  ],
  resets: [
    {
      name: 'OpenAI Codex 额度重置监控',
      state: '当前没有等待生效的重置',
      metrics: [['18 次', '近 90 天额度重置'], ['11 次', '近 90 天发重置卡'], ['2 天', '通常间隔'], ['11月25日', '上次发重置卡']],
      note: '线索：11-26 02:10 Andrew 确认 Codex 短暂故障，02:18 恢复，目前尚未宣布额外重置。每 10 分钟巡检一次 Tibo 与 Andrew 公开动态。'
    },
    {
      name: 'Google Antigravity 额度重置（公告与到账核实）',
      state: '监控正常 · 最近完整核对 11-26 10:30',
      metrics: [['8 次', '近 90 天额度重置'], ['0 次', '近 90 天发重置卡'], ['11月24日', '上次全量重置'], ['Gemini', '适用范围']],
      note: '最近两次确认记录：11-24 04:16 Varun (@_mohansolo) 确认下发全量重置；11-21 17:18 重置所有人在 Antigravity 上的 Gemini 额度。'
    }
  ],
  freeTokens: [
    { name: '智谱 ZCode · GLM-5.4 + GLM-5.3-Flash', quota: '每日 300 万 + 500 万 Token（5 天体验）', cond: 'Start Plan 注册即开，无需绑卡', verified: '11-25 核实' },
    { name: '微信小程序 AI 成长计划（Hy4 + DeepSeek V4.1 Flash）', quota: '10 亿文本 Token + 6 个月云开发', cond: '微信公众平台小程序主体报名', verified: '11-25 核实' },
    { name: 'Telnyx Inference 开发者试用金', quota: '$25（折合 ¥167，约 2.7 亿 Flash Token）', cond: '邮箱注册免绑卡，用完即停不自动扣费', verified: '11-22 核实' },
    { name: 'WorkBuddy 客户端内置 Hy4 flash', quota: '每日固定限免额度', cond: '客户端模型选择器切换至 Hy4 flash', verified: '11-25 核实' },
    { name: '小米开放平台 MiMo V2.5 TTS', quota: '100 次请求 / 分钟免费', cond: '开放平台常规 API Key 直接调用', verified: '11-24 核实' },
    { name: 'Qoder 桌面端 HungerG 高思考强度', quota: '11 月 30 日前不限积分调用', cond: '零积分账户每日自动恢复调用上限', verified: '11-25 核实' }
  ]
};

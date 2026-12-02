# Claude Readiness MCP 0.2.0

本地 stdio MCP，接到自己的 Codex、Claude Code 或 Claude 桌面端。无需 API Key，不提供远程 MCP URL，不上传报告。

## 接入

- 通用包：解压后保留整个目录。需要 Node.js 20+；先运行 `node /完整路径/server.cjs --version`，应输出 `0.2.0`。
- Codex：`codex mcp add claude-readiness -- node /完整路径/server.cjs`
- Claude Code：`claude mcp add --transport stdio --scope user claude-readiness -- node /完整路径/server.cjs`
- 若路径含空格，请按终端规则引用。GUI找不到Node时使用Node可执行文件的完整路径。
- Claude桌面端：安装提供的 `.mcpb` 自定义本地扩展。进入设置中的 Desktop app / Extensions，在 Advanced settings 中 Install Extension。自行查看和确认权限；组织策略可能禁止自定义扩展。
- 通用JSON配置：`{"mcpServers":{"claude-readiness":{"command":"node","args":["/完整路径/server.cjs"]}}}`。先备份并合并，不能覆盖已有服务器配置。桌面扩展是优先方式。

添加后新建对话，确认能列出 `start_check` 等工具。未在本人的Codex/Claude全局配置中自动注册，安装与授权由用户决定。

## 使用

说：“请用 claude-readiness MCP 检查我的 Claude 使用就绪情况。先问我要检查网页、桌面端还是Claude Code。能查的自动查，其他只问必要问题，不知道的保留未知。未经我确认不发起模型请求。最后保存完整18项报告，并给我下一步。”

顺序：start_check → get_next_step → 按返回动作检查或每次询问一个事实 → get_report → 按用户要求 write_report。关键路径只核对账号提示、实际回复与使用资格；完整问题按需展开。明确停用或要求验证时直接生成报告。工具未知时应保留待验证，不能自行编造确认。允许先生成未完成报告。

## 工具与访问范围

- start_check：只在本进程创建检查会话。MCP重新启动后会话不保留，可重新开始。不会继承其它账号的证据。
- check_client：读取运行平台和Node版本；Claude Code执行`claude --version`；桌面端仅查看常见应用目录是否存在。不读取账号、Keychain、项目、浏览器资料或代理配置。
- check_connection：调用系统已有curl，对https://claude.ai/和https://api.anthropic.com/做三轮无凭据HEAD请求；不带Cookie/Token，不读取curl配置，不返回IP或原始错误。环境中的现有代理可能影响探针，但不修改设置。HTTP 401/403不是实际回复。
- get_questions / record_answers：只记录必要的枚举答案，来源始终为“本人确认”，不收自由文本或个人资料。
- probe_claude_code_reply：仅在用户明确同意后，使用现有Claude Code额度请求一次随机验证文本。可能消耗已有套餐/API额度，每次检查会话最多尝试一次，不自动重试。要求CLI支持safe-mode、禁用工具/自定义MCP、无会话持久化；不支持就保留未知。不自动登录、更新、安装、认证、充值或付款，不返回/保存原始回复。本工具不适用于网页/桌面端。
- get_report：完整18项，实测/本人确认/未知分开。
- write_report：仅写入本机`~/.claude-readiness/reports/`下新的Markdown和JSON，不覆盖旧文件；可用`CLAUDE_READINESS_REPORT_DIR`设置自有报告目录。不上传。
- Resource：readiness://standards。Prompt：check-claude。

curl的执行路径不一定等于Claude实际路径，所以第4项自动结果只会是有限范围证据，不证明出口一致或地区资格。没有自动长期监控；第18项不因反复HTTP请求而通过。未公开的积分、加分、斩杀线等不能由MCP验证。

## 隐私与边界

报告留在本机；与助手的对话仍受所用模型服务的数据政策约束。报告包含工具版本、时间和枚举检查结果，不应包含邮箱、账号标识、IP、卡号、密钥或原始配置。分享报告前自行查看。没有官方风控分，也不能承诺不封号。

## 验证与已知限制

通过标准MCP TypeScript SDK进行stdio握手、工具发现、资源读取、提示词和完整报告调用测试；通过官方MCPB格式校验。工具逻辑用隔离测试验证。没有通过测试替用户购买套餐，也没有把模拟模型回复写成用户实际验收结果。Windows/Linux未做完整桌面端实机测试；安装检查未命中应保留未知。

卸载：Codex使用`codex mcp remove claude-readiness`；Claude Code使用`claude mcp remove claude-readiness`；Claude桌面端在扩展管理中移除。移除接入不会删除本机报告。

## 开发

源码包含依赖锁定文件。Node.js 20+，`npm ci`，`npm test`，`npm run build`。构建zip另需Python3。发布包是离线bundle，运行时不需要npm安装依赖。

## 0.2.0
新增 get_next_step 与 record_account_status。账号提示为本人确认；停用和待验证账号阻止自动回复探针。报告先给 priorityAction，再列18项。网页交互演示不是MCP实测记录。

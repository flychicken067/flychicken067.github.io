export const CLIENTS={web:'Claude 网页',desktop:'Claude 桌面端',code:'Claude Code'};
export const labels={pass:'已确认',partial:'仍需处理',fail:'遇到阻断',pending:'待验证',unknown:'依据不足',na:'本次不适用'};
const options=(...xs)=>xs.map(([value,label,status,next])=>({value,label,status,next}));
export const questions=[
{id:2,step:1,title:'登录用的邮箱由你本人长期掌控吗？',help:'只确认归属，不用填写邮箱。若不知道注册时的网络环境，下面如实选择。',options:options(['yes','邮箱归我，注册环境也有记录','pass','保留注册记录，不必公开邮箱或网络地址。'],['part','邮箱归我，但注册环境记不清了','partial','后续从当前使用环境开始记录，不补造历史。'],['no','邮箱不由我掌控','fail','先确认账号归属和找回方式，再继续使用。'],['unknown','不清楚','pending','先检查自己能否收取该邮箱的账号邮件。'])},
{id:5,step:1,title:'这是你自己注册、使用的账号吗？',help:'新账号可以选择第一项；不需要为了测试寻找“老号”。',options:options(['yes','是，账号来源和历史清楚','pass','保留真实使用记录即可。'],['no','购买、借用或与别人共用','partial','先处理账号归属，避免把别人的状态当成自己的。'],['unknown','暂时不清楚','pending','核对账号邮件和创建记录。'])},
{id:12,step:1,title:'现在登录的是你打算测试的那个账号吗？',help:'在本次选择的客户端中打开账号菜单，自己看一眼。无需在此填写账号名称。',options:options(['yes','已查看，确实是目标账号','pass','本次结果只对应这个客户端和账号。'],['no','看到了另一个账号','fail','先在对应客户端切回目标账号，再重测。'],['unknown','还没查看或找不到','pending','打开客户端账号菜单；找不到时保留待验证。'])},
{id:13,step:2,title:'你选的客户端能正常打开吗？',help:'使用官方网页或官方安装包。网页能打开，不代表桌面端和命令行也能用。',options:options(['yes','能打开，来源和系统支持也已核对','pass','继续测试一次实际回复。'],['part','能打开，但没有核对来源或系统支持','partial','到官方帮助中心核对当前客户端。'],['no','打不开或启动报错','fail','记录屏幕上的错误，先解决启动问题。'],['unknown','还没试','pending','先打开本次选择的客户端。'])},
{id:16,step:2,title:'发一个简单问题，能收到正常回答吗？',help:'打开所选客户端，发送下面的问题。不需要充值或调用 API；按现有套餐正常使用即可。',options:options(['yes','刚刚收到了正常回答','pass','说明本次回复成功，不代表以后或其他客户端都可用。'],['no','发送失败或一直没有回复','fail','先看是否有网络、配额或账号提示，不连续重试。'],['unknown','暂时没有测试','pending','有空时完成一次最小正常请求，再更新结果。'])},
{id:3,step:2,title:'账号有没有提示你完成身份验证？',help:'这里只记录你看到的提示；身份资料只能由本人在官方页面提交。',options:options(['none','当前没有看到验证提示','partial','仅能确认当前没有提示，未来是否要求验证仍未知。'],['done','有提示，已由本人按官方流程完成','pass','继续以实际回复结果为准。'],['blocked','有提示，尚未完成','fail','先在官方页面处理验证；此页不代办。'],['unknown','没有查看','pending','查看账号中的明确提示，不猜测隐藏分数。'])},
{id:6,step:3,title:'正常工作时，有没有出现用量限制？',help:'不要为了测试批量发消息。仅回顾你已经发生的正常使用。',options:options(['yes','已有正常使用记录，没有限制提示','pass','这只是已观察期间的状态，继续正常使用。'],['limit','提示用量已满或请求过快','partial','按提示等待额度恢复，避免盲目重试。'],['new','刚开始用，尚无记录','pending','使用一段时间后回来补充，新账号不因此失败。'],['unknown','不清楚','pending','下次出现提示时记录时间和原始内容。'])},
{id:8,step:3,title:'最近有没有频繁换登录环境，或出现不认识的登录？',help:'只回顾已知记录，不需要查 IP，也不要为测试切换网络。',options:options(['clear','查看过记录，没有异常变更','partial','登录记录已核对；实际连接是否一致仍看连接检查。'],['changes','经常换环境，或有不明登录','partial','先确认登录归属，停止无目的地反复切换。'],['unknown','没有可查看的记录','pending','不猜测，先从今天开始记录正常使用。'])},
{id:7,step:4,title:'账号资料是否真实，设备是否保持正常设置？',help:'不需要为测试修改时区、语言或身份资料。',options:options(['yes','资料真实，没有为规避要求伪装设置','pass','如实使用；地区资格在下一题单独确认。'],['no','资料或设置存在需要核实的地方','partial','核对真实资料和官方要求，不编造信息。'],['unknown','不确定','pending','先查看本人资料和设备设置。'])},
{id:14,step:4,title:'你核对过官方支持地区和使用要求吗？',help:'不填写国籍或位置。网络能连上，不等于满足服务资格。',options:options(['yes','核对过，我符合要求并按政策使用','pass','这是本人确认，网站未独立验证资格。'],['no','已知不符合，或账号明确提示不支持','fail','先按官方支持范围处理，网络检查不能解决资格问题。'],['unknown','尚未核对','pending','通过下方官方帮助中心核对支持范围和政策。'])},
{id:10,step:5,title:'付款资格和账单资料核对好了吗？',help:'仅在确有订阅需求时检查。不要输入卡号、账单地址或身份资料。',options:options(['yes','付款方式受支持、本人获授权，资料真实','pass','此结果不等于实际扣款成功。'],['no','支付失败，或资格仍有疑问','partial','查看官方支付说明和发卡方规则；不要反复尝试。'],['unknown','还没核对','pending','需要订阅时再核对，不为自测充值。'])},
{id:17,step:5,title:'套餐价格、续费和页面提示都看清楚了吗？',help:'按实际需求选套餐，测试不要求你升级；套餐等级不换算成风险分。',options:options(['yes','已核对价格、续费及实际验证提示','pass','最终付款与身份验证由本人在官方页面完成。'],['no','还有费用或验证提示不清楚','partial','先看清费用和提示，再决定是否订阅。'],['unknown','还没核对','pending','需要升级时再检查。'])},
{id:18,step:7,title:'在不同时间、重启后，仍然能收到回复吗？',help:'不必现在等一天。今天可以先完成流程，以后回来补记录。',options:options(['yes','不同时间和重启后都试过，均能回复','partial','使用持续性由本人确认；是否同一连接仍需助手记录。'],['no','后来出现连接或回复失败','partial','记录失败时间和提示，与成功时作比较。'],['unknown','今天刚测，尚无跨时段记录','pending','下次正常使用、重启后再试一次，不把一次成功当作长期稳定。'])}
];
export function resultFor(q,state){const a=q.options.find(x=>x.value===state.responses?.[q.id]);return a?{status:a.status,evidence:a.label,next:a.next,source:'本人回答'}:{status:'pending',evidence:'尚未回答',next:q.options.find(x=>x.value==='unknown')?.next||'按页面提示完成核对。',source:'尚未核对'};}
const isBoolOrNull=x=>x===null||typeof x==='boolean';
export function validateImport(data,client,now=Date.now()){
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error('请选择检查助手导出的 JSON 文件。');
 const allowed=['schema','client','checkedAt','network','health','reply','continuity'];if(Object.keys(data).some(k=>!allowed.includes(k)))throw Error('文件包含不支持的字段。请按检查模板只返回脱敏结果。');
 if(data.schema!=='claude-readiness-check/v1'||data.client!==client)throw Error('文件格式或客户端不匹配。请用当前选择的客户端重新检查。');
 const time=Date.parse(data.checkedAt);if(!Number.isFinite(time)||time>now+300000||time<now-7*86400000)throw Error('检查时间无效或已超过7天，请重新检查。');
 const clean={schema:data.schema,client,checkedAt:new Date(time).toISOString()};
 const groups={network:{rounds:'int',successes:'int',sameExit:'bool',expectedExitConfirmed:'bool',targetCoverageConfirmed:'bool'},health:{supportedClientConfirmed:'bool',launchOk:'bool'},reply:{actualReplyReceived:'bool'},continuity:{samples:'int',spanHours:'hours',restartRetested:'bool',allSucceeded:'bool',sameExit:'bool'}};
 for(const [name,fields] of Object.entries(groups)){const value=data[name];if(value===undefined||value===null)continue;if(typeof value!=='object'||Array.isArray(value)||Object.keys(value).some(k=>!Object.hasOwn(fields,k)))throw Error('检查字段不符合模板。请勿导入原始日志或个人资料。');clean[name]={};for(const [key,type] of Object.entries(fields)){const x=value[key]??null;if(type==='bool'?!isBoolOrNull(x):x!==null&&(!Number.isFinite(x)||x<0||x>10000||(type==='int'&&!Number.isInteger(x))))throw Error('检查数值格式不正确。');clean[name][key]=x;}}
 if(clean.network?.successes>clean.network?.rounds)throw Error('成功次数不能超过检查次数。');return clean;
}
export function buildResults(state,now=Date.now()){
 const results={};for(const q of questions)results[q.id]=resultFor(q,state);
 for(const id of [1,9,11,15])results[id]={status:'unknown',source:'规则依据',evidence:'本清单未提供可核实的官方评分依据，不要求用户自证。',next:'不要为了所谓加分充值、堆记忆或更换设备。'};
 results[4]={status:'pending',source:'尚未核对',evidence:'网页无法读取你连接 Claude 时的真实出口。',next:'可复制只读检查任务给本机助手；没有助手也可先完成其他步骤。'};
 if(state.payment!=='yes')for(const id of [10,17])results[id]={status:state.payment==='no'?'na':'pending',source:'本人回答',evidence:state.payment==='no'?'本次不准备订阅或升级':'尚未决定是否付费',next:'以后需要付费时再核对。'};
 const imported=state.imported;
 if(imported){let d;try{d=validateImport(imported,state.client,now);}catch{results[4].next='已保存的助手记录过期或无效，请重新检查；未自动判通过。';return results;}
 const set=(id,status,evidence,next)=>{results[id]={status,evidence,next,source:'助手记录（未独立核验）',at:d.checkedAt};};const n=d.network;
 if(n){const ready=n.rounds>=3&&n.successes===n.rounds&&n.sameExit===true&&n.expectedExitConfirmed===true&&n.targetCoverageConfirmed===true;const failed=n.rounds>0&&n.successes<n.rounds;set(4,ready?'pass':failed?'fail':'pending',`完成 ${n.rounds??'未知'} 轮，成功 ${n.successes??'未知'} 轮；仅适用于记录中的范围。`,ready?'此记录不证明地区资格或未来稳定性。':'请让助手补齐三轮、目标覆盖和预期出口核对，不自行猜测。');}
 const h=d.health;if(h)set(13,h.launchOk===false?'fail':h.launchOk===true&&h.supportedClientConfirmed===true?'pass':'pending','助手返回了客户端启动与支持范围检查。','如有启动错误，先处理客户端问题。');
 if(d.reply)set(16,d.reply.actualReplyReceived===true?'pass':d.reply.actualReplyReceived===false?'fail':'pending','助手记录了是否收到实际回复。',d.reply.actualReplyReceived===true?'本次回复不代表其他客户端也可用。':'请在目标客户端发一个简单问题，确认实际收到回答；不要用HTTP连通替代。');
 const c=d.continuity;if(c)set(18,c.samples>=2&&c.spanHours>=24&&c.restartRetested===true&&c.allSucceeded===true&&c.sameExit===true?'pass':c.allSucceeded===false?'partial':'pending',`覆盖 ${c.spanHours??'未知'} 小时、${c.samples??'未知'} 次采样。`,'24小时是本清单的观察口径，不是官方保证。');
 }
 return results;
}
export function headline(results){if(Object.values(results).some(x=>x.status==='fail'))return '有阻断项，先处理再继续';if(results[16].status==='pass')return '本次能收到回复，其他条件见下方';return '还不能确认实际可用，先试一次回复';}
export function nextActions(results){const priority=[12,13,3,14,16,2,4,18,6,8,7,5,10,17];return priority.filter(id=>['fail','partial','pending'].includes(results[id].status)).map(id=>({id,...results[id]})).sort((a,b)=>({fail:0,partial:1,pending:2}[a.status]-{fail:0,partial:1,pending:2}[b.status]));}
export function createAssistantTask(client){return `请为我做 Claude 使用就绪的只读检查。客户端：${CLIENTS[client]}（client=${client}）。不要修改网络、节点、代理、TUN、系统设置，不注册、不认证、不付款。不读取密码、令牌、邮箱、原始账号目录或私密配置。仅使用已有授权的诊断能力；没有权限或没有工具的项目填 null，不安装新工具。最小真实回复测试可能消耗现有额度，执行前先让我确认；不要新增订阅或付费。不要把本提示、JSON示例、你自己收到的回复或HTTP连通当成目标Claude账号的真实回复。\n检查：network需核对目标Claude主站及所需辅助服务实际流量的最终出口，至少3轮，并核对是否与我已确认的预期出口一致；无法看到目标流量或不知道预期则填null。health只针对指定客户端。continuity只使用已授权的历史记录，不等待、不重启设备，未覆盖24小时或重启条件如实填null。\n请只生成下面结构的JSON文件（不要执行示例）。checkedAt填写实际检查时间的ISO字符串；不要填示例时间。未知数值、布尔值一律null；不包含IP、路径、邮箱、账号标识、密钥、配置、原始日志或任何附加字段。\n${JSON.stringify({schema:'claude-readiness-check/v1',client,checkedAt:'实际检查时间（ISO 8601）',network:{rounds:null,successes:null,sameExit:null,expectedExitConfirmed:null,targetCoverageConfirmed:null},health:{supportedClientConfirmed:null,launchOk:null},reply:{actualReplyReceived:null},continuity:{samples:null,spanHours:null,restartRetested:null,allSucceeded:null,sameExit:null}},null,2)}\n把结果保存为 claude-check.json，先让我查看，再由我在自测网页导入。此记录不构成平台资格认证或未来可用性保证。`;}

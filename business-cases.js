import {businessCases} from './business-cases-data.js';
const n=(tag,text,cls)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;};
export function mountBusinessCases(container){
 const head=n('header',undefined,'casebook-head');head.append(n('small','企业公开案例 · 外部资料'),n('h1','看看 AI 在具体生意里做了什么'),n('p','10 个新增案例，加上萝卜快跑与多邻国。每项保留数据口径，不给整家公司贴 AI 原生标签。'));container.append(head);
 const filters=n('nav',undefined,'casebook-filters');filters.setAttribute('aria-label','案例数据类型');const grid=n('div',undefined,'casebook-grid');container.append(filters,grid);let active='全部';
 const options=['全部','实际改善','测试结果','处理速度','使用表现','内部归因','运营规模','发布预期','效果待核实'];
 for(const label of options){const b=n('button',label);b.type='button';b.onclick=()=>{active=label;render();};filters.append(b);}
 function render(){filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===active)));grid.replaceChildren();
 for(const c of businessCases.filter(c=>active==='全部'||c.kind===active)){
 const card=n('article',undefined,'business-case');card.id='case-'+c.id;const brand=n('div',undefined,'case-brand'),logo=n('img');logo.src=c.logo;logo.alt=c.name+' Logo';logo.width=110;logo.height=44;logo.loading='eager';brand.append(logo,n('span',c.kind,'case-kind'));card.append(brand,n('h2',c.name),n('p',c.task,'case-task'),n('strong',c.metric,'case-metric'),n('small',c.period,'case-period'),n('p',c.description,'case-description'));
 const detail=n('details'),summary=n('summary','查看口径与来源'),source=n('a','数据原始来源 ↗'),logoSource=n('a','Logo 来源 ↗');source.href=c.source;logoSource.href=c.logoSource;for(const a of [source,logoSource]){a.target='_blank';a.rel='noopener noreferrer';}detail.append(summary,n('p',c.limit),source,logoSource);card.append(detail);grid.append(card);
 }}render();container.append(n('p','案例与品牌标识仅用于识别及说明，不代表相关企业参与或认可本站。数据来自企业公开资料；案例解释不是曾鸣原话。','casebook-foot'));
}

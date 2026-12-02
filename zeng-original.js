/**
 * [INPUT]: 依赖 ./business-cases.js、./zeng-original-data.js、./zeng-context-data.js、./original-reader-utils.js 与 ./original-share.js
 * [OUTPUT]: 导出 mountOriginalMap()，渲染曾鸣原文分组检索、上下文展开、企业案例切换与分享卡弹窗
 * [POS]: public/ 下的曾鸣原文地图核心阅读器组件，同时服务根首页 /、/ai-map/ 与工作台简报视图
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */
import {mountBusinessCases} from './business-cases.js';
import {originalMap,originalMarkdown} from './zeng-original-data.js';
import {originalContexts} from './zeng-context-data.js';
import {searchOriginal,passageURL} from './original-reader-utils.js';
import {makeQuoteCard} from './original-share.js';
const n=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
function authorLine(){const row=n('div',undefined,'original-author'),img=n('img'),info=n('div'),credit=n('a','图片：长江商学院公开专访 ↗');img.src='/zeng-ming.jpg';img.alt='曾鸣';img.width=48;img.height=48;credit.href='https://m.thepaper.cn/baijiahao_21072666';credit.target='_blank';credit.rel='noopener noreferrer';info.append(n('strong','曾鸣'),n('span','2026公开课「看十年」 · 原文节选'),credit);row.append(img,info);return row;}
export function mountOriginalMap(container,{heading=true,syncHash=false}={}){
 let group=originalMap.groups[0],passage=group.cards[0].id;
 const params=new URLSearchParams(location.hash.slice(1));
 if(syncHash){group=originalMap.groups.find(g=>g.id===params.get('article'))||group;passage=group.cards.some(c=>c.id===params.get('passage'))?params.get('passage'):group.cards[0].id;}
 let quoteIndex=Math.max(0,Number(params.get('quote'))||0);
 const root=n('div',undefined,'original-map');container.replaceChildren(root);
 const reading=n('section'),cases=n('section',undefined,'casebook'),switcher=n('nav',undefined,'briefing-switch');switcher.setAttribute('aria-label','阅读与案例');const readButton=n('button','曾鸣原文'),caseButton=n('button','企业案例 · 12');readButton.type=caseButton.type='button';switcher.append(readButton,caseButton);root.append(switcher,reading,cases);mountBusinessCases(cases);let caseView=params.get('view')==='cases',initialSync=true;
 function currentBasePath(){return location.pathname.startsWith('/ai-map')?'/ai-map/':'/';}
 function setView(showCases,userTriggered=false){caseView=showCases;reading.hidden=showCases;cases.hidden=!showCases;readButton.setAttribute('aria-pressed',String(!showCases));caseButton.setAttribute('aria-pressed',String(showCases));if(syncHash&&(userTriggered||location.hash)){if(showCases)history.replaceState(null,'',new URL(currentBasePath()+'#view=cases',location.origin));else history.replaceState(null,'',localUrl());}}
 readButton.onclick=()=>setView(false,true);caseButton.onclick=()=>setView(true,true);
 
 if(heading){const h=n('header',undefined,'original-heading');h.append(n('small','原文地图'),n('h1',originalMap.headline),authorLine());reading.append(h);}
 reading.append(n('p','仅展示原文节选与章节位置。无企业定位、评分、自动建议或外部材料。','original-note'));
 if(params.has('m'))reading.append(n('p','旧版自查结果已停止展示。本页不再解释旧状态码。','original-legacy'));
 const nav=n('nav',undefined,'original-nav');nav.setAttribute('aria-label','原文主题');const body=n('div',undefined,'original-body');const tools=n('div',undefined,'original-tools'),status=n('p','','original-status');status.setAttribute('role','status');
 const copy=n('button','复制本节链接'),download=n('button','下载原文节选'),input=n('input');input.readOnly=true;input.hidden=true;input.setAttribute('aria-label','原文章节链接');
 const source=n('a','阅读完整原文 ↗');source.href=originalMap.sources[0].url;source.target='_blank';source.rel='noopener noreferrer';tools.append(copy,download,source,input);
 const search=n('section',undefined,'original-search'),label=n('label','搜索原句'),field=n('input'),results=n('div',undefined,'original-results');field.type='search';field.placeholder='搜索原句，如 Agent、组织、战略';field.id='original-search-field';label.htmlFor=field.id;field.setAttribute('aria-controls','original-search-results');results.id='original-search-results';results.setAttribute('aria-live','polite');const hint=n('p','只检索本页收录的原文节选，不生成回答。','original-search-hint');search.append(label,field,hint,results);
 field.oninput=()=>{results.replaceChildren();const query=field.value.trim();if(!query)return;const matches=searchOriginal(query);results.append(n('p',matches.length+' 处原句'));for(const item of matches){const b=n('button',undefined,'original-result');b.type='button';b.append(n('small',item.card.section),n('span',item.quote));b.onclick=()=>{group=item.group;passage=item.card.id;quoteIndex=item.index;render(true);document.getElementById('quote-'+passage+'-'+quoteIndex)?.scrollIntoView({behavior:'smooth',block:'center'});};results.append(b);}if(!matches.length)results.append(n('p','未找到原句。可以换一个词，例如“行动”或“反馈”。'));};
 reading.append(search,nav,body,tools,status);
 const dialog=n('dialog',undefined,'original-share-dialog'),dialogTitle=n('h2','原句分享卡'),close=n('button','关闭'),preview=n('img'),save=n('a','下载 PNG 图片'),shareState=n('p');dialogTitle.id='quote-card-title';dialog.setAttribute('aria-labelledby',dialogTitle.id);close.type='button';close.onclick=()=>dialog.close();preview.alt='曾鸣原句分享卡预览';save.className='original-save';save.download='曾鸣-原句分享卡.png';save.hidden=true;dialog.append(close,dialogTitle,preview,save,shareState);reading.append(dialog);let blobURL;
 dialog.addEventListener('close',()=>{if(blobURL)URL.revokeObjectURL(blobURL);blobURL=undefined;preview.removeAttribute('src');});
 async function shareQuote(card,index,button){button.disabled=true;button.textContent='正在生成…';shareState.textContent='';save.hidden=true;try{const result=await makeQuoteCard(group,card,index);if(blobURL)URL.revokeObjectURL(blobURL);blobURL=URL.createObjectURL(result.blob);preview.src=blobURL;save.href=blobURL;save.hidden=false;shareState.textContent='扫码回到本条原句。图片保留原句全文与出处。';dialog.showModal();}catch(error){status.textContent=error.message+'。可先复制本节链接。';}finally{button.disabled=false;button.textContent='生成分享卡';}}
 
 for(const g of originalMap.groups){const button=n('button',g.title);button.type='button';button.dataset.group=g.id;button.onclick=()=>{group=g;passage=g.cards[0].id;quoteIndex=0;render(true);};nav.append(button);}
 function url(){return passageURL(location.origin,group,group.cards.find(c=>c.id===passage)||group.cards[0],quoteIndex);}
 function localUrl(){const card=group.cards.find(c=>c.id===passage)||group.cards[0];const u=new URL(currentBasePath(),location.origin);u.hash=new URLSearchParams({article:group.id,passage:card.id,quote:String(quoteIndex)});return u.href;}
 function render(userTriggered=false){nav.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===group.id)));body.replaceChildren();status.textContent='';input.hidden=true;
  if(group.id==='time'){const timeline=n('div',undefined,'original-timeline');timeline.setAttribute('aria-label','原文时间表述');for(const card of group.cards){const button=n('button',card.title);button.type='button';button.setAttribute('aria-pressed',String(passage===card.id));button.onclick=()=>{passage=card.id;quoteIndex=0;render(true);};timeline.append(button);}body.append(timeline);}
  const cards=group.id==='time'?group.cards.filter(c=>c.id===passage):group.cards;
  for(const card of cards){const article=n('article',undefined,'original-passage');article.id='passage-'+card.id;article.append(n('small','原文章节：'+card.section),n('h2',card.title));const quote=n('blockquote');card.quotes.forEach((text,index)=>{const row=n('div',undefined,'original-quote-row'),p=n('p',text),share=n('button','生成分享卡');p.id='quote-'+card.id+'-'+index;share.type='button';share.className='original-quote-share';share.onclick=()=>{passage=card.id;quoteIndex=index;if(syncHash)history.replaceState(null,'',localUrl());shareQuote(card,index,share);};if(card.id===passage&&index===quoteIndex)p.className='original-selected-quote';row.append(p,share);quote.append(row);});article.append(quote);const context=n('details',undefined,'original-context');context.append(n('summary','展开原文上下文'));const contextBody=n('div');for(const text of originalContexts[card.id]||[])contextBody.append(n('p',text));context.append(contextBody,n('small','连续原文段落 · 含前后相邻段落'));article.append(context);body.append(article);}
  if(syncHash&&(userTriggered||(!initialSync&&location.hash)))history.replaceState(null,'',localUrl());
  initialSync=false;
 }
 copy.type='button';copy.onclick=async()=>{input.hidden=false;input.value=localUrl();try{await navigator.clipboard.writeText(input.value);status.textContent='已复制本节链接，也可从链接框手动复制。';}catch{input.select();status.textContent='请手动复制链接框内容。';}};
 download.type='button';download.onclick=()=>{const url=URL.createObjectURL(new Blob([originalMarkdown()],{type:'text/markdown;charset=utf-8'})),a=n('a');a.href=url;a.download='曾鸣-当下像极了1993-原文节选.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='已生成原文节选文件。';};
 render();setView(caseView);if(!caseView&&syncHash&&params.has('passage'))requestAnimationFrame(()=>{document.getElementById('quote-'+passage+'-'+quoteIndex)?.scrollIntoView({block:'center'});});return ()=>{if(blobURL)URL.revokeObjectURL(blobURL);root.remove();};
}

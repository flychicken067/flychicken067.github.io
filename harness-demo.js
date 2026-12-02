const $=id=>document.getElementById(id);
let fileText='',currentText='',currentHTML='',attempt=0,controller,lastDuration='0';
const esc=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h7l3 3v9H3zM10 2v4h3M5 8h6M5 11h5"/></svg>';
const steps='<div class="steps"><div class="step">'+icon+'<span>读取资料 · 示例项目清单</span></div><div class="step">'+icon+'<span>整理结果 · 按项目列出状态</span></div></div>';
function stamp(){const date=new Date();$('answer-time').textContent=date.toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false});$('answer-time').dateTime=date.toISOString();}
function answer(text,html){currentText=text;currentHTML=html;$('answer-content').innerHTML=html;}
function table(text){const rows=text.trim().split(/\r?\n/).map(row=>row.split(','));return '<div class="table-scroll"><table><thead><tr>'+rows[0].map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.slice(1).map(row=>'<tr>'+row.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';}
async function load(signal){const response=await fetch('/harness-projects.csv',{signal,cache:'no-store'});if(!response.ok)throw new Error('file unavailable');fileText=await response.text();$('file-size').textContent=new Blob([fileText]).size+' 字节';}
function completed(seconds){lastDuration=seconds;$('process').innerHTML=`<details><summary>用时 ${seconds} 秒</summary><details><summary>读取了资料，整理了结果</summary>${steps}</details></details>`;answer(fileText.trim(),table(fileText));$('answer-content').insertAdjacentHTML('beforeend','<p class="source"><a href="/harness-projects.csv">来源：示例项目清单</a></p>');$('file-card').hidden=false;stamp();}
function state(name){controller?.abort();$('demo-status').textContent='';$('file-card').hidden=true;$('copy-answer').disabled=false;$('process').innerHTML='';['good','bad'].forEach(id=>$(id).setAttribute('aria-pressed','false'));
if(name==='done'){completed(lastDuration);$('demo-status').textContent='已读取示例文件。';}
if(name==='direct'){answer('答案优先，过程可查，文件就地预览。','<p>答案优先，过程可查，文件就地预览。</p>');stamp();}
if(name==='running'){$('process').innerHTML='<div class="process-state">正在处理，用时 0 秒 · 状态示例</div><div class="step">'+icon+'<span>正在读取资料 · 示例项目清单</span></div>';answer('','<p class="muted">处理中状态预览。</p>');$('copy-answer').disabled=true;$('answer-time').textContent='';}
if(name==='stopped'){$('process').innerHTML='<details><summary>已停止 · 用时 0 秒 · 状态示例</summary>'+steps+'</details>';answer('已保留读取到的项目清单。','<p>已保留读取到的项目清单。</p>');stamp();}
if(name==='error'){$('process').innerHTML='<details><summary>处理失败 · 用时 0 秒 · 状态示例</summary>'+steps+'</details>';answer('文件读取失败，可以重新生成。','<p>文件读取失败，可以重新生成。</p>');stamp();}
if(name==='question'){answer('你想查看哪一部分？','<div class="question"><p>你想查看哪一部分？</p><button data-choice="done">项目表格</button><button data-choice="direct">设计说明</button></div>');$('answer-content').querySelectorAll('[data-choice]').forEach(button=>button.onclick=()=>{$('scenario').value=button.dataset.choice;state(button.dataset.choice);});stamp();}}
$('scenario').onchange=()=>state($('scenario').value);
$('preview-open').onclick=()=>{$('preview-grid').innerHTML=table(fileText);$('file-preview').showModal();};
$('preview-close').onclick=()=>$('file-preview').close();
$('file-preview').addEventListener('close',()=>$('preview-open').focus());
$('copy-answer').onclick=async()=>{try{const clean=currentHTML.replace(/<div class="table-scroll">|<\/div>/g,'');if(navigator.clipboard.write && window.ClipboardItem){await navigator.clipboard.write([new ClipboardItem({'text/plain':new Blob([currentText],{type:'text/plain'}),'text/html':new Blob([clean],{type:'text/html'})})]);}else{await navigator.clipboard.writeText(currentText);}$('demo-status').textContent='已复制';}catch{$('demo-status').textContent='复制未完成，请选择正文复制。';}};
$('regenerate').onclick=async()=>{controller?.abort();controller=new AbortController();const active=controller,started=performance.now();$('process').innerHTML='<div class="process-state">正在处理，用时 0 秒</div><div class="step">'+icon+'<span>正在读取资料 · 示例项目清单</span></div>';$('regenerate').disabled=true;try{await load(active.signal);completed(((performance.now()-started)/1000).toFixed(2));$('scenario').value='done';$('demo-status').textContent=`已重新读取示例文件 · 第 ${++attempt} 次。未调用模型。`;}catch(error){if(error.name!=='AbortError'){state('error');$('demo-status').textContent='示例文件未能读取，请重试。';}}finally{$('regenerate').disabled=false;}};
['good','bad'].forEach(id=>$(id).onclick=()=>{const selected=$(id).getAttribute('aria-pressed')!=='true';['good','bad'].forEach(other=>$(other).setAttribute('aria-pressed',String(other===id && selected)));$('demo-status').textContent=selected?'已选择，仅保留在当前页面。':'已取消反馈。';});
$('theme').onclick=()=>{const dark=document.body.dataset.theme!=='dark';document.body.dataset.theme=dark?'dark':'light';$('theme').textContent=dark?'浅色':'深色';$('theme').setAttribute('aria-label',dark?'切换浅色':'切换深色');};
const started=performance.now();load().then(()=>{completed(((performance.now()-started)/1000).toFixed(2));$('demo-status').textContent='已读取示例文件。';}).catch(()=>state('error'));

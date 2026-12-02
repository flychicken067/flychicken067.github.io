const copy=document.getElementById('copy-consult'),text=document.getElementById('consult-text'),status=document.getElementById('copy-status');
copy.onclick=async()=>{try{await navigator.clipboard.writeText(text.textContent);status.textContent='已复制。请发给你正在联系的发布账号，由本人确认时间和范围。';}catch{status.textContent='自动复制不可用，请选中上方文字手动复制。';}};

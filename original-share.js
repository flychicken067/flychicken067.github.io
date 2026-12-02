import {wrapText,passageURL} from './original-reader-utils.js';
const loadImage=src=>new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(new Error('图片加载失败，请重试'));image.src=src;});
export async function makeQuoteCard(group,card,index){
 await document.fonts.ready;
 const quote=card.quotes[index],canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 ctx.font='32px sans-serif';const lines=wrapText(ctx,quote,792),section=wrapText(ctx,'原文章节：'+card.section,730),height=Math.max(720,325+lines.length*56+section.length*28+210);
 canvas.width=960;canvas.height=height;ctx.fillStyle='#f7f5ef';ctx.fillRect(0,0,960,height);
 const [portrait,qr]=await Promise.all([loadImage('/zeng-ming.jpg'),loadImage('/quote-qr/'+card.id+'-'+index+'.svg')]);
 ctx.save();ctx.beginPath();ctx.arc(108,108,36,0,Math.PI*2);ctx.clip();ctx.drawImage(portrait,60,260,220,220,72,72,72,72);ctx.restore();
 ctx.fillStyle='#28352b';ctx.font='bold 28px sans-serif';ctx.fillText('曾鸣',164,103);ctx.font='20px sans-serif';ctx.fillStyle='#687366';ctx.fillText('2026公开课「看十年」 · 原文节选',164,138);
 ctx.fillStyle='#28352b';ctx.font='32px sans-serif';lines.forEach((line,i)=>ctx.fillText(line,84,236+i*56));
 const footer=height-200;ctx.strokeStyle='#d7dbcf';ctx.beginPath();ctx.moveTo(84,footer-30);ctx.lineTo(876,footer-30);ctx.stroke();
 ctx.font='21px sans-serif';ctx.fillStyle='#687366';section.forEach((line,i)=>ctx.fillText(line,84,footer+18+i*28));
 ctx.font='17px sans-serif';ctx.fillText('《当下，像极了1993》',84,height-90);ctx.fillText('图片：长江商学院公开专访',84,height-55);ctx.drawImage(qr,744,height-172,132,132);ctx.font='14px sans-serif';ctx.fillText('扫码查看原句与出处',738,height-22);
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw new Error('无法生成图片');return {blob,url:passageURL(location.origin,group,card,index)};
}

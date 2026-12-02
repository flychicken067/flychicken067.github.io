import {originalMap} from './zeng-original-data.js';
export const entries=originalMap.groups.flatMap(group=>group.cards.flatMap(card=>card.quotes.map((quote,index)=>({group,card,quote,index}))));
export function searchOriginal(query){const terms=query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);return terms.length?entries.filter(e=>terms.every(t=>e.quote.toLocaleLowerCase().includes(t))):[];}
export function passageURL(origin,group,card,index=0){const u=new URL('/ai-map/',origin);u.hash=new URLSearchParams({article:group.id,passage:card.id,quote:String(index)});return u.href;}
export function wrapText(ctx,text,width){const lines=[];let line='';for(const ch of text){if(ch==='\n'){lines.push(line);line='';continue;}if(line&&ctx.measureText(line+ch).width>width){lines.push(line);line=ch;}else line+=ch;}if(line)lines.push(line);return lines;}

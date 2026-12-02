export class WorkspaceStore{
 constructor(storage){this.storage=storage;this.context=[];this.items=[];try{const data=JSON.parse(storage?.getItem('ivan-workspace-v1')||'{}');if(Array.isArray(data.context))this.context=data.context.filter(x=>typeof x==='string').slice(0,10);if(Array.isArray(data.items))this.items=data.items.filter(x=>x&&typeof x.path==='string'&&typeof x.projectId==='string'&&typeof x.sessionId==='string').slice(-100);}catch{}}
 save(){try{this.storage?.setItem('ivan-workspace-v1',JSON.stringify({context:this.context,items:this.items}));}catch{}}
 select(ids){this.context=[...new Set(ids.filter(x=>typeof x==='string'))].slice(0,10);this.save();}
 putArtifact(item){const key=x=>x.sessionId+'\0'+x.path;this.items=this.items.filter(x=>key(x)!==key(item));this.items.push({...item});this.items=this.items.slice(-100);this.save();}
 artifacts(projectId){return this.items.filter(x=>!projectId||x.projectId===projectId).slice().reverse();}
}

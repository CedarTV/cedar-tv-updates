import {createBrowserTie,browserSource,validTieID,httpsEndpoint,tieSupports} from './browser-tie.js?v=1';

// Presentation adapter for the shared Cedar screens. It is not an HTTP proxy:
 // all provider requests go directly from the current browser to its Tie.
export function createTieAdapter(video){
 const client=createBrowserTie({origin:location.origin});
 const records=new Map(),lookup=new Map(),choices=new Map(),details=new Map();
 let manifest=null,epoch=0;
 const clean=(s,n=300)=>typeof s==='string'?s.replace(/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/https?:\/\/\S+|[A-Za-z0-9_=-]{48,}/ig,'').trim().slice(0,n):'';
 const safeArt=s=>{const u=httpsEndpoint(s,location.origin);return u&&!u.search&&/\.(jpg|jpeg|png|webp)$/i.test(u.pathname)?u.href:null;};
 const opaque=()=>crypto.randomUUID().replaceAll('-','');
 const state=()=>({connected:!!manifest,metadata:false,searchReady:true,canRemember:false});
 function remember(row,type){
   if(!validTieID(row?.id)||!['movie','series'].includes(type)||!clean(row.name,140))return null;
   const key=type+':'+row.id;
   let item=lookup.get(key)&&records.get(lookup.get(key));
   if(!item){
     item={id:opaque(),ref:row.id,type};records.set(item.id,item);lookup.set(key,item.id);
     while(records.size>480){
       const oldest=records.values().next().value;
       records.delete(oldest.id);lookup.delete(oldest.type+':'+oldest.ref);details.delete(oldest.id);
     }
   }
   Object.assign(item,{title:clean(row.name,140),overview:clean(row.description,700),
      year:clean(row.releaseInfo,16),poster:safeArt(row.poster),backdrop:safeArt(row.background)});
   return view(item);
 }
 const view=({ref,...item})=>item;
 async function getDetails(item,signal){
   if(details.has(item.id))return details.get(item.id);
   if(!manifest||!tieSupports(manifest,'meta',item.type,item.ref))return {...view(item)};
   const current=epoch;
   const data=await client.request('meta',item.type,item.ref,{signal});
   if(current!==epoch)throw Error('The Tie changed.');
   const meta=data?.meta;
   if(!meta||meta.id!==item.ref)return view(item);
   const videos=Array.isArray(meta.videos)?meta.videos.slice(0,500).filter(v=>validTieID(v?.id)&&
     Number.isSafeInteger(v.season)&&v.season>=0&&v.season<=999&&Number.isSafeInteger(v.episode)&&v.episode>0&&v.episode<=999):[];
   const rich={...view(item),overview:clean(meta.description,1500)||item.overview,backdrop:safeArt(meta.background)||item.backdrop,
     logo:safeArt(meta.logo),genres:Array.isArray(meta.genres)?meta.genres.map(x=>clean(x,32)).filter(Boolean).slice(0,10):[],videos};
   details.set(item.id,rich);if(details.size>50)details.delete(details.keys().next().value);
   return rich;
 }
 async function readCatalog(c,signal,q=''){
   const data=await client.request('catalog',c.type,c.id,{signal,search:q});
   return Array.isArray(data?.metas)?data.metas.slice(0,60).map(x=>remember(x,c.type)).filter(Boolean):[];
 }
 async function api(route,body={},signal){
   if(route==='status')return state();
   if(route==='setup'){
     manifest=await client.connect(body.url.replace(/^stremio:/i,'https:'),signal);epoch++;records.clear();lookup.clear();choices.clear();details.clear();return state();
   }
   if(route==='remove'){
     client.remove();manifest=null;epoch++;records.clear();lookup.clear();choices.clear();details.clear();return state();
   }
   if(route==='stop')return {};
   if(route==='catalogs')return {catalogs:(manifest?.catalogs||[]).flatMap((c,i)=>c.searchRequired?[]:[{id:String(i),name:c.name,type:c.type}])};
   if(route==='catalog'){
     const c=manifest?.catalogs[Number(body.id)];
     if(!c||c.searchRequired)throw Error('This catalog is unavailable.');
     return {items:(await readCatalog(c,signal)).map(item=>({...item,name:item.title}))};
   }
   if(route==='discover'){
     const eligible=(manifest?.catalogs||[]).filter(c=>!c.searchRequired).slice(0,4);
     const branches=[];
     for(let i=0;i<eligible.length;i+=2){
       const rows=await Promise.allSettled(eligible.slice(i,i+2).map(c=>readCatalog(c,signal)));
       rows.forEach((row,j)=>{const c=eligible[i+j];if(row.status==='fulfilled'&&row.value.length)branches.push({
         id:'tie-catalog-'+(i+j),title:c.name,style:'poster',items:row.value.slice(0,24)
       });});
     }
     return {hero:branches[0]?.items[0],branches};
   }
   if(route==='search'){
     const q=clean(body.query,80), imdb=/^tt\d{7,12}$/i.test(q), kind=body.kind;
     if(!q||body.page>1)return {items:[],hasNext:false};
     const candidates=(manifest?.catalogs||[]).filter(c=>(kind==='all'||kind===c.type)&&c.search).slice(0,4);
     const hits=new Map();
     for(let i=0;i<candidates.length&&!imdb;i+=2){
       const pair=await Promise.allSettled(candidates.slice(i,i+2).map(c=>readCatalog(c,signal,q)));
       for(const row of pair)if(row.status==='fulfilled')for(const x of row.value)hits.set(x.id,x);
     }
     for(const x of records.values())
       if(!imdb&&x.title.toLowerCase().includes(q.toLowerCase())&&(kind==='all'||kind===x.type))hits.set(x.id,view(x));
     if(imdb)for(const type of ['movie','series']){
       if(kind!=='all'&&type!==kind)continue;
       const x=remember({id:q,name:q},type);if(x)hits.set(x.id,x);
     }
     return {items:[...hits.values()].slice(0,50),hasNext:false};
   }
   const item=records.get(body.id);
   if(!item)throw Error('Open the title again.');
   if(route==='detail'){
     const {videos,...data}=await getDetails(item,signal);return data;
   }
   if(route==='reviews')return {items:[]};
   if(route==='collection'||route==='related')return {items:[]};
   if(route==='seasons'){
     const data=await getDetails(item,signal);
     const numbers=[...new Set((data.videos||[]).map(v=>v.season))].sort((a,b)=>a-b);
     return {manual:!numbers.length,seasons:numbers.map(number=>({number,name:'Season '+number}))};
   }
   if(route==='episodes'){
     const data=await getDetails(item,signal);
     return {episodes:(data.videos||[]).filter(v=>v.season===body.season).map(v=>({number:v.episode,name:clean(v.title||v.name,140),summary:clean(v.overview,500)}))};
   }
   if(route==='sources'){
     let ref=item.ref;
     if(item.type==='series'){
       if(!Number.isSafeInteger(body.season)||body.season<0||body.season>999||!Number.isSafeInteger(body.episode)||body.episode<1||body.episode>999)throw Error('Choose an episode.');
       const episodes=(await getDetails(item,signal).catch(()=>({}))).videos||[];
       ref=episodes.find(v=>v.season===body.season&&v.episode===body.episode)?.id||ref+':'+body.season+':'+body.episode;
     }
     const response=await client.request('stream',item.type,ref,{signal,refresh:body.refresh});
     const sources=(Array.isArray(response?.streams)?response.streams:[]).slice(0,72).filter(x=>x&&typeof x==='object'&&!['error','info','statistic'].includes(x.streamData?.type)).map((row,i)=>{
       const candidate=browserSource(row,video,location.origin),id=opaque(),parsed=row.streamData?.parsedFile;
       choices.set(id,{item:item.id,url:candidate.url});
       if(choices.size>144)choices.delete(choices.keys().next().value);
       return {id,name:candidate.title==='Source'?'Source '+(i+1):candidate.title,detail:candidate.details||candidate.reason,
         playable:!!candidate.url,resolution:clean(parsed?.resolution,12),sizeBytes:row.streamData?.size,cached:row.streamData?.service?.cached===true};
     });
     return {sources,availability:sources.some(x=>x.playable)?'ready':sources.length?'browser-restricted':'no-matches'};
   }
   if(route==='select'){
     const picked=choices.get(body.source);
     if(picked?.item!==item.id||!picked.url)throw Error('That source is not available in this browser.');
     return {direct:picked.url};
   }
   throw Error('This feature is not available for the connected Tie.');
 }
 // Persist only public IMDb identifiers and display labels, never an add-on
 // identifier, source URL, signed link, or the current Tie configuration.
 function savedItems(){
   try{
     const stored=JSON.parse(localStorage.getItem('cedar.web.titles.v1')||'[]');
     return Array.isArray(stored)?stored.filter(r=>/^tt\d{7,12}$/.test(r?.ref)&&['movie','series'].includes(r.type)).slice(0,100):[];
   }catch{return [];}
 }
 const storageKey=(r,kind)=>r.type+':'+r.ref+':'+kind;
 api.canSave=id=>/^tt\d{7,12}$/.test(records.get(id)?.ref||'');
 api.saved=(id,kind)=>{
   const item=records.get(id);return !!item&&savedItems().some(r=>storageKey(r,r.kind)===storageKey(item,kind));
 };
 api.toggle=(id,kind)=>{
   const item=records.get(id);
   if(!api.canSave(id)||!['favorite','bookmark'].includes(kind))return false;
   const key=storageKey(item,kind),saved=savedItems(),found=saved.some(r=>storageKey(r,r.kind)===key);
   const next=saved.filter(r=>storageKey(r,r.kind)!==key);
   if(!found)next.unshift({ref:item.ref,type:item.type,title:clean(item.title,140),kind});
   try{localStorage.setItem('cedar.web.titles.v1',JSON.stringify(next.slice(0,100)));}catch{return false;}
   window.dispatchEvent(new Event('cedar:local-titles-change'));return !found;
 };
 api.list=kind=>savedItems().filter(x=>x.kind===kind).map(x=>{
   const found=lookup.get(x.type+':'+x.ref);
   return found&&records.has(found)?view(records.get(found)):remember({id:x.ref,name:x.title},x.type);
 }).filter(Boolean);
 return api;
}

// Browser-only Stremio protocol client. Never persists configuration or source URLs.
const types = new Set(['movie','series']);
const id = /^[a-z0-9][a-z0-9_:+.-]{0,159}$/i;
export function httpsEndpoint(raw, browserOrigin='') {
  if(typeof raw!=='string'||raw.length>5000||!/^https:\/\//i.test(raw)||/[\x00-\x20\x7f\\]/.test(raw))return null;
  try{
    const u=new URL(raw);
    if(u.username||u.password||u.hash||u.port||u.origin===browserOrigin||
       !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(u.hostname)||
       /(?:^|\.)(?:local|localhost|internal|lan|home|test|invalid|onion)$/.test(u.hostname))return null;
    return u;
  }catch{return null;}
}
const label=(s,fallback='')=>typeof s==='string'?s.replace(/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/https?:\/\/\S+|[A-Za-z0-9_-]{44,}/ig,'').trim().slice(0,140)||fallback:fallback;
export const validTieID=value=>typeof value==='string'&&id.test(value);
export function tieSupports(manifest,resource,type,value) {
  return types.has(type)&&validTieID(value)&&manifest.types.includes(type)&&manifest.resources.some(rule=>
    rule.name===resource&&(!rule.types.length||rule.types.includes(type))&&
    (!rule.prefixes.length||rule.prefixes.some(prefix=>value.startsWith(prefix))));
}
function projectManifest(value) {
  if(!value||typeof value.id!=='string'||value.behaviorHints?.configurationRequired||value.behaviorHints?.adult===true||
     !Array.isArray(value.types)||!Array.isArray(value.resources))throw Error('This Tie needs configuration or does not support this preview.');
  const prefixes=x=>Array.isArray(x)?x.filter(validTieID).slice(0,30):[];
  const resources=value.resources.slice(0,32).flatMap(rule=>{
    const name=typeof rule==='string'?rule:rule?.name;
    if(!['catalog','meta','stream'].includes(name))return [];
    return [{name,types:Array.isArray(rule?.types)?rule.types.filter(t=>types.has(t)):[],
      prefixes:rule?.idPrefixes instanceof Array?prefixes(rule.idPrefixes):prefixes(value.idPrefixes)}];
  });
  const catalogs=Array.isArray(value.catalogs)?value.catalogs.slice(0,40).flatMap(c=>{
    if(!types.has(c?.type)||!validTieID(c.id)||c.extra?.some?.(x=>x.isRequired&&x.name!=='search'))return [];
    return [{type:c.type,id:c.id,name:label(c.name,c.type==='series'?'TV shows':'Movies'),
      search:!!c.extra?.some?.(x=>x.name==='search')||c.extraSupported?.includes?.('search')===true,
      searchRequired:!!c.extra?.some?.(x=>x.name==='search'&&x.isRequired)||c.extraRequired?.includes?.('search')===true}];
  }):[];
  if(!resources.some(r=>r.name==='stream'||r.name==='catalog'))throw Error('This Tie does not list a movie or TV source.');
  return {name:label(value.name,'Tobacco Tie'),types:value.types.filter(t=>types.has(t)),resources,catalogs};
}
export function browserSource(row,video,origin) {
  const u=httpsEndpoint(row?.url,origin);
  const title=label(row?.name,'Source');
  const details=label(row?.description||row?.title);
  const format=u?.pathname.split('.').pop()?.toLowerCase();
  const reason=!u||[row?.infoHash,row?.externalUrl,row?.ytId,row?.nzbUrl,row?.behaviorHints?.notWebReady,
    row?.behaviorHints?.proxyHeaders,row?.headers,row?.proxyHeaders,row?.behaviorHints?.headers,row?.clientResolve].some(Boolean)?
    'Requires a different player':
    ['mkv','avi','wmv','torrent','nzb','html','htm','pls','asx'].includes(format)?'Format not available in this browser':
    format==='m3u8'&&!video.canPlayType('application/vnd.apple.mpegurl')?'This browser does not support native HLS':'';
  return {title,details,url:reason?null:u.href,reason};
}
const code=value=>encodeURIComponent(value).replace(/%3A/ig,':');
export function createBrowserTie({origin,fetcher=fetch}={}) {
  let current=null;
  const cache=new Map();
  async function json(url,signal,cap=3*1024*1024){
    const timeout=AbortSignal.timeout(12000);
    const all=signal?AbortSignal.any([signal,timeout]):timeout;
    let res;
    try{
      res=await fetcher(url,{credentials:'omit',mode:'cors',redirect:'error',referrerPolicy:'no-referrer',cache:'no-store',signal:all,
        headers:{Accept:'application/json'}});
    }catch(e){
      if(signal?.aborted)throw e;
      throw Error(timeout.aborted?'The Tie took too long to respond.':'The Tie could not be reached directly. It may not allow browser requests.');
    }
    if(!res.ok||res.redirected||!res.body)throw Error(res.status===429?'The Tie is busy. Try again shortly.':'The Tie could not return this list.');
    if(Number(res.headers.get('content-length'))>cap){await res.body.cancel();throw Error('The response was too large.');}
    const parts=[],reader=res.body.getReader();let length=0;
    try{for(;;){
      const {done,value}=await reader.read();if(done)break;
      if((length+=value.length)>cap)throw Error('The response was too large.');
      parts.push(value);
    }}finally{await reader.cancel().catch(()=>{});}
    const data=new Uint8Array(length);let start=0;
    for(const part of parts){data.set(part,start);start+=part.length;}
    try{return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(data));}
    catch{throw Error('The Tie did not return valid JSON.');}
  }
  async function connect(raw,signal){
    const u=httpsEndpoint(raw,origin);
    if(!u||!u.pathname.endsWith('/manifest.json')||u.search)throw Error('Enter a configured HTTPS manifest.json link.');
    const manifest=projectManifest(await json(u,signal,512*1024));
    const base=new URL('./',u);
    if(signal?.aborted)throw signal.reason;
    current={base,manifest};cache.clear();return manifest;
  }
  async function request(resource,type,value,{search='',refresh=false,signal}={}){
    const tie=current;
    if(!tie||!['catalog','meta','stream'].includes(resource)||!validTieID(value)||!types.has(type))throw Error('Connect a Tie first.');
    if(resource==='catalog'?!tie.manifest.catalogs.some(c=>c.id===value&&c.type===type):
       !tieSupports(tie.manifest,resource,type,value))throw Error('The Tie does not offer this lookup.');
    const ext=resource==='catalog'&&search?'/search='+encodeURIComponent(search.slice(0,80)):'';
    const path=resource+'/'+type+'/'+code(value)+ext+'.json';
    const url=new URL(path,tie.base);
    if(url.origin!==tie.base.origin||!url.pathname.startsWith(tie.base.pathname))throw Error('Invalid lookup.');
    const hit=cache.get(path);
    if(!refresh&&hit?.until>Date.now())return hit.data;
    const data=await json(url,signal);
    if(tie!==current||signal?.aborted)throw Error('The tie was changed.');
    if(resource==='stream'&&Array.isArray(data?.streams)&&data.streams.length){
      cache.set(path,{data,until:Date.now()+30000});
      while(cache.size>12)cache.delete(cache.keys().next().value);
    }
    return data;
  }
  return {connect,request,remove(){current=null;cache.clear();}};
}
export function catalogTitles(data,type){
 return Array.isArray(data?.metas)?data.metas.slice(0,80).filter(t=>validTieID(t?.id)).map(t=>({
   id:t.id,type,name:label(t.name,'Untitled'),
 })): [];
}
export function tieEpisodes(data){
 return Array.isArray(data?.meta?.videos)?data.meta.videos.slice(0,300).filter(t=>validTieID(t?.id)).map(t=>({
   id:t.id,name:label(t.title||t.name,'Episode'),season:t.season,episode:t.episode,
 })): [];
}

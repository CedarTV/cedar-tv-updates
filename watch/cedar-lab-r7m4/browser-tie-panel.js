import {createBrowserTie,browserSource,catalogTitles,tieEpisodes,validTieID,tieSupports} from './browser-tie.js?v=1';
const el=(name,content)=>{const x=document.createElement(name);if(content)x.textContent=content;return x;};
const action=(text,click)=>{const x=el('button',text);x.type='button';x.className='secondary';x.addEventListener('click',click);return x;};
export function mountBrowserTie(root,{beforePlay}={}){
 if(!root)return;
 const q=s=>root.querySelector(s), form=q('.bt-setup'), address=q('#bt-address');
 const status=q('.bt-status'), content=q('.bt-content'), list=q('.bt-results'), sources=q('.bt-sources');
 const catalog=q('#bt-catalog'), search=q('#bt-search'), type=q('#bt-type'), input=q('#bt-id');
 const season=q('#bt-season'), episode=q('#bt-episode'), counts=q('.bt-episode-fields');
 const dialog=document.querySelector('#bt-player'),video=dialog.querySelector('video'),playerStatus=dialog.querySelector('.bt-video-status');
 const transport=createBrowserTie({origin:location.origin});
 let manifest=null,task=null,last=null,chosen=null,opener=null;
 const tell=t=>{status.textContent=t;};
 const next=()=>{task?.abort();task=new AbortController();return task;};
 const current=t=>task===t&&!t.signal.aborted;
 const errors=(e,t)=>{if(current(t))tell(e.message||'Could not complete that request.');};
 function stop(){
   video.pause();
   video.removeAttribute('src');video.load();
 }
 dialog.addEventListener('close',()=>{stop();opener?.focus({preventScroll:true});opener=null;});
 dialog.querySelector('[data-bt-close]').addEventListener('click',()=>dialog.close());
 video.addEventListener('error',()=>{if(dialog.open)playerStatus.textContent='This browser could not play the stream. It may be unavailable or use an unsupported format.';});
 video.addEventListener('playing',()=>{playerStatus.textContent='';});
 function play(row,button){
   if(!row.url)return;
   beforePlay?.();stop();
   opener=button;
   dialog.querySelector('h2').textContent=chosen?.name||'Tobacco Tie';
   playerStatus.textContent='Opening stream directly…';
   if(!dialog.open)dialog.showModal();
   video.src=row.url;
   void video.play().catch(e=>{if(dialog.open&&e.name==='NotAllowedError')playerStatus.textContent='Tap Play to start.';});
 }
 function reset(){
   task?.abort();manifest=null;last=null;chosen=null;transport.remove();
   form.hidden=false;content.hidden=true;q('.bt-remove').hidden=true;
   list.replaceChildren();sources.replaceChildren();address.value='';
   if(dialog.open)dialog.close();
 }
 q('.bt-remove').addEventListener('click',()=>{reset();tell('Tie removed from this tab.');});
 form.addEventListener('submit',async e=>{
   e.preventDefault();const value=address.value.trim();address.value='';
   const t=next();tell('Checking the manifest directly…');form.querySelector('button').disabled=true;
   try{
     const m=await transport.connect(value,t.signal);
     if(!current(t))return;
     manifest=m;content.hidden=false;form.hidden=true;q('.bt-remove').hidden=false;
     catalog.replaceChildren(...m.catalogs.map((c,i)=>new Option(c.name+' · '+(c.type==='series'?'TV':'Movies'),String(i))));
     q('.bt-catalog-form').hidden=!m.catalogs.length;type.value=m.types.includes('movie')?'movie':'series';
     counts.hidden=type.value!=='series';tell(m.name+' connected for this tab.');
   }catch(e){errors(e,t);}
   finally{form.querySelector('button').disabled=false;}
 });
 async function lookup(item,refresh=false){
   if(!manifest)return;
   const t=next();last=item;chosen=item;sources.replaceChildren();q('.bt-refresh').hidden=true;tell('Looking for sources…');
   try{
     const data=await transport.request('stream',item.type,item.id,{refresh,signal:t.signal});
     if(!current(t))return;
     const rows=Array.isArray(data?.streams)?data.streams.slice(0,72).filter(x=>x&&typeof x==='object').
       filter(x=>!['info','error','statistic'].includes(x.streamData?.type)).map(x=>browserSource(x,video,location.origin)):[];
     for(const [index,row] of rows.entries()){
       const line=el('li'), title=row.title==='Source'?'Source '+(index+1):row.title;
       const label=el('span',title+(row.details?' · '+row.details:''));
       line.append(label);
       if(row.url){const button=action('Try playback',()=>play(row,button));line.append(button);}
       else line.append(el('small',row.reason));
       sources.append(line);
     }
     const count=rows.filter(x=>x.url).length;
     tell(count?count+' '+(count===1?'source':'sources')+' to try.':
       rows.length?'The Tie returned sources, but none can be tried directly here.':'No sources were returned for this title.');
   }catch(e){errors(e,t);}
   finally{if(current(t))q('.bt-refresh').hidden=false;}
 }
 q('.bt-refresh').addEventListener('click',()=>{if(last)lookup(last,true);});
 q('.bt-catalog-form').addEventListener('submit',async e=>{
   e.preventDefault();
   const c=manifest?.catalogs[Number(catalog.value)],term=search.value.trim();
   if(!c)return;
   if(c.searchRequired&&!term){tell('Enter a search term for this catalog.');search.focus();return;}
   if(term&&!c.search){tell('This catalog does not support search. Clear the search box to browse.');return;}
   const t=next();list.replaceChildren();sources.replaceChildren();q('.bt-refresh').hidden=true;tell('Loading catalog…');
   try{
     const data=await transport.request('catalog',c.type,c.id,{search:term,signal:t.signal});
     if(!current(t))return;
     const titles=catalogTitles(data,c.type);
     for(const title of titles){
       const line=el('li');line.append(action(title.name,()=>open(title)));list.append(line);
     }
     tell(titles.length?titles.length+' titles from this catalog.':'This catalog returned no titles.');
   }catch(e){errors(e,t);}
 });
 async function open(item){
   sources.replaceChildren();q('.bt-refresh').hidden=true;
   if(item.type==='movie')return lookup(item);
   type.value='series';counts.hidden=false;input.value=item.id;
   if(!tieSupports(manifest,'meta','series',item.id)){tell('Enter the season and episode to find sources for '+item.name+'.');season.focus();return;}
   const t=next();tell('Loading episodes…');
   try{
     const data=await transport.request('meta','series',item.id,{signal:t.signal});
     if(!current(t))return;
     const rows=tieEpisodes(data);
     if(!rows.length){tell('This Tie did not list episodes. Enter the season and episode.');season.focus();return;}
     list.replaceChildren();
     for(const row of rows){
       const prefix=Number.isInteger(row.season)&&Number.isInteger(row.episode)?'S'+row.season+' E'+row.episode+' · ':'';
       const line=el('li');line.append(action(prefix+row.name,()=>lookup({type:'series',id:row.id,name:item.name+' · '+row.name})));list.append(line);
     }
     tell('Choose an episode of '+item.name+'.');
   }catch(e){errors(e,t);}
 }
 type.addEventListener('change',()=>{counts.hidden=type.value!=='series';});
 q('.bt-id-form').addEventListener('submit',e=>{
   e.preventDefault();const value=input.value.trim(),s=Number(season.value),n=Number(episode.value),kind=type.value;
   if(!validTieID(value)){tell('Enter an IMDb ID, such as tt0944947, or a title ID from this Tie.');return;}
   if(kind==='series'&&(!season.value||!episode.value||!Number.isSafeInteger(s)||s<0||s>999||!Number.isSafeInteger(n)||n<1||n>999)){
     tell('Enter a valid season and episode number.');return;
   }
   lookup({type:kind,id:kind==='series'?value+':'+s+':'+n:value,name:'Tobacco Tie · '+(kind==='series'?'S'+s+' E'+n:'Movie')});
 });
 window.addEventListener('pagehide',()=>{reset();});
}

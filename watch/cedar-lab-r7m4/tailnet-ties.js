import {httpsEndpoint} from './browser-tie.js?v=1';
import {renderSearchBrowsePresets} from './search-browse-presets.js?v=6';
import {planSources} from './source-preferences.js?v=2';
import {browserStorage,createRecentSearches} from './recent-searches.js?v=1';
import {showClearTitle,detailFacts,renderBoxOffice,cardMetadata} from './title-details.js?v=11';
const root='/v1/web/ties/';
const el=(tag,text,cls)=>Object.assign(document.createElement(tag),{textContent:text||'',className:cls||''});
function button(title,action,style='secondary'){
  const b=el('button',title,'button '+style);b.type='button';b.addEventListener('click',action);return b;
}
// Accept only opaque same-origin art from the private broker.
function artwork(value){
  const remote=httpsEndpoint(value,location.origin);
  if(remote&&!remote.search&&/\.(png|jpe?g|webp)$/i.test(remote.pathname))return remote.href;
  return typeof value==='string' && /^\/v1\/web\/ties\/art\/[\w-]{32}(?:\/(?:backdrop|logo|portrait))?$/.test(value) ? value : '';
}
function glyph(name){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  const path=document.createElementNS(ns,'path');
  const icons={
    clock:'M3 12a9 9 0 1 0 3-6.7M3 4v4h4M12 7v5l3 2',
    back:'M15 4 7 12l8 8',
    play:'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',
    more:'M5 12h.01M12 12h.01M19 12h.01',
    close:'M5 5l14 14M19 5 5 19',
    heart:'M12 21C10 19 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-8 11-10 13Z',
    bookmark:'M6 21V4q0-1 1-1h10q1 0 1 1v17l-6-5Z',
    random:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2Zm3 5h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01',
    cast:'M16 20v-2c0-2-3-4-7-4s-7 2-7 4v2Zm-3-13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm4-3a4 4 0 0 1 0 7m1 3c3 1 4 3 4 5v1h-3'
  };
  path.setAttribute('d',icons[name]);
  svg.append(path);return svg;
}
function runtime(minutes){
  if(!Number.isInteger(minutes)||minutes<=0)return '';
  return [minutes>=60?Math.floor(minutes/60)+'h':'',minutes%60?minutes%60+'m':''].filter(Boolean).join(' ');
}
export function mountTies({play,openMediaServers,getPreferences,recentScope='guest', transport=null, browserLibrary=null}){
 const here=document.querySelector('#view-search');
 if(!here)return;
 const panel=el('section','','shelf cedar-ties');
 const note=el('p','','ties-note');note.setAttribute('role','status');
 const filters=el('div','','ties-filters');filters.setAttribute('role','group');
 filters.setAttribute('aria-label','Search media type');filters.hidden=true;
 const filterButtons=new Map(['all','movie','series'].map(kind=>{
   const b=button({all:'All',movie:'Movies',series:'Series'}[kind],()=>{
     activeFilter=kind;if(!browseSelection)paintResults();run();},'ties-filter');
   b.setAttribute('aria-pressed',String(kind==='all'));filters.append(b);return [kind,b];
 }));
 const results=el('div','','ties-results'), paging=el('div','','ties-head'), search=document.querySelector('#query');
 // Recent Searches: origin-local, bounded, shown only on the idle Search page (see recent-searches.js).
 const recent=el('section','','ties-recent'), recentList=el('div','','ties-recent-list');
 const recentTitle=el('h2','Recent Searches','ties-recent-title');recentTitle.id='ties-recent-title';
 const recentClear=button('Clear',()=>{recentStore.clear();paintRecent();},'ties-recent-clear');
 recent.setAttribute('aria-labelledby',recentTitle.id);recent.append(el('div','','ties-recent-head'),recentList);
 recent.firstChild.append(recentTitle,recentClear);
 // Preserve the shared search input, including its normal library event path.
 const clear=button('',()=>{
   search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));search.focus();
 },'icon-button ties-clear');
 clear.setAttribute('aria-label','Clear search');clear.append(glyph('close'));
 if(search){
   clear.hidden=!search.value;search.after(clear);
   search.addEventListener('input',()=>{clear.hidden=!search.value;});
 }
 const dialog=el('dialog','','dialog info-dialog ties-dialog'),inside=el('div','','dialog-top');
 const heading=el('h2','Choose Source');heading.id='ties-source-title';
 dialog.setAttribute('aria-labelledby',heading.id);heading.tabIndex=-1;
 const refresh=button('Refresh',()=>retrySources?.(),'ties-refresh');
 refresh.setAttribute('aria-label','Refresh sources');
 inside.append(heading,refresh,button('Close',()=>dialog.close()));
 const choices=el('div','','ties-choices'),choiceNote=el('p','','ties-note');choiceNote.setAttribute('role','status');
 const sourceFilters=el('div','','ties-source-filters');
 sourceFilters.setAttribute('role','group');sourceFilters.setAttribute('aria-label','Filter by provider');
 dialog.append(inside,choiceNote,sourceFilters,choices);document.body.append(dialog);
 const detail=el('dialog','','dialog title-details ties-detail');
 detail.setAttribute('aria-labelledby','ties-title');
 document.body.append(detail);
 const stage=document.querySelector('#watch-dialog');
 const credits=el('p','This product uses the TMDB API but is not endorsed or certified by TMDB.','ties-note');
 const mark=el('img','','ties-tmdb');mark.alt='TMDB';if(!transport){mark.src='/art/tmdb-attribution.svg';credits.prepend(mark);}
 const presets=el('div','','sbp-mount');presets.hidden=true;
 const browseHeader=el('header','','sbp-selected');browseHeader.hidden=true;
 const browseTitle=el('h2');browseTitle.tabIndex=-1;
 const browseScope=el('p','Popular titles from TMDB','ties-note');
 browseHeader.append(button('Back to Browse',()=>clearBrowse(true)),browseTitle,browseScope);
 panel.append(recent,presets,browseHeader,filters,note,results,paging,credits);
 here.insertBefore(panel,here.querySelector('.view-end')||null);
 let detailsOwner=here,ready=false,connected=false,stamp=0,selection=0,debounce,detailVersion=0,returnTo=null,resize,retrySources=null,activeFilter='all',lastHits=[];
 let browseSelection=null;
 if(!transport){const style=el('link');style.rel='stylesheet';style.href='./search-browse-presets.css?v=5';document.head.append(style);}
 function selectBrowsePreset(selection){
   clearTimeout(debounce);debounce=undefined;
   browseSelection=selection;
   activeFilter=selection.item.supportsTV===false?'movie':'all';
   browseTitle.textContent=selection.item.title;
   browseScope.textContent=selection.item.supportsTV===false?'Popular movies from TMDB':'Popular movies and TV shows from TMDB';
   updateBrowse();browseTitle.focus();browseTitle.scrollIntoView({block:'start'});void run();
 }
 function updateBrowse(){
   if(ready&&!transport&&!presets.firstElementChild)renderSearchBrowsePresets(presets,{onSelectPreset:selectBrowsePreset});
   presets.hidden=!!transport||!ready||!!browseSelection||(search?.value.trim().length||0)>=2;
   browseHeader.hidden=!browseSelection;
   const filmsOnly=browseSelection?.item.supportsTV===false;
   filterButtons.get('all').hidden=!!filmsOnly;
   filterButtons.get('series').hidden=!!filmsOnly;
   paintRecent();
 }
 function clearBrowse(focus=false){
   const trigger=browseSelection?.trigger;
   browseSelection=null;activeFilter='all';lastHits=[];
   updateBrowse();void run();
   if(focus&&trigger?.isConnected)trigger.focus();
 }
 const messages={metadata_busy:'TMDB is busy. Try again in a moment.',source_unavailable:'Couldn’t reach this source.',connect_source:'Add your Tobacco Tie first.',invalid_query:'Enter at least two characters.',
   choose_episode:'Select an episode.',not_web_playable:'This stream can’t play in this browser. Try another source.',selecting:'A source is already being checked.',slow_down:'Too many requests. Try again in a moment.',unsupported_source:'This source needs more setup.'};
 async function api(route,body,signal){
   if(transport)return transport(route,body,signal);
   const r=await fetch(root+route,{signal,cache:'no-store',credentials:'same-origin',mode:'same-origin',redirect:'error',referrerPolicy:body?'same-origin':'no-referrer',...(body?{method:'POST',
     headers:{'Content-Type':'application/json','X-Cedar-Ties':'1'},body:JSON.stringify(body)}:{})});
   const payload=await r.json();
   if(!r.ok)throw Error(messages[payload.code]||'This source is unavailable.');
   return payload;
 }
 // The one visible discovery hero shares its scoped lookup with Details.
 // Only transient opaque IDs and projections; never cache provider failures.
 const heroRequests=new Map();
 function titleData(id,hero=false,refresh=false){
   const cached=heroRequests.get(id);
   if(!refresh&&cached?.until>Date.now())return cached.pending;
   heroRequests.delete(id);
   const pending=api('detail',{id},AbortSignal.timeout(8000));
   if(hero){
     if(heroRequests.size>=10)heroRequests.delete(heroRequests.keys().next().value);
     heroRequests.set(id,{pending,until:Date.now()+45000});
     const forget=()=>{if(heroRequests.get(id)?.pending===pending)heroRequests.delete(id);};
     pending.then(data=>{if(data?.metadataState)forget();},forget);
   }
   return pending;
 }
 function titleLogo(item,data){
   const path=artwork(data?.logo);
   return (transport||path===root+'art/'+item.id+'/logo')?path:'';
 }
 function status(a){
   connected=a.connected===true;ready=a.searchReady===true||a.metadata===true;
   credits.hidden=!!transport||!a.metadata;
   if(transport)here.querySelector('[data-cards=search]')?.closest('.shelf')?.toggleAttribute('hidden',connected);
   if(search){search.placeholder=transport?'Search your Tie or enter an IMDb ID':'Search movies and TV shows';search.setAttribute('aria-label','Search movies and TV shows');}
   updateBrowse();
   if(!ready)note.textContent='Search is temporarily unavailable.';
   else if(!search?.value.trim())note.textContent='';
 }
 window.addEventListener('cedar:ties-source-change',event=>{
   const data=event.detail;
   if(!data||['connected','metadata','searchReady'].some(key=>typeof data[key]!=='boolean'))return;
   heroRequests.clear();
   selection++;detailVersion++;returnTo=null;dialog.close();detail.close();detail.replaceChildren();
   status(data);run();
 });
 // The player closes all sheets. Preserve the season, scroll and focus, not a stream URL.
 stage?.addEventListener('close',()=>{
   if(stage.open||!returnTo)return;
   const saved=returnTo;returnTo=null;
   if(saved.version!==detailVersion||!saved.target.isConnected||detailsOwner.hidden||document.querySelector('dialog[open]'))return;
   detail.showModal();detail.scrollTop=saved.top;saved.target.focus({preventScroll:true});
 });
 window.addEventListener('pagehide',()=>{heroRequests.clear();returnTo=null;selection++;dialog.close();detail.close();});
 detail.addEventListener('close',()=>{
   if(detail.open||returnTo)return;
   detailVersion++;resize?.disconnect();detail.onscroll=detail.onclick=detail.oncancel=null;detail.replaceChildren();
 });
 dialog.addEventListener('close',()=>{
   if(dialog.open)return;
   selection++;retrySources=null;sourceFilters.replaceChildren();choices.replaceChildren();
 });

 function openDetails(item,ownerView=here,backLabel,ancestors=[],restore=null){
   detailsOwner=ownerView;
   const version=++detailVersion;
   const active=()=>version===detailVersion&&(detail.open||returnTo?.version===version);
   const movie=item.type==='movie';
   const previous=ancestors.at(-1);
   function goBack(){
     if(!previous)return detail.close();
     openDetails(previous.item,ownerView,backLabel,ancestors.slice(0,-1),previous);
   }
   const back=button('',goBack,'icon-button td-round td-back');
   back.setAttribute('aria-label',previous?'Back to '+previous.item.title:backLabel ?? (ownerView===here?(browseSelection?'Back to '+browseSelection.item.title:'Back to Search'):'Back to Home'));back.append(glyph('back'));
   const bar=el('div','','td-bar'),barTitle=el('strong',item.title,'td-bar-title');
   barTitle.hidden=true;
   const compact=el('div','','td-compact'),shortTitle=el('strong',item.title);
   const canvas=el('div','','td-backdrop'),hero=el('header','','td-hero');
   let photo=el('img');
   photo.alt='';photo.hidden=true;
   const wash=el('canvas','','ties-wash');
   wash.hidden=true;wash.setAttribute('aria-hidden','true');
   hero.setAttribute('data-art-pending','');
   const copy=el('div','','td-copy'),name=el('h2',item.title),meta=el('div','','meta');
   name.id='ties-title';
   const logo=el('img','','ties-logo');logo.alt='';logo.hidden=true;

   const synopsis=el('p','','td-synopsis');
   const expand=button('More',()=>{
     const expanded=expand.getAttribute('aria-expanded')!=='true';
     synopsis.classList.toggle('expanded',expanded);
     expand.setAttribute('aria-expanded',String(expanded));expand.textContent=expanded?'Less':'More';
   },'ties-more');
   synopsis.id='ties-overview';expand.setAttribute('aria-controls',synopsis.id);expand.setAttribute('aria-expanded','false');
   expand.hidden=true;
   const controls=el('div','','td-actions'),info=el('section','','td-about');
   const loading=el('p','','ties-status');loading.setAttribute('role','status');
   let first=null,episodeVersion=0;
   function start(e){
     if(movie||first)choose(item,e.currentTarget,first);
   }
   const launch=button('',start,'primary td-play'),quick=button('Play',start,'primary');
   function labelPlay(ep){
     first=ep||null;launch.disabled=quick.disabled=!movie&&!first;
     const label=first?'Play S'+ep.season+' E'+ep.episode:'Play';
     launch.replaceChildren(glyph('play'),label);quick.setAttribute('aria-label',label);
   }
   labelPlay();
   const score=el('div','','ties-rating'),tagline=branch('Tagline','ties-quote');
   function branch(label,cls){
     const node=el('section','','ties-branch '+cls);node.hidden=true;node.tabIndex=-1;
     node.setAttribute('aria-label',label);return node;
   }
   const cast=branch('Cast','ties-cast'),crew=branch('Directors & Writers','ties-crew'),related=branch('Related','ties-related');
   const collection=branch('Collection','ties-collection'),trailers=branch('Trailers','ties-trailers');
   const reviews=branch('Reviews','ties-reviews');
   let reviewPending=false,reviewDone=false;
   async function loadReviews(){
     if(reviewPending||reviewDone||!active())return;
     reviewPending=true;
     try{
       const result=await api('reviews',{id:item.id},AbortSignal.timeout(7000));
       if(!active()||!Array.isArray(result.items))return;
       reviewDone=true;
       const rail=el('div','','rail');
       for(const entry of result.items.slice(0,10)){
         if(typeof entry?.text!=='string'||!entry.text.trim()||typeof entry.author!=='string')continue;
         const card=el('details','','ties-review'),summary=el('summary');
         const stamp='TMDB'+(Number.isFinite(entry.score)?' · '+entry.score+'/10':'');
         summary.append(el('strong',entry.author),el('small',stamp),el('span',entry.text,'excerpt'),el('span','Read review','read'),el('span','Show less','less'));
         card.append(summary,el('p',entry.text));rail.append(card);
       }
       if(rail.childElementCount){reviews.append(el('h3','Reviews'),rail);reviews.hidden=false;}
     }catch{/* An unavailable review rail must not break title playback. */}
     finally{reviewPending=false;}
   }
   const themes=branch('Themes','ties-themes'),studios=branch('Studios','ties-studios'),box=branch('Box Office','ties-box');
   info.tabIndex=-1;info.setAttribute('aria-label','About this title');
   const menu=el('details','','td-options'),more=el('summary','','icon-button td-round td-more'),options=el('div','','td-options-panel');
   more.append(glyph('more'));more.setAttribute('aria-label','More options');
   function reveal(node){
     menu.open=false;
     node.scrollIntoView({block:'nearest',inline:'nearest'});node.focus({preventScroll:true});
   }
   const toCast=button('Cast',()=>reveal(cast),''),toAbout=button('About',()=>reveal(info),'');
   const reload=button('Refresh details',()=>{menu.open=false;more.focus({preventScroll:true});enrich();},'');
   const toRelated=button('Related',()=>reveal(related),'');toRelated.hidden=true;
   options.append(toCast,toRelated,toAbout,reload,el('p',browserLibrary?.canSave(item.id)?'Favorites and bookmarks are saved in this browser.':'This title cannot be saved in this browser.','ties-native-note'));
   menu.append(more,options);
   detail.onclick=event=>{if(!menu.contains(event.target))menu.open=false;};
   detail.oncancel=event=>{
     if(menu.open){event.preventDefault();menu.open=false;more.focus({preventScroll:true});}
     else if(previous){event.preventDefault();goBack();}
   };
   menu.onfocusout=event=>{if(event.relatedTarget&&!menu.contains(event.relatedTarget))menu.open=false;};
   const actions=el('div','','td-secondary');
   function action(icon,label,activate){
     const b=el('button','','icon-button td-round');b.type='button';
     b.title=label;b.setAttribute('aria-label',label);b.append(glyph(icon));
     if(activate)b.addEventListener('click',activate);else b.disabled=true;
     actions.append(b);return b;
   }
   const jump=movie?action('cast','Show cast',()=>reveal(cast)):action('random','Choose a random episode in this season',()=>{
     const episodes=detail.querySelectorAll('.ties-episode');
     if(episodes.length)episodes[Math.floor(Math.random()*episodes.length)].click();
   });
   jump.disabled=true;
   // Never imply a profile write: Ties titles have no native library binding.
   for(const [icon,kind,on,off] of [['heart','favorite','Remove favorite','Favorite'],['bookmark','bookmark','Remove from My List','Add to My List']]){
     const available=browserLibrary?.canSave(item.id);
     const change=()=>{
       const selected=browserLibrary.saved(item.id,kind);
       toggle.setAttribute('aria-pressed',String(selected));toggle.setAttribute('aria-label',selected?on:off);toggle.title=selected?on:off;
     };
     const toggle=action(icon,available?off:off+' unavailable',available?()=>{browserLibrary.toggle(item.id,kind);change();}:null);
     if(available)change();
   }
   compact.append(shortTitle,quick);compact.hidden=true;
   bar.append(back,barTitle,compact,menu);canvas.append(wash);
   copy.append(name,logo,meta,synopsis,expand,score);hero.append(photo,copy);controls.append(launch,actions);
   detail.replaceChildren(canvas,bar,hero,controls,loading,collection,tagline,cast,crew,trailers,related,themes,studios,box,reviews,info);
   // A modal makes the real sidebar inert. Mirror only its available destinations
   // and route through the original control after the dialog has been dismissed.
   const tabs=el('nav','','ties-tabs');tabs.setAttribute('aria-label','Cedar pages');
   for(const original of document.querySelectorAll('.app > .sidebar .nav > button.nav-item[data-view]')){
     if(original.disabled||original.hidden)continue;
     const tab=button('',()=>{
       detail.close();
       if(original.isConnected&&!original.hasAttribute('aria-current'))original.click();
     },'ties-tab');
     if(original.hasAttribute('aria-current'))tab.setAttribute('aria-current','page');
     tab.dataset.destination=original.dataset.view;
     for(const child of original.children)if(child.matches('.nav-icon,.nav-label'))tab.append(child.cloneNode(true));
     if(tab.textContent.trim())tabs.append(tab);
   }
   if(tabs.childElementCount)detail.append(tabs);
   const portrait=window.matchMedia('(max-width:636px) and (orientation:portrait)');
   let art;
   const failed=new Set();
   function updatePhoto(){
     if(!art||!active())return;
     const {portraitPath,backdrop,card}=art;
     const preferred=portrait.matches?portraitPath||backdrop:backdrop||portraitPath;
     const url=[preferred,card].find(path=>path&&!failed.has(path));
     if(photo.getAttribute('src')===(url||null)){
       if(!url)hero.removeAttribute('data-art-pending');
       return;
     }
     const image=el('img');
     image.alt='';image.hidden=true;
     photo.replaceWith(image);photo=image;
     wash.hidden=true;
     hero.toggleAttribute('data-art-pending',!!url);
     if(!url)return;
     image.onload=()=>{
       if(!active()||photo!==image)return;
       image.dataset.aspect=url===backdrop?'wide':'portrait';
       // Reuse the loaded image for the blurred wash without another art request.
       const scale=64/Math.max(image.naturalWidth,image.naturalHeight);
       wash.width=Math.max(1,Math.round(image.naturalWidth*scale));
       wash.height=Math.max(1,Math.round(image.naturalHeight*scale));
       const context=wash.getContext('2d');
       if(context){context.drawImage(image,0,0,wash.width,wash.height);wash.hidden=false;}
       image.hidden=false;paintTrailers();
       hero.removeAttribute('data-art-pending');
     };
     image.onerror=()=>{
       if(!active()||photo!==image)return;
       failed.add(url);updatePhoto();
     };
     image.src=url;
   }
   function selectArt(data){
     art={portraitPath:artwork(data.portrait),backdrop:artwork(data.backdrop),
       card:artwork(item.poster)||artwork(data.poster)};
     updatePhoto();
   }
   function measure(){
     if(!detail.open||version!==detailVersion)return;
     updatePhoto();
     if(!synopsis.classList.contains('expanded'))expand.hidden=synopsis.scrollHeight<=synopsis.clientHeight+1;
     const boundary=bar.getBoundingClientRect().bottom;
     const playBounds=launch.getBoundingClientRect();
     bar.toggleAttribute('data-occluding',portrait.matches&&playBounds.top<=boundary);
     compact.hidden=(portrait.matches?playBounds:controls.getBoundingClientRect()).bottom>boundary;
     barTitle.hidden=!compact.hidden;
   }
   detail.onscroll=measure;
   resize?.disconnect();resize=new ResizeObserver(measure);resize.observe(detail);resize.observe(synopsis);
   // Reuse the current title artwork; an external request happens only if the
   // viewer chooses a trailer. Do not embed or prefetch the external player.
   function paintTrailers(){
     if(photo.hidden||!photo.naturalWidth)return;
     for(const canvas of trailers.querySelectorAll('canvas')){
       const scale=Math.max(canvas.width/photo.naturalWidth,canvas.height/photo.naturalHeight);
       const w=photo.naturalWidth*scale,h=photo.naturalHeight*scale;
       canvas.getContext('2d')?.drawImage(photo,(canvas.width-w)/2,(canvas.height-h)/2,w,h);
     }
   }
   function renderTrailers(entries){
     trailers.replaceChildren();
     const rail=el('div','','rail');
     for(const entry of Array.isArray(entries)?entries.slice(0,6):[]){
       const key=entry?.videoID;
       if(typeof key!=='string'||!/^[a-zA-Z0-9_-]{11}$/.test(key))continue;
       const label=typeof entry.title==='string'&&entry.title.trim()?entry.title:'Trailer';
       const tile=el('button','','tile');tile.type='button';
       tile.setAttribute('aria-label','Open '+label+' in YouTube');
       tile.addEventListener('click',()=>{
         if(active())window.open('https://www.youtube.com/watch?v='+key,'_blank','noopener,noreferrer');
       });
       const thumb=el('span','','thumb'),preview=el('canvas'),icon=glyph('play');
       thumb.setAttribute('aria-hidden','true');preview.width=480;preview.height=270;
       thumb.append(preview,icon);
       tile.append(thumb,el('span',label,'tile-title'),el('span','↗  Open in YouTube','tile-meta'));
       rail.append(tile);
     }
     trailers.hidden=!rail.childElementCount;
     if(trailers.hidden)return;
     const heading=rail.childElementCount===1?'Trailer':'Trailers';
     trailers.setAttribute('aria-label',heading);trailers.append(el('h3',heading),rail);paintTrailers();
   }
   const cachedRails={};
   function fillRail(kind,rows,title){
     const isCollection=kind==='collection',section=isCollection?collection:related;
     const seen=new Set(isCollection?[]:[item.id]);
     section.replaceChildren();
     const rail=el('div','','rail posters');
     const items=[];
     for(const row of rows.slice(0,isCollection?40:20)){
       if(!row||typeof row.id!=='string'||!/^[-\w]{32}$/.test(row.id)||seen.has(row.id)||
          row.type!==item.type||typeof row.title!=='string'||!row.title.trim())continue;
       seen.add(row.id);items.push(row);
       const tile=el('button','','tile poster');tile.type='button';
       const thumb=el('span','','thumb');thumb.setAttribute('aria-hidden','true');
       const path=artwork(row.poster);
       const fallback=()=>{thumb.textContent=row.title;};
       if(path===root+'art/'+row.id){
         const img=el('img');img.alt='';img.loading='lazy';img.decoding='async';
         img.onerror=()=>{
           if(img.hasAttribute('srcset')){img.removeAttribute('srcset');img.removeAttribute('sizes');img.src=path;return;}
           fallback();
         };
         if(window.devicePixelRatio<=1){
           img.sizes='auto, 342px';
           img.srcset=path+'/poster-154 154w, '+path+'/poster-185 185w, '+path+' 342w';
         }
         img.src=path;thumb.append(img);
       }else fallback();
       tile.append(thumb,el('span',row.title,'tile-title'));
       cardMetadata(tile,row.year);
       if(row.id===item.id)tile.setAttribute('aria-current','true');
       tile.addEventListener('click',()=>{
         if(!active())return;
         if(row.id===item.id){detail.scrollTop=0;back.focus({preventScroll:true});return;}
         const entry={item,kind,top:detail.scrollTop,left:rail.scrollLeft,selected:row.id,season:movie?null:season.value,
           data:currentData,rails:{...cachedRails},expanded:synopsis.classList.contains('expanded')};
         openDetails(row,ownerView,backLabel,[...ancestors.slice(-2),entry]);
       });
       rail.append(tile);
     }
     section.hidden=!items.length;
     if(!isCollection)toRelated.hidden=section.hidden;
     if(!items.length){delete cachedRails[kind];return;}
     cachedRails[kind]={items,name:title};
     section.append(el('h3',title));
     if(isCollection)section.append(el('p','Release order','ties-order'));
     section.append(rail);
     if(restore?.kind===kind){
       const saved=restore;restore=null;
       requestAnimationFrame(()=>{
         if(!active())return;
         rail.scrollLeft=saved.left;detail.scrollTop=saved.top;
         const tile=rail.children[items.findIndex(row=>row.id===saved.selected)];
         tile?.focus({preventScroll:true});
         // Late poster/episode layout must not shift the restored rail. Yield
         // immediately if the user starts interacting while it settles.
         const controller=new AbortController();
         const stop=()=>controller.abort();
         for(const event of ['wheel','pointerdown','keydown','touchstart'])
           detail.addEventListener(event,stop,{passive:true,signal:controller.signal});
         const observer=new ResizeObserver(()=>{
           if(!active()||!tile?.isConnected)return stop();
           detail.scrollTop=saved.top;
         });
         const timer=setTimeout(stop,1600);
         controller.signal.onabort=()=>{observer.disconnect();clearTimeout(timer);};
         observer.observe(hero);observer.observe(collection);
         const episodes=detail.querySelector('.ties-episodes');
         if(episodes)observer.observe(episodes);
       });
     }
   }
   let currentData;
   const railVersions={collection:0,related:0};
   async function loadRail(kind,enabled,saved){
     const section=kind==='collection'?collection:related;
     const generation=++railVersions[kind];
     if(!enabled){fillRail(kind,[]);return;}
     try{
       const result=saved||await api(kind,{id:item.id},AbortSignal.timeout(7000));
       if(!active()||generation!==railVersions[kind])return;
       const title=kind==='related'?'Related':typeof result.name==='string'?result.name.trim():'';
       fillRail(kind,title&&Array.isArray(result.items)?result.items:[],title);
     }catch{
       if(active()&&generation===railVersions[kind]&&!section.childElementCount){
         section.hidden=false;
         section.replaceChildren(el('h3',kind==='collection'?'Collection':'Related'),
           button('Retry',()=>loadRail(kind,true),'ties-retry'));
       }
     }
   }
   function render(data){
     const strings=value=>Array.isArray(value)?value.filter(v=>typeof v==='string'&&v.trim()):[];
     const genres=strings(data.genres);
     name.textContent=barTitle.textContent=shortTitle.textContent=data.title||item.title;
     const seasons=!movie&&data.seasonCount>0?data.seasonCount+(data.seasonCount===1?' season':' seasons'):'';
     const facts=[data.year||item.year,movie?runtime(data.runtime):'',genres.slice(0,2).join(', ')||(movie?'Movie':'TV show'),data.contentRating];
     meta.replaceChildren(...facts.filter(Boolean).map(v=>el('span',v)));
     synopsis.textContent=data.overview||item.overview||'';synopsis.hidden=!synopsis.textContent;
     const details=detailFacts(data,movie);
     score.hidden=!details.rating;
     score.replaceChildren();
     if(details.rating)score.append(el('strong','TMDB'),el('span',details.rating),
       el('small',data.voteCount.toLocaleString()+(data.voteCount===1?' vote':' votes')));
     tagline.replaceChildren();tagline.hidden=!data.tagline;
     if(data.tagline)tagline.append(el('h3','Tagline'),el('p','“'+data.tagline+'”','ties-tagline'));
     const supplied=Array.isArray(data.people)?data.people.filter(p=>typeof p?.name==='string'&&p.name.trim()):[];
     const people=supplied.length?supplied:strings(data.cast).map(name=>({name}));
     toCast.hidden=!people.length;
     if(movie)jump.disabled=!people.length;
     const staff=Array.isArray(data.crew)?data.crew.filter(p=>typeof p?.name==='string'&&p.name.trim()):[];
     for(const [node,label,rows] of [[cast,'Cast',people],[crew,'Directors & Writers',staff]]){
       node.replaceChildren();node.hidden=!rows.length;
       if(!rows.length)continue;
       const list=el('ul','','ties-people');list.tabIndex=0;list.setAttribute('aria-label',label);
       for(const person of rows.slice(0,30)){
         const entry=el('li'),name=person.name.trim();
         const initials=name.split(/\s+/u).slice(0,2).map(w=>Array.from(w)[0]).join('').toUpperCase();
         const face=el('span',initials,'ties-face');face.setAttribute('aria-hidden','true');
         const photo=artwork(person.photo);
         if(photo){
           const avatar=el('img');avatar.alt='';avatar.loading='lazy';avatar.onerror=()=>avatar.remove();
           avatar.src=photo;face.append(avatar);
         }
         entry.append(face,el('strong',name));
         if(typeof person.role==='string'&&person.role.trim())entry.append(el('small',person.role));
         if(typeof person.person==='string'&&/^[\w-]{32}$/.test(person.person)){
           const trigger=button('',()=>personSheet({person,trigger,detail,item,api,active,select:row=>{
             if(!active()||row.id===item.id)return;
             const parent={item,kind:'person',top:detail.scrollTop,left:list.scrollLeft,selected:person.person,
               season:movie?null:season.value,data:currentData,rails:{...cachedRails},expanded:synopsis.classList.contains('expanded')};
             openDetails(row,ownerView,backLabel,[...ancestors.slice(-2),parent]);
           }}),'ties-person-trigger');
           trigger.setAttribute('aria-haspopup','dialog');
           trigger.append(...entry.childNodes);entry.append(trigger);
           if(restore?.kind==='person'&&restore.selected===person.person){
             const saved=restore;restore=null;
             requestAnimationFrame(()=>{if(active()){detail.scrollTop=saved.top;list.scrollLeft=saved.left;trigger.focus({preventScroll:true});}});
           }
         }
         list.append(entry);
       }
       node.append(el('h3',label),list);
     }
     for(const [node,label,values] of [[themes,'Themes',strings(data.themes)],[studios,'Studios',strings(data.studios)]]){
       node.replaceChildren();node.hidden=!values.length;
       if(!values.length)continue;
       const list=el('ul','','ties-descriptors');
       list.append(...values.map(value=>el('li',value)));
       node.append(el('h3',label),list);
     }
     renderTrailers(data.trailers);
     renderBoxOffice(box,details);
     const about=el('dl','','td-credits');
     for(const [key,value] of [['Genre',genres.join(', ')],['Series',seasons],['Status',data.status],
       ['Country',strings(data.countries).join(', ')],['Released',details.release],['Runtime',runtime(data.runtime)],
       ...(box.hidden?[['Worldwide gross',details.earned],['Budget',details.cost]]:[])]){
       if(!value)continue;
       const row=el('div');row.append(el('dt',key),el('dd',value));about.append(row);
     }
     info.replaceChildren();
     if(about.childElementCount)info.append(el('h3','About'),about);
     info.hidden=toAbout.hidden=!info.childElementCount;
     requestAnimationFrame(measure);
   }
   const initial=restore?.data?Promise.resolve(restore.data):titleData(item.id,ownerView.id==='view-home');
   showClearTitle(name,logo,()=>titleLogo(item,item)||initial.then(data=>titleLogo(item,data)),active);
   if(restore?.expanded){synopsis.classList.add('expanded');expand.setAttribute('aria-expanded','true');expand.textContent='Less';expand.hidden=false;}
   render(item);if(!detail.open)detail.showModal();detail.scrollTop=0;back.focus({preventScroll:true});
   async function enrich(first=false){
     if(reload.disabled)return;
     loading.textContent='Loading details…';reload.disabled=true;
     try{
       const data=await (first===true?initial:titleData(item.id,false,true));
       if(!active())return;
       selectArt(data);render(data);currentData=data;
       const saved=restore?.rails;
       void loadReviews();
       void loadRail('collection',movie&&data.hasCollection,saved?.collection);
       void loadRail('related',data.hasRelated,saved?.related);
       loading.replaceChildren();
       if(data.metadataState==='rate_limited')loading.textContent='Showing the details we have. TMDB is temporarily limiting requests.';
       else if(data.metadataState==='partial')loading.replaceChildren('Showing basic details. ',button('Retry',enrich,'ties-retry'));
     }catch(error){
       if(!active())return;
       if(!art)selectArt({});
       loading.replaceChildren(error?.message===messages.metadata_busy?messages.metadata_busy+' ':
         'Some details are unavailable. ',button('Retry',enrich,'ties-retry'));
     }finally{reload.disabled=false;}
   }
   enrich(true);
   if(movie)return;

   const restoredSeason=restore?.season;
   const section=el('section','','ties-episodes'),head=el('div','','td-header');
   const rows=el('div','','ties-list'),message=el('p','','ties-status');
   message.setAttribute('role','status');
   const season=el('select');season.setAttribute('aria-label','Season');season.hidden=true;
   head.append(el('h3','Episodes'),season);section.append(head,message,rows);tagline.before(section);
   async function showEpisodes(){
     const request=++episodeVersion,number=Number(season.value);
     labelPlay();jump.disabled=true;rows.replaceChildren();message.textContent='Loading episodes…';
     try{
       const {episodes}=await api('episodes',{id:item.id,season:number});
       if(!active()||request!==episodeVersion)return;
       message.textContent=episodes.length?'':'No episodes are listed for this season.';
       for(const ep of episodes){
         const target={season:number,episode:ep.number};
         if(!first)labelPlay(target);
         const row=button('',()=>choose(item,row,target),'ties-episode');
         const thumb=el('span','','ties-episode-thumb');
         if(getPreferences?.()?.hideThumbnails!==true&&/^\/v1\/web\/ties\/episode-art\/[\w-]{32}$/.test(ep.still||'')){
           const img=el('img','','ties-episode-art');img.alt='';img.loading='lazy';img.src=ep.still;thumb.append(img);
         }else thumb.append(el('span','E'+ep.number,'td-index'));
         const info=el('span','','ties-episode-info');
         info.append(el('strong','E'+ep.number+' · '+(ep.name||'Episode '+ep.number)));
         const facts=[Number.isSafeInteger(ep.runtime)?ep.runtime+' min':''];
         if(/^\d{4}-\d{2}-\d{2}$/.test(ep.airDate||'')){
           const date=new Date(ep.airDate+'T00:00:00Z');
           if(!Number.isNaN(date.valueOf()))facts.push(new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeZone:'UTC'}).format(date));
         }
         if(facts.filter(Boolean).length)info.append(el('small',facts.filter(Boolean).join(' · '),'ties-episode-meta'));
         if(ep.summary)info.append(el('small',ep.summary,'ties-episode-summary'));
         row.append(thumb,info,glyph('play'));
         rows.append(row);jump.disabled=false;
       }
     }catch(e){
       if(active()&&request===episodeVersion)message.replaceChildren(e.message+' ',button('Retry',showEpisodes,'ties-retry'));
     }
   }
   async function showSeasons(){
     message.textContent='Loading seasons…';
     try{
       const {seasons,manual}=await api('seasons',{id:item.id});
       if(!active())return;
       if(!seasons.length){
         if(manual){
           const form=el('form','','ties-episode-manual');
           const number=(name,min)=>{const e=el('input');e.type='number';e.min=String(min);e.max='999';e.value='1';e.required=true;e.setAttribute('aria-label',name);return e;};
           const s=number('Season',0),n=number('Episode',1);
           const a=el('label','Season '),b=el('label','Episode ');a.append(s);b.append(n);
           const submit=el('button','Find Sources','button secondary');submit.type='submit';
           form.append(a,b,submit);
           form.addEventListener('submit',e=>{e.preventDefault();if(form.reportValidity())choose(item,submit,{season:Number(s.value),episode:Number(n.value)});});
           message.replaceChildren(el('p','This Tie did not list episodes. Choose a season and episode.'),form);return;
         }
         message.textContent='No seasons are listed for this show.';return;
       }
       for(const entry of seasons)season.append(new Option(entry.name||'Season '+entry.number,String(entry.number)));
       if(restoredSeason&&seasons.some(s=>String(s.number)===restoredSeason))season.value=restoredSeason;
       else if(seasons.some(s=>s.number===1))season.value='1';
       season.hidden=false;showEpisodes();
     }catch(e){
       if(active())message.replaceChildren(e.message+' ',button('Retry',showSeasons,'ties-retry'));
     }
   }
   season.addEventListener('change',showEpisodes);showSeasons();
 }

 async function choose(item,target,episode,forceRefresh=false){
   const call=++selection;
   const active=()=>call===selection&&dialog.open;
   const label=item.title+(episode?' · S'+episode.season+' E'+episode.episode:'');
   retrySources=()=>choose(item,target,episode,true);
   heading.textContent=item.title||'Choose Source';heading.title=heading.textContent;
   heading.setAttribute('aria-label','Choose Source: '+heading.textContent);
   sourceFilters.replaceChildren();
   refresh.disabled=true;choiceNote.textContent='Looking for sources…';choices.replaceChildren();
   if(!dialog.open){dialog.showModal();heading.focus({preventScroll:true});}
   if(!connected){
     refresh.disabled=true;
     choiceNote.textContent='Add a Tobacco Tie to find playback sources. Silo sign-in is not required.';
     choices.append(button('Open Media Servers',()=>{dialog.close();detail.close();openMediaServers?.();},'primary'));
     return;
   }
   try{
     const {sources,availability}=await api('sources',{id:item.id,...episode,...(forceRefresh?{refresh:true}:{})});
     if(!active())return;
     const {playable,blocked,notice}=planSources(sources,getPreferences?.());
     choiceNote.textContent=availability==='browser-restricted'?'The Tie returned sources this preview can’t open. Refresh to look again.':
       playable.length?(episode?'S'+episode.season+' E'+episode.episode+' · ':'')+playable.length+' '+(playable.length===1?'option':'options')+' to try'+(notice?' · '+notice:''):
       notice||'The add-on found no sources for this title.';
     const group=el('div','','ties-playable');
     choices.scrollTop=0;
     if(playable.length)choices.append(group);
     const failed=new Set(),buttons=[];
     let picking=false;
     const eligible=()=>buttons.map((_,i)=>i).filter(i=>!buttons[i].hidden&&!failed.has(i));
     const best=playable.length>1?button('Try Best Available',()=>attempt(eligible().slice(0,3)),'primary ties-best'):null;
     if(best)choices.insertBefore(best,group);
     async function attempt(indexes){
       if(!indexes.length||picking||!active())return;
       picking=true;refresh.disabled=true;if(best)best.disabled=true;
       buttons.forEach(b=>{b.disabled=true;});
       let failureNote='This source couldn’t open. Try another choice or refresh.';
       try{
         for(const index of indexes){
           if(!active())return;
           choiceNote.textContent='Checking source '+(index+1)+'…';
           try{
             const {path,direct}=await api('select',{id:item.id,source:playable[index].id});
             if(!active()){stop(path);return;}
             if(!direct&&!/^\/v1\/web\/ties\/media\/[\w-]{32}\/(?:movie\.mp4|index\.m3u8)$/.test(path||'')){
               stop(path);throw Error(messages.not_web_playable);
             }
             returnTo={target,top:detail.scrollTop,version:detailVersion};
             play(label,direct||path,Boolean(direct));
             return;
           }catch(e){
             if(!active())return;
             returnTo=null;failed.add(index);failureNote=e.message;
             buttons[index].querySelector('small').textContent='Couldn’t open this source';
           }
         }
         choiceNote.textContent=indexes.length>1?'None of those options opened. Try another source or refresh.':failureNote;
       }finally{
         picking=false;
         if(active()){
           refresh.disabled=false;
           if(best)best.disabled=!eligible().length;
           buttons.forEach((b,i)=>{b.disabled=failed.has(i);});
         }
       }
     }
     playable.forEach((s,index)=>{
       const row=button('',()=>attempt([index]));
       const facts=typeof s.detail==='string'?s.detail.split(' · ').map(f=>f.trim()).filter(Boolean):[];
       const size=facts.find(f=>/^\d+(?:\.\d+)? (?:MB|GB|TB)$/i.test(f))||
         (Number.isSafeInteger(s.sizeBytes)&&s.sizeBytes>0?new Intl.NumberFormat(undefined,{maximumFractionDigits:2}).format(s.sizeBytes/1e9)+' GB':'');
       const badge=/^(?:[1-9]\d{2,3}p|SD|HD|FHD|4K|8K|H\.?26[45]|HEVC|AV1|AVC|HDR(?:10\+?)?|Dolby Vision)$/i;
       const tags=[...new Set([s.resolution,...facts].filter(f=>typeof f==='string'&&badge.test(f)))];
       const main=el('span','','ties-name');
       main.append(el('strong',s.name));if(size)main.append(el('span',size,'ties-size'));
       row.append(main);
       // First small remains the accessible error line if an attempt fails.
       const detail=el('small',facts.filter(f=>!tags.includes(f)&&f!==size).join(' · '),'ties-source-detail');
       if(s.cached===true)row.append(el('span','Cached','ties-cached'));
       row.append(detail);
       if(s.provider)row.append(el('span','Provider  '+s.provider,'ties-provider'));
       if(tags.length){
         const badges=el('span','','ties-badges');
         for(const tag of tags)badges.append(el('span',tag));
         row.append(badges);
       }
       buttons.push(row);group.append(row);
     });
     const providers=[...new Set(playable.map(s=>s.provider).filter(Boolean))];
     if(providers.length){
       for(const provider of [null,...providers]){
         const count=provider?playable.filter(s=>s.provider===provider).length:playable.length;
         const filter=button((provider||'All')+' '+count,()=>{
           if(picking)return;
           for(const entry of sourceFilters.children)entry.setAttribute('aria-pressed',String(entry===filter));
           buttons.forEach((b,i)=>{b.hidden=!!provider&&playable[i].provider!==provider;});
           if(best)best.disabled=!eligible().length;
           choices.scrollTop=0;
         },'ties-provider-filter');
         filter.setAttribute('aria-pressed',String(!provider));sourceFilters.append(filter);
       }
     }
     if(blocked.length){
       const other=el('details','','ties-unavailable');
       other.append(el('summary',blocked.length+' '+(blocked.length===1?'source':'sources')+' unavailable on web'));
       for(const s of blocked){
         const row=el('div','','ties-unavailable-row');row.append(el('strong',s.name),el('small',s.detail));other.append(row);
       }
       choices.append(other);
     }
   }catch(e){if(active())choiceNote.textContent=e.message;}
   finally{if(active())refresh.disabled=false;}
 }
 function paintResults(){
   results.replaceChildren();
   for(const [kind,b] of filterButtons)b.setAttribute('aria-pressed',String(kind===activeFilter));
   let showing=0;
   for(const [kind,heading] of [['movie','Movies'],['series','Series']]){
     if(activeFilter!=='all'&&activeFilter!==kind)continue;
     const rows=lastHits.filter(item=>item.type===kind);
     if(!rows.length)continue;
     const group=el('section','','ties-group'),grid=el('div','','ties-grid-results');
     group.append(el('h3',heading),grid);
     for(const item of rows){
       const card=button('',()=>openDetails(item),'ties-card');card.setAttribute('aria-haspopup','dialog');
       if(typeof item.poster==='string'&&/^\/v1\/web\/ties\/art\/[\w-]{32}$/.test(item.poster)){
         const img=el('img');img.alt='';img.loading='lazy';
         if(window.devicePixelRatio<=1){
           img.sizes='auto, 342px';
           img.srcset=item.poster+'/poster-154 154w, '+item.poster+'/poster-185 185w, '+item.poster+' 342w';
         }
         img.onerror=()=>{
           if(img.hasAttribute('srcset')&&/\/poster-(154|185)$/.test(img.currentSrc)){
             img.removeAttribute('srcset');img.removeAttribute('sizes');img.src=item.poster;return;
           }
           frame.replaceWith(el('span','','ties-card-art'));
         };
         const frame=el('span','','thumb');
         img.src=item.poster;frame.append(img);card.append(frame);
       }else card.append(el('span','','ties-card-art'));
       const body=el('span','','ties-card-caption');
       body.append(el('strong',item.title),el('small',[item.type==='movie'?'Movie':'TV show',item.year].filter(Boolean).join(' · ')));
       card.append(body);grid.append(card);showing++;
     }
     results.append(group);
   }
   if(!showing&&lastHits.length)results.append(el('p','No '+(activeFilter==='movie'?'movies':'series')+' on this page.','ties-note'));
 }
 async function run(page=1){
   const pass=++stamp,q=search?.value.trim()||'';
   const selected=browseSelection;
   if(!ready||(!selected&&q.length<2)){lastHits=[];filters.hidden=true;results.replaceChildren();paging.replaceChildren();if(ready)note.textContent='';return;}
   note.textContent=selected?'Loading titles…':'Searching…';
   if(selected){results.replaceChildren();paging.replaceChildren();filters.hidden=selected.item.supportsTV===false;}
   try{
     const {items,hasNext}=selected?await api('browse',{preset:selected.kind,
       id:selected.kind==='genre'?selected.item.genreID:selected.item.year,page,kind:activeFilter}):
       await api('search',{query:q,page,kind:activeFilter});
     if(pass!==stamp)return;
     if(!selected&&page===1&&items.length)recentStore.record(q);
     lastHits=items; filters.hidden=selected?selected.item.supportsTV===false:activeFilter==='all'&&!items.length;paintResults();paging.replaceChildren();
     note.textContent=items.length?(page>1?'Page '+page:''):'No results';
     if(page>1)paging.append(button('Previous results',()=>run(page-1)));
     if(hasNext)paging.append(button('More results',()=>run(page+1)));
   }catch(e){if(pass===stamp)note.textContent=e.message;}
 }
 const recentStore=createRecentSearches({storage:browserStorage(),scope:recentScope});
 function paintRecent(){
   const terms=recentStore.list(),typing=(search?.value.trim().length??0)>=2;
   recent.hidden=!!browseSelection||!terms.length||typing;
   recentList.replaceChildren(...terms.map(term=>{
     const go=button(term,()=>chooseRecent(term),'ties-recent-term');
     go.prepend(glyph('clock'));
     const x=button('',()=>{
       const left=recentStore.remove(term);paintRecent();
       (left.length?recentList.querySelector('button'):search)?.focus();
     },'icon-button ties-recent-remove');
     x.setAttribute('aria-label','Remove '+term+' from recent searches');x.append(glyph('close'));
     const chip=el('span','','ties-recent-chip');chip.append(go,x);return chip;
   }));
 }
 // Clicking a remembered term searches now (no debounce) and keeps the field focused for editing.
 function chooseRecent(term){
   if(!search)return;
   search.value=term;search.dispatchEvent(new Event('input',{bubbles:true}));
   clearTimeout(debounce);debounce=undefined;stamp++;activeFilter='all';void run();
   search.focus();
 }
 search?.addEventListener('input',()=>{browseSelection=null;updateBrowse();});
 const runPending=()=>{debounce=undefined;run();};
 search?.addEventListener('input',()=>{
   stamp++;activeFilter='all';clearTimeout(debounce);
   debounce=setTimeout(runPending,400);
 });
 search?.addEventListener('keydown',event=>{
   if(event.key!=='Enter'||event.isComposing||debounce===undefined)return;
   event.preventDefault();clearTimeout(debounce);runPending();
 });
 updateBrowse();
 stop.ready=api('status').then(a=>{status(a);if(search?.value.trim())run();}).catch(()=>{note.textContent='Search is temporarily unavailable.';});
 stop.openTitle=openDetails;
 stop.heroMetadata=item=>titleData(item.id,true);
 stop.heroLogo=item=>titleLogo(item,item)||titleData(item.id,true).then(data=>titleLogo(item,data));
 function stop(path){
   const lease=/^\/v1\/web\/ties\/media\/([\w-]{32})\//.exec(path||'')?.[1];
   if(lease)void api('stop',{lease}).catch(()=>{});
 }
 return stop;
}

// Only use session-bound cast/crew references. Opening the sheet is the
// sole point at which a person's biography and credits are requested.
async function personSheet({person,trigger,detail,item,api,active,select}){
 const sheet=el('dialog','','ties-person'),controller=new AbortController();
 const close=button('Back',()=>sheet.close()),title=el('h2',person.name);
 sheet.setAttribute('aria-label',person.name);
 const heading=el('header'),face=trigger.querySelector('.ties-face')?.cloneNode(true);
 if(face)heading.append(face);
 heading.append(title);
 const status=el('p','Loading credits…');status.setAttribute('role','status');
 sheet.append(close,heading,status);
 detail.append(sheet);
 const top=detail.scrollTop,left=trigger.closest('ul').scrollLeft;
 sheet.onclose=()=>{
   controller.abort();sheet.remove();
   if(active()&&trigger.isConnected){
     detail.scrollTop=top;trigger.closest('ul').scrollLeft=left;trigger.focus({preventScroll:true});
   }
 };
 detail.addEventListener('close',()=>sheet.close(),{once:true,signal:controller.signal});
 sheet.showModal();
 try{
   const data=await api('person',{id:item.id,person:person.person},AbortSignal.any([controller.signal,AbortSignal.timeout(10000)]));
   if(!active()||!sheet.open)return;
   if(data.department)heading.append(el('small',data.department));
   if(data.bio){
     const bio=el('p',data.bio,'ties-bio');
     sheet.insertBefore(bio,status);
     if(data.bio.length>230){
       const more=button('More',()=>{
         const expanded=bio.classList.toggle('expanded');
         more.setAttribute('aria-expanded',String(expanded));more.textContent=expanded?'Less':'More';
       });
       more.setAttribute('aria-expanded','false');sheet.insertBefore(more,status);
     }
   }
   const rows=data.items.filter(row=>row?.title&&/^[\w-]{32}$/.test(row.id)&&['movie','series'].includes(row.type));
   status.textContent=rows.length?(data.more?'Selected credits':'Filmography'):'No credits available.';
   if(!rows.length)return;
   const filters=el('div','','ties-filters'),grid=el('div','','ties-person-grid');
   sheet.append(filters,grid);
   function apply(kind){
     for(const b of filters.children)b.setAttribute('aria-pressed',String(b.dataset.kind===kind));
     grid.replaceChildren();
     for(const row of rows.filter(r=>kind==='all'||r.type===kind)){
       const tile=button('',()=>{sheet.close();select(row);},'ties-credit');
       const path=artwork(row.poster);
       if(path===root+'art/'+row.id){
         const img=el('img');img.alt='';img.loading='lazy';img.src=path;img.onerror=()=>img.remove();tile.append(img);
       }
       tile.append(el('strong',row.title),el('small',[row.year,row.role].filter(Boolean).join(' · ')));
       grid.append(tile);
     }
   }
   for(const [kind,label] of [['all','All'],['movie','Movies'],['series','TV Shows']]){
     if(kind!=='all'&&!rows.some(r=>r.type===kind))continue;
     const b=button(label,()=>apply(kind),'ties-filter');b.dataset.kind=kind;filters.append(b);
   }
   apply('all');
 }catch{if(sheet.open)status.textContent='Person details are unavailable. Try again later.';}
}

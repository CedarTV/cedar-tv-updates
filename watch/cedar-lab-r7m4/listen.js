import {directRadioStream as radioStream} from './radio-stream.js?v=1';
import {radioCatalog} from './radio-directory.js?v=1';
const $ = s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

export function mountListen({stage,show,activePage}) {
  const root = $('#view-listen'), side = $('#listen-side'), back = $('#listen-back');
  const panel = $('#listen-player'), audio = panel.querySelector('audio');
  const query = $('#listen-query'), input = $('#listen-files'), add = $('#listen-add');
  const notice = $('#listen-notice'), list = $('#listen-items'), title = $('#listen-heading');
  const pages = {home:'Listen', radio:'Radio', library:'Library', sources:'Music Sources', audiobooks:'Audiobooks'};
  const tracks = [], recent = [];
  let section = 'home', current = null, url = '', importing = false, generation = 0;
  let restoring = false, opener = null, homeScroll = 0;
  const homeButton = $('.nav-item[data-view=listen]');
  const localNote = 'Files stay on this device and are available in this tab until you reload.';
  const head = (text) => { title.querySelector('span').textContent = text; };
  const group = () => tracks.filter(t => section === 'audiobooks' ? t.book : !t.book);

  const radioDirectory = mountRadio();
  const radioPlayer = radioDirectory && mountRadioPlayer();
  function renderList() {
    const text = query.value.trim().toLocaleLowerCase();
    const home = section === 'home';
    const pool = home ? tracks.slice().reverse() : group();
    const items = text ? pool.filter(t => t.name.toLocaleLowerCase().includes(text)) : pool;
    list.parentElement.hidden = ['sources','radio'].includes(section) || (!pool.length && !text);
    $('#listen-list-title').textContent = text ? (items.length ? 'Search Results' : 'No Results') :
      home && recent.length && !text ? 'Jump Back In' : home ? 'Recently Added' : section === 'audiobooks' ? 'Audiobooks' : 'Songs';
    list.replaceChildren();
    if (home && !text && recent.length) {
      for (const track of recent.slice(0, 6)) appendTrack(track);
      const added = document.createElement('h2');
      added.textContent = 'Recently Added';
      list.append(added);
    }
    for (const track of items) appendTrack(track);
    function appendTrack(track) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'ls-track';
      const name = document.createElement('span'), kind = document.createElement('small');
      name.dir = 'auto';
      name.textContent = track.name;
      kind.textContent = track.book ? 'Audiobook' : track.format;
      if (track === current) row.setAttribute('aria-current','true');
      row.append(title.querySelector('svg').cloneNode(true), name, kind);
      row.addEventListener('click', () => playTrack(track));
      list.append(row);
    }
  }
  function render() {
    const home = section === 'home', radio = section === 'radio', sources = section === 'sources';
    root.dataset.section = section;
    $('#page-label').textContent = pages[section];
    side.hidden = false;
    back.hidden = home;
    for (const button of $$('[data-listen-to=audiobooks]')) button.hidden = !tracks.some(t => t.book);
    for (const button of side.querySelectorAll('button')) {
      if (button.dataset.listenTo === section) button.setAttribute('aria-current','page');
      else button.removeAttribute('aria-current');
    }
    query.parentElement.hidden = radio || sources;
    radioDirectory?.update(radio);
    root.classList.toggle('ls-has-radio',!!radioDirectory && radio);
    query.placeholder = home ? 'Search music and audiobooks' : section === 'audiobooks' ? 'Search audiobooks' : 'Search music';
    query.setAttribute('aria-label',query.placeholder);
    $('.ls-shortcuts').hidden = !home;
    head(radio ? 'Browse Stations' : sources ? 'Music Sources' : home ? 'Bring Your Music' : pages[section]);
    $('#listen-help').textContent = radio ? (radioDirectory ? 'Radio Browser handles station searches. Press Play to connect directly to a broadcaster. Some streams may be restricted.' : 'Radio stations aren’t connected in Cedar Web yet.') :
      sources ? 'Navidrome, Subsonic, Jellyfin, Emby and Plex music libraries aren’t connected in this preview. Add local files instead.' :
      home ? 'Add songs or M4B audiobooks from your files. ' + localNote :
      section === 'audiobooks' ? 'Play local M4B audiobooks as single tracks. Chapters and sync aren’t available here.' :
      group().length ? localNote : 'No songs yet. Add audio files from this device.';
    add.hidden = radio;
    add.disabled = importing;
    add.textContent = section === 'audiobooks' ? 'Add Audiobooks' : 'Add Files';
    $('.ls-actions [data-listen-to=sources]').hidden = sources || radio || section === 'audiobooks';
    $('.ls-actions [data-listen-to=radio]').hidden = !home;
    renderList();
  }

  // Only Listen creates these entries. Leave other views' state and URLs intact.
  const remember = (method, view, value = 'home') => {
    try { history[method]({...history.state,cedarListen:{view,section:value}}, ''); } catch { return false; }
    return true;
  };
  function select(target, from) {
    if (activePage() !== 'listen' || !Object.hasOwn(pages,target) || target === section) return;
    if (target === 'home') { goBack(); return; }
    if (section === 'home') { opener = from; homeScroll = window.scrollY; }
    remember(section === 'home' ? 'pushState' : 'replaceState','listen',target);
    section = target;
    query.value = notice.textContent = '';
    render();
    window.scrollTo({top:0,behavior:'instant'});
    title.focus({preventScroll:true});
  }
  function restoreHome() {
    section = 'home';
    query.value = notice.textContent = '';
    render();
    window.scrollTo({top:homeScroll,behavior:'instant'});
    (opener?.getClientRects().length ? opener : homeButton).focus({preventScroll:true});
  }
  function goBack() {
    const state = history.state?.cedarListen;
    if (state?.view === 'listen' && state.section === section && section !== 'home') history.back();
    else restoreHome();
  }
  back.addEventListener('click',goBack);
  for (const button of $$('[data-listen-to]')) button.addEventListener('click',()=>select(button.dataset.listenTo,button));
  window.addEventListener('popstate', e => {
    if (radioPlayer?.restore(e.state)) return;
    const state = e.state?.cedarListen;
    if (!state || !['home','live','search','library','listen'].includes(state.view)) return;
    restoring = true;
    try {
      if (state.view !== 'listen') { show(state.view); return; }
      section = Object.hasOwn(pages,state.section) && (state.section !== 'audiobooks' || tracks.some(t=>t.book)) ?
        state.section : 'home';
      if (activePage() !== 'listen') show('listen');
      if (section === 'home') restoreHome();
      else { query.value = notice.textContent = ''; render(); title.focus({preventScroll:true}); }
    } finally { restoring = false; }
  });
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.key !== 'Escape' || e.isComposing || activePage() !== 'listen' || $('dialog[open]')) return;
    if (e.target === query && query.value) return;
    if (section !== 'home') { e.preventDefault(); goBack(); }
  });
  query.addEventListener('input',renderList);

  // Picker filters are not validation. In particular do not hand playlists,
  // text or remote URLs to Safari's native media loader.
  async function inspect(file) {
    if (!(file instanceof File) || file.size < 12) return;
    const format = file.name.split('.').pop().toLowerCase();
    const bytes = new Uint8Array(await file.slice(0,12).arrayBuffer());
    const header = String.fromCharCode(...bytes);
    const mime = format === 'wav' && header.startsWith('RIFF') && header.endsWith('WAVE') ? 'audio/wav' :
      ['m4a','m4b'].includes(format) && header.slice(4,8) === 'ftyp' ? 'audio/mp4' :
      format === 'mp3' && (header.startsWith('ID3') || (bytes[0]===255 && (bytes[1]&224)===224)) ? 'audio/mpeg' :
      format === 'flac' && header.startsWith('fLaC') ? 'audio/flac' :
      ['ogg','opus'].includes(format) && header.startsWith('OggS') ? 'audio/ogg' : null;
    if (!mime) return;
    return {name:file.name.slice(0, -format.length - 1) || file.name, book:format==='m4b',
      format:format.toUpperCase(), blob:file.slice(0,file.size,mime), position:0};
  }
  add.addEventListener('click', () => {
    input.accept = section==='audiobooks' ? '.m4b' : '.mp3,.m4a,.wav,.flac,.ogg,.opus,.m4b';
    input.click();
  });
  input.addEventListener('change',async () => {
    const files = Array.from(input.files || []), id = ++generation, booksOnly = section === 'audiobooks';
    input.value = '';
    if (!files.length) return;
    importing = add.disabled = true;
    const batch = [];
    notice.textContent = 'Checking files…';
    for (const file of files.slice(0, Math.max(0,250-tracks.length))) {
      const track = await inspect(file).catch(()=>null);
      if (generation !== id) return;
      if (track && (!booksOnly || track.book)) batch.push(track);
    }
    tracks.push(...batch);
    syncQueueControls();
    if (!root.hidden && batch.length && (section==='sources' || (section==='library' && batch.every(track=>track.book)))) {
      section = batch.every(track=>track.book) ? 'audiobooks' : 'library';
      if (activePage()==='listen') remember('replaceState','listen',section);
    }
    importing = add.disabled = false;
    query.value = '';
    notice.textContent = batch.length === files.length ? 'Added ' + batch.length + (batch.length === 1 ? ' file.' : ' files.') :
      tracks.length>=250 ? 'This tab holds up to 250 files.' : 'Some files couldn’t be added. Choose MP3, M4A, WAV, FLAC, Ogg, Opus or M4B audio.';
    if (!root.hidden) render();
  });

  function closeTrack(tuning=false) {
    if (!tuning) radioPlayer?.hide();
    if (current && !audio.ended && Number.isFinite(audio.currentTime) && audio.readyState) current.position = audio.currentTime;
    current = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    if (url.startsWith('blob:')) URL.revokeObjectURL(url);
    audio.removeAttribute('crossorigin');
    radioDirectory?.mark(null);
    url = '';
    panel.hidden = true;
    root.removeAttribute('data-playing');
    for (const row of list.children) row.removeAttribute('aria-current');
  }
  function mountRadio() {
    const {mirrors, moods, feeds, extra=[], networks={}, liveNode} = radioCatalog;
    const approved = new Set([...Object.values(feeds).flat(), ...extra]);
    const canHLS = !!(audio.canPlayType('application/vnd.apple.mpegurl') || audio.canPlayType('application/x-mpegURL'));
    const mount = {
      triton: /^[A-Za-z0-9][A-Za-z0-9_-]{0,75}(?:_SC|\.aac|\.mp3)$/,
      cbc: /^[0-9]{6,8}\/[a-zA-Z0-9_-]{2,32}\/(?:adaptive_[0-9]{2,3}\/)?(?:master|playlist|chunklist_ao)\.m3u8$/,
      bbc: /^bbc_[a-z0-9_]{2,60}$/,
      france: /^[a-z0-9_-]{2,50}\.(?:mp3|aac)$/,
      global: /^[A-Za-z0-9_-]{2,45}(?:MP3|AAC|AACPlus)$/,
      paradise: /^(?:[a-z0-9-]{1,30}-)?(?:flacm?|32|64|96|128|192|320)$/,
      nightride: /^[a-z0-9-]{2,36}\.(?:mp3|aac)$/,
      king: /^[0-9]{1,10}\/stream\/[0-9]{1,10}$/,
      toronto: /^[a-zA-Z0-9_-]{2,48}$/
    };
    // Evaluate only directory entries, not user input. Match raw URLs so
    // userinfo, escapes, query strings, dot segments and lookalike hosts fail.
    function webStream(raw) {
      if(typeof raw!=='string' || raw.length>250 || /[^A-Za-z0-9_:\/.\-]/.test(raw)) return null;
      if(approved.has(raw)) return raw;
      if (liveNode && /^https:\/\/[0-9]{4,6}\.live\.streamtheworld\.com\//.test(raw)
          && mount.triton.test(raw.split('/').slice(3).join('/'))) return raw;
      for(const [family,bases] of Object.entries(networks)){
        if(family==='cbc' && !canHLS) continue;
        for(const base of bases) {
          if(raw.startsWith(base) && mount[family]?.test(raw.slice(base.length))) return raw;
        }
      }
      return null;
    }
    const favorite = new Map(), cache = new Map();
    const trialStream=url=>radioStream?.(url,{canHLS,appOrigin:location.origin})||null;
    const node = (tag, text='', cls='') => {
      const el = document.createElement(tag);
      el.className = cls;
      el.textContent = text;
      return el;
    };
    const button = (label, act) => {
      const el = node('button',label);
      el.type = 'button';
      el.addEventListener('click',act);
      return el;
    };
    const pane = node('section','','ls-directory');
    pane.hidden = true;
    pane.setAttribute('aria-label','Radio Browser');
    const input = node('input');
    input.type = 'search';
    input.maxLength = 80;
    input.autocomplete = 'off';
    input.placeholder = 'Search stations';
    input.setAttribute('aria-label','Search Radio Browser');
    const form = node('form','','ls-rd-search');
    const submit = node('button','Search');
    submit.type = 'submit';
    form.append(input,submit);
    const picks = node('div','','ls-rd-picks');
    for (const brand of [...Object.keys(feeds),...(liveNode?['CBC','Olimpica','Nightride']:[])]) picks.append(button(brand, () => {
      input.value=brand;
      lookup({name:brand});
    }));
    const moodGrid = node('div','','ls-rd-moods');
    for (const [label,tag] of moods) moodGrid.append(button(label,()=>lookup({tag})));
    const country = node('select');
    country.setAttribute('aria-label','Browse by Country');
    const fallback = node('option','Country');
    fallback.value = '';
    country.append(fallback);
    const popular = button('Popular Stations',()=>lookup({}));
    const saved = button('Favorites',()=>lookup({favorites:true}));
    saved.hidden = true;
    const webOnly = button('Web streams only',()=>{
      const on=webOnly.getAttribute('aria-pressed')!=='true';
      webOnly.setAttribute('aria-pressed',String(on));
      renderStations();
    });
    webOnly.setAttribute('aria-pressed','true');
    const filters = node('div','','ls-rd-filters');
    filters.append(popular,country,webOnly,saved);
    const heading = node('h2','Popular Stations'), message = node('p','','ls-rd-note'), results = node('div','','ls-rd-results');
    message.setAttribute('role','status');
    const retry = button('Try Again',()=>lookup(active,offset));
    const more = button('Load More',()=>lookup(active,offset+30));
    more.hidden=retry.hidden=true;
    const discover = node('section','','ls-rd-discover');
    discover.append(node('h2','Moods'),moodGrid);
    const available = node('section','','ls-rd-available');
    available.append(node('h2','Find web streams'),picks);
    pane.append(form,available,discover,filters,heading,message,results,retry,more);
    root.querySelector('.ls-intro').after(pane);
    let entries=[],active={},offset=0,request,countryTask,showing=null,visible=false;
    function cancel() {
      request?.abort();
      countryTask?.abort();
    }
    async function get(path,signal) {
      const known=cache.get(path);
      if(known && Date.now()-known.at<300000) return known.rows;
      for(const mirror of mirrors) {
        if(signal.aborted) break;
        const timer = new AbortController();
        const cutoff = setTimeout(()=>timer.abort(),12000);
        const stop=()=>timer.abort();
        signal.addEventListener('abort',stop,{once:true});
        try {
          const response=await fetch(mirror+path,{credentials:'omit',redirect:'error',
            referrerPolicy:'no-referrer',signal:timer.signal,cache:'no-store'});
          if(response.status===429) break;
          if(!response.ok || !response.headers.get('content-type')?.includes('application/json')) continue;
          const reader=response.body.getReader(), decoder=new TextDecoder();
          let total=0, json='';
          while(true) {
            const {value,done}=await reader.read();
            if(done) break;
            total+=value.byteLength;
            if(total>1024*1024){await reader.cancel();throw new Error('Directory response too large');}
            json+=decoder.decode(value,{stream:true});
          }
          const rows=JSON.parse(json+decoder.decode());
          if(!Array.isArray(rows) || rows.length>250) continue;
          if(cache.size>=12) cache.delete(cache.keys().next().value);
          cache.set(path,{at:Date.now(),rows});
          return rows;
        } catch { /* A failed mirror must not empty a working directory. */ }
        finally { clearTimeout(cutoff); signal.removeEventListener('abort',stop); }
      }
      throw new Error('Directory unavailable');
    }
    async function countries() {
      if(country.options.length>1) return;
      countryTask?.abort();
      const task=countryTask=new AbortController();
      try {
        const rows=await get('/json/countries?hidebroken=true&order=name&reverse=false&limit=250',task.signal);
        if(task.signal.aborted) return;
        const names=new Intl.DisplayNames(undefined,{type:'region'});
        for(const row of rows) {
          const code=String(row?.iso_3166_1??'').toUpperCase();
          if(!/^[A-Z]{2}$/.test(code) || !(Number(row.stationcount)>0)) continue;
          const name=names.of(code);
          if(!name || code===name) continue;
          country.append(new Option(name,code));
        }
        fallback.textContent='Country';
      } catch {
        if(!task.signal.aborted) fallback.textContent='Countries unavailable';
      }
    }
    function restricted(raw) {
      if(!raw) return false;
      try {
        const host=new URL(raw).hostname.replace(/\.+$/,'');
        return host==='somafm.com'||host.endsWith('.somafm.com');
      } catch { return false; }
    }
    function station(raw) {
      if(!raw || typeof raw.name!=='string' || !raw.name.trim() ||
        [raw.url,raw.url_resolved,raw.homepage,raw.favicon].some(restricted)) return null;
      const name=raw.name.trim().slice(0,110);
      const known=webStream(raw.url_resolved)||webStream(raw.url);
      const station=known||trialStream(raw.url_resolved)||trialStream(raw.url);
      const unavailable=/^http:\/\//i.test(raw.url_resolved||raw.url)?'Insecure stream':
        !canHLS && /\.m3u8$/i.test(raw.url_resolved||raw.url)?'Needs native HLS':'Not enabled for web';
      const details = [raw.countrycode,raw.codec,Number(raw.bitrate)>0 ? Number(raw.bitrate)+' kbps':'']
        .filter(s=>typeof s==='string' && s.length>0 && s.length<24).join(' · ');
      return {name,station,details,unavailable,known:!!known};
    }
    function mark(url) {
      showing=url;
      for(const row of results.querySelectorAll('button[data-feed]')) {
        if(row.dataset.feed===url) row.setAttribute('aria-current','true');
        else row.removeAttribute('aria-current');
      }
    }
    function toggleFavorite(item) {
      if (favorite.has(item.station)) favorite.delete(item.station);
      else favorite.set(item.station,item);
      saved.hidden=!favorite.size;
      if(active.favorites) {
        entries=[...favorite.values()];
        if(!entries.length) lookup({}); else renderStations();
      }
      for (const button of results.querySelectorAll('[data-feed]')) {
        if(button.dataset.feed===item.station) setStar(button.nextElementSibling,item);
      }
      radioPlayer.update();
    }
    function setStar(star,item) {
      const on=favorite.has(item.station);
      star.textContent=on?'♥':'♡';
      star.setAttribute('aria-pressed',String(on));
      star.setAttribute('aria-label','Favorite '+item.name+' for this tab');
    }
    function appendStation(item) {
      const row=node('div','','ls-rd-station');
      const action=item.station ? button('',()=>radioPlayer.tune(item, entries)) : node('div');
      const info=node('span');
      info.append(node('strong',item.name),node('small',item.details));
      action.append(info,node('small',item.station?(item.known?'Play':'Try stream'):item.unavailable));
      row.append(action);
      if(item.station) {
        action.dataset.feed=item.station;
        const star=button('',()=>{
          toggleFavorite(item);
          if (active.favorites) saved.focus({preventScroll:true});
          else if(!star.isConnected) popular.focus({preventScroll:true});
        });
        setStar(star,item);
        row.append(star);
      }
      results.append(row);
    }
    function renderStations() {
      results.replaceChildren();
      const only=webOnly.getAttribute('aria-pressed')==='true';
      webOnly.textContent=only?'✓ Web streams only':'Web streams only';
      const eligible=entries.filter(item=>item.station);
      const others=entries.filter(item=>!item.station);
      for(const item of eligible) appendStation(item);
      if(!only) for(const item of others) appendStation(item);
      mark(showing);
      message.textContent=!entries.length?'No stations found.':active.favorites?'Saved in this tab only.':
        !eligible.length && only?'No web streams found. Turn off Web streams only to see all listings.':
        others.length?eligible.length+' web options · '+entries.length+' stations listed.':'';
    }
    async function lookup(filter,start=0) {
      request?.abort();
      const task=request=new AbortController();
      active=filter;offset=start;notice.textContent='';
      if(!filter.name) input.value='';
      discover.hidden=!!filter.name || !!filter.favorites;
      if(filter.name && document.activeElement===input) input.blur();
      country.value=filter.countrycode||'';
      const mood=moods.find(([,tag])=>filter.tag===tag);
      for(const el of moodGrid.children) el.setAttribute('aria-pressed',String(el.textContent===mood?.[0]));
      heading.textContent=filter.favorites?'Favorites':filter.name?'Search Results':mood?.[0]||
        (filter.countrycode ? country.selectedOptions[0]?.textContent : 'Popular Stations');
      if(!start) {entries=[];results.replaceChildren();}
      webOnly.disabled=true;
      webOnly.hidden=!!filter.favorites;
      more.hidden=retry.hidden=true;
      message.textContent='Loading stations…';
      const size=filter.countrycode?30:40;
      const path=filter.name||filter.tag||filter.countrycode ?
        '/json/stations/search?'+new URLSearchParams({...filter,hidebroken:'true',order:'clickcount',reverse:'true',
          ...(filter.countrycode?{offset:String(start)}:{}),limit:String(size)}) :
        '/json/stations/topclick/30?hidebroken=true';
      try {
        const rows=filter.favorites?[...favorite.values()]:await get(path,task.signal);
        if(task.signal.aborted) return;
        const items=filter.favorites?rows:rows.map(station).filter(Boolean);
        entries.push(...items);
        webOnly.disabled=false;
        renderStations();
        more.hidden=!(filter.countrycode && rows.length===size && start<3000);
      } catch {
        if(task.signal.aborted) return;
        message.textContent='Radio Browser isn’t available right now.';
        retry.hidden=false;
      }
    }
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const text=input.value.trim();
      lookup(text?{name:text}:{});
    });
    country.addEventListener('change',()=>lookup(country.value?{countrycode:country.value}:{}));
    return {cancel,mark,toggleFavorite,isFavorite:item=>favorite.has(item.station),approved:url=>!!webStream(url)||!!trialStream(url)&&(entries.some(x=>x.station===url)||favorite.has(url)),update(on) {
      if(on===visible) return;
      pane.hidden=!(visible=on);
      if(!on) { cancel(); return; }
      countries();
      lookup({});
    }};
  }

  // One existing media element, two presentations. Station data is text only.
  function mountRadioPlayer() {
    const mini=document.createElement('aside'), sheet=document.createElement('dialog');
    mini.id='ls-radio-mini'; mini.hidden=true; mini.setAttribute('aria-label','Radio mini player');
    sheet.id='ls-now'; sheet.setAttribute('aria-label','Now Playing');
    const glyph=path=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="'+path+'"/></svg>';
    const play=glyph('M5 3Q5 1 7 2L22 11Q23 12 22 13L7 22Q5 23 5 21Z');
    const pause=glyph('M4 3Q4 2 5 2H9Q10 2 10 3V21Q10 22 9 22H5Q4 22 4 21ZM14 3Q14 2 15 2H19Q20 2 20 3V21Q20 22 19 22H15Q14 22 14 21Z');
    const next=glyph('M1 5Q1 3 3 4L12 11V5Q12 3 14 4L23 11Q24 12 23 13L14 20Q12 21 12 19V13L3 20Q1 21 1 19Z');
    const toggle='<button type="button" class="rn-toggle" aria-label="Pause"></button>';
    const skip='<button type="button" class="rn-next" aria-label="Next Station">'+next+'</button>';
    const art='<span class="rn-art" aria-hidden="true"></span>';
    mini.innerHTML='<button type="button" id="rn-open" aria-label="Open Now Playing">'+art+
      '<span class="rn-copy"><strong dir="auto"></strong><small></small></span></button>'+toggle+skip;
    sheet.innerHTML='<button type="button" id="rn-dismiss" aria-label="Close Now Playing">'+
      glyph('M5 6.5L6.5 5L12 10.5L17.5 5L19 6.5L13.5 12L19 17.5L17.5 19L12 13.5L6.5 19L5 17.5L10.5 12Z')+'</button>'+
      '<div class="rn-layout"><div class="rn-cover">'+art+'</div><div class="rn-controls">'+
      '<div class="rn-title"><span class="rn-copy"><strong dir="auto"></strong><small>Live Radio</small></span>'+
      '<button type="button" id="rn-fav"><svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8"><path d="M12 21C8 17 2 13 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 5-6 9-10 13Z"/></svg></button>'+
      '<button type="button" id="rn-more" aria-label="More" aria-expanded="false" aria-controls="rn-actions">'+glyph('M2 12a2 2 0 1 1 4 0a2 2 0 1 1-4 0M10 12a2 2 0 1 1 4 0a2 2 0 1 1-4 0M18 12a2 2 0 1 1 4 0a2 2 0 1 1-4 0')+'</button>'+
      '<div id="rn-actions" hidden><button type="button" id="rn-info" aria-controls="rn-details" aria-expanded="false">Station Details</button><button type="button" id="rn-stop">Stop Radio</button></div></div>'+
      '<div class="rn-live"><div role="status"></div></div>'+
      '<div class="rn-transport"><button type="button" id="rn-prev" aria-label="Previous Station">'+next+'</button>'+toggle+skip+'</div>'+
      '<div class="rn-utils"><button type="button" id="rn-mute" aria-label="Mute">'+glyph('M2 8H6L12 3V21L6 16H2ZM14 8L15 7Q20 12 15 17L14 16Q18 12 14 8M17 5L18 4Q27 12 18 20L17 19Q25 12 17 5')+'</button>'+
      '<button type="button" id="rn-air" aria-label="AirPlay" hidden>'+glyph('M5 22L12 13L19 22ZM4 18H2V3H22V18H20V5H4Z')+'</button></div>'+
      '<section id="rn-details" hidden aria-labelledby="rn-details-title"><h2 id="rn-details-title" tabindex="-1">Station Details</h2><strong dir="auto"></strong><p></p><small>Radio Browser · Favorites stay in this tab.</small></section></div></div>';
    document.body.append(mini,sheet);
    const open=$('#rn-open'), fav=$('#rn-fav'), more=$('#rn-more'), actions=$('#rn-actions');
    const info=$('#rn-info'), details=$('#rn-details'), mute=$('#rn-mute'), air=$('#rn-air');
    const toggles=[mini,sheet].map(el=>el.querySelector('.rn-toggle'));
    let queue=[],failure='',waiting=false,managed=false,popping=false;
    function update() {
      if (!current?.station) return;
      const active=!audio.paused&&!failure;
      const state=failure|| (waiting && active?'Connecting…':active?'Playing':'Paused');
      mini.querySelector('small').textContent=state==='Playing'?'Live':state;
      sheet.querySelector('[role=status]').textContent=state==='Playing'?'':state;
      sheet.dataset.active=String(active);
      for(const b of toggles) {
        const label=active?'Pause':failure==='Station unavailable'?'Try Again':'Play';
        if (b.dataset.state!==label) {
          b.setAttribute('aria-label',label);
          b.dataset.state=label;
          b.innerHTML=active?pause:play;
        }
      }
      for(const b of [mini.querySelector('.rn-next'),sheet.querySelector('.rn-next'),$('#rn-prev')]) b.disabled=queue.length<2;
      const saved=radioDirectory.isFavorite(current);
      fav.setAttribute('aria-pressed',String(saved));
      fav.setAttribute('aria-label',saved?'Remove from Favorites':'Add to Favorites');
      mute.setAttribute('aria-label',audio.muted?'Unmute':'Mute');
      mute.setAttribute('aria-pressed',String(audio.muted));
    }
    function show() {
      // Same fallback as RadioArtwork.initials and RadioArtworkTint in RadioComponents.swift.
      const name=current.name;
      let hash=0;
      for(const char of name) hash=(31*hash+char.codePointAt(0))>>>0;
      const initials=name.split(/[\s-]+/).filter(w=>/^[\p{L}\p{N}]/u.test(w)).slice(0,2)
        .map(w=>Array.from(w)[0]).join('').toUpperCase()||'♪';
      for (const el of [mini,sheet]) {
        el.dataset.tint=String(hash%8);
        el.querySelector('.rn-art').textContent=initials;
        el.querySelector('.rn-copy strong').textContent=name;
      }
      details.querySelector('strong').textContent=name;
      details.querySelector('p').textContent=current.details||'Live Radio';
      failure=''; waiting=true;
      mini.hidden=false;
      update();
    }
    function setActions(on) {
      actions.hidden=!on;
      more.setAttribute('aria-expanded',String(on));
    }
    function setDetails(on) {
      details.hidden=!on;
      info.setAttribute('aria-expanded',String(on));
    }
    function expand(push=true) {
      if(!current?.station || $('dialog[open]')) return;
      sheet.showModal();
      managed=!push;
      if(push) try { history.pushState({...history.state,cedarRadioSheet:true},''); managed=true; } catch {}
      sheet.querySelector('.rn-toggle').focus({preventScroll:true});
    }
    function dismiss(back=true) {
      if(!sheet.open) return;
      setActions(false); setDetails(false);
      sheet.close();
      if(back && managed && history.state?.cedarRadioSheet) {
        popping=true;
        history.back();
      }
      managed=false;
    }
    function togglePlay() {
      if(!current?.station) return;
      if(!audio.paused && !failure) { audio.pause(); return; }
      if(failure==='Station unavailable'||audio.ended) audio.load();
      failure=''; waiting=true;
      playTrack(current);
    }
    function skipBy(n) {
      if(!current?.station || queue.length<2) return;
      const at=queue.findIndex(s=>s.station===current.station);
      playTrack(queue[(at+n+queue.length)%queue.length]);
    }
    for(const b of toggles) b.addEventListener('click',togglePlay);
    for(const el of [mini,sheet]) el.querySelector('.rn-next').addEventListener('click',()=>skipBy(1));
    $('#rn-prev').addEventListener('click',()=>skipBy(-1));
    open.addEventListener('click',e=>{
      sheet.toggleAttribute('data-pointer-open',e.detail>0);
      expand();
    });
    $('#rn-dismiss').addEventListener('click',()=>dismiss());
    sheet.addEventListener('cancel',e=>{
      e.preventDefault();
      if(!actions.hidden) {setActions(false); more.focus();}
      else if(!details.hidden) {setDetails(false); more.focus({preventScroll:true});}
      else dismiss();
    });
    sheet.addEventListener('keydown',e=>{
      sheet.removeAttribute('data-pointer-open');
      if(e.code==='Space' && !e.repeat && !e.altKey && !e.metaKey && !e.ctrlKey && !e.target.closest('button')) {
        e.preventDefault(); togglePlay();
      }
    });
    fav.addEventListener('click',()=>{ if(current?.station) radioDirectory.toggleFavorite(current); });
    more.addEventListener('click',()=>{setDetails(false);setActions(actions.hidden);});
    info.addEventListener('click',()=>{
      setActions(false);setDetails(true);
      details.querySelector('h2').focus({preventScroll:true});
    });
    sheet.addEventListener('click',e=>{
      if(e.target===sheet) dismiss();
      if(!e.target.closest('#rn-more,#rn-actions')) setActions(false);
      if(!e.target.closest('#rn-info,#rn-details')) setDetails(false);
    });
    $('#rn-stop').addEventListener('click',()=>{
      closeTrack();
      const target=activePage()==='listen'?title:$('.nav-item[aria-current=page]');
      target?.focus({preventScroll:true});
    });
    mute.addEventListener('click',()=>{audio.muted=!audio.muted; update();});
    air.hidden=typeof audio.webkitShowPlaybackTargetPicker!=='function';
    air.addEventListener('click',()=>audio.webkitShowPlaybackTargetPicker?.());
    // As in ShellAccessoryContent, sliding up opens Now Playing without
    // triggering the Pause or Next button the drag began on.
    let rise, suppressUntil=0;
    mini.addEventListener('pointerdown',e=>{
      if(!e.isPrimary || !matchMedia('(max-width:800px)').matches) return;
      rise={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp};
      e.target.setPointerCapture(e.pointerId);
    });
    mini.addEventListener('pointercancel',()=>{rise=null;});
    mini.addEventListener('pointerup',e=>{
      if(!rise || rise.id!==e.pointerId) return;
      const dy=rise.y-e.clientY,dx=Math.abs(e.clientX-rise.x),dt=Math.max(1,e.timeStamp-rise.t);
      rise=null;
      if(dy<=dx || dy<12 || (dy<=24 && dy*(1+150/dt)<=60)) return;
      suppressUntil=e.timeStamp+350;
      sheet.setAttribute('data-pointer-open','');
      expand();
    });
    mini.addEventListener('click',e=>{
      if(e.detail>0 && e.timeStamp<suppressUntil) {e.preventDefault();e.stopPropagation();}
    },true);
    // The phone grabber or cover can be pulled down. Never take over page scrolling.
    let start;
    sheet.addEventListener('pointerdown',e=>{
      if(!e.isPrimary || !e.target.closest('.rn-cover,#rn-dismiss') || !matchMedia('(max-width:800px)').matches) return;
      start={y:e.clientY,x:e.clientX,t:e.timeStamp,id:e.pointerId};
      e.target.setPointerCapture(e.pointerId);
    });
    sheet.addEventListener('pointercancel',()=>{start=null;});
    sheet.addEventListener('pointerup',e=>{
      if(!start || start.id!==e.pointerId) return;
      const dy=e.clientY-start.y,dt=Math.max(e.timeStamp-start.t,1),h=sheet.clientHeight;
      const close=dy>Math.abs(e.clientX-start.x) && (dy>h*.25 || (dy>40 && dy*(1+180/dt)>h*.5));
      start=null;
      if(close) dismiss();
    });
    for(const type of ['playing','waiting','pause','play','volumechange']) audio.addEventListener(type,()=>{
      if (!current?.station) return;
      if(type==='playing') {waiting=false;failure='';}
      if(type==='waiting') waiting=true;
      update();
    });
    return {
      show,update,
      tune(item,entries) {
        queue=[...new Map(entries.filter(e=>e.station).map(e=>[e.station,e])).values()];
        playTrack(item);
      },
      failed(blocked){failure=blocked?'Press Play':'Station unavailable';update();},
      restore(state) {
        if(popping) {popping=false;return true;}
        if(sheet.open) {dismiss(false);return true;}
        if(state?.cedarRadioSheet && current?.station) {expand(false);return true;}
        return false;
      },
      hide() {
        dismiss();
        if (!mini.hidden) audio.muted=false;
        mini.hidden=true;
        queue=[];
      }
    };
  }

  function syncQueueControls() {
    if (!current) return;
    $('#listen-prev').hidden = $('#listen-next').hidden = !!current.station;
    if (current.station) return;
    const queue = tracks.filter(t=>t.book===current.book);
    $('#listen-prev').disabled = queue[0] === current;
    $('#listen-next').disabled = queue.at(-1) === current;
  }
  function playTrack(track) {
    if (!track || (root.hidden && !track.station) || stage.open) return;
    if (track !== current || audio.error) {
      if (track.station && !radioDirectory?.approved(track.station)) return;
      closeTrack(!!track.station);
      current = track;
      if (track.station) {
        audio.crossOrigin = 'anonymous';
        url = track.station;
      } else url = URL.createObjectURL(track.blob);
      audio.src = url;
      $('#listen-name').textContent = track.name;
      syncQueueControls();
      panel.hidden = !!track.station;
      if (track.station) radioPlayer.show();
      root.dataset.playing = '';
      notice.textContent = '';
    }
    audio.play().catch(error => {
      if (current !== track || error.name==='AbortError') return;
      if(track.station) { radioPlayer.failed(error.name==='NotAllowedError'); return; }
      notice.textContent = error.name === 'NotAllowedError' ? 'Press Play on the audio controls.' :
        track.station ? 'Station unavailable. Try a different station.' : 'This browser can’t play that file. Choose a different track.';
    });
  }
  function step(n) {
    if (!current) return;
    const queue = tracks.filter(t=>t.book===current.book);
    playTrack(queue[queue.indexOf(current)+n]);
  }
  video.addEventListener('playing',()=>{ if(!audio.paused) audio.pause(); });
  audio.addEventListener('loadedmetadata',()=>{
    if (current && current.position > 0 && current.position < audio.duration) audio.currentTime = current.position;
  });
  audio.addEventListener('playing',()=>{
    if ((root.hidden && !current?.station) || stage.open) { audio.pause(); return; }
    if (!current || audio.currentSrc!==url) return;
    if (current.station) { radioDirectory.mark(current.station); return; }
    if (recent[0]===current && list.querySelector('[aria-current]')) return;
    const old = recent.indexOf(current);
    if (old!==-1) recent.splice(old,1);
    recent.unshift(current);
    const focused = list.contains(document.activeElement);
    renderList();
    if (focused) list.querySelector('[aria-current]')?.focus({preventScroll:true});
  });
  audio.addEventListener('error',()=>{
    if (!current || !audio.error) return;
    if (current.station) { radioPlayer.failed(false); return; }
    closeTrack();
    notice.textContent = 'This browser can’t play that file. Choose a different track.';
  });
  audio.addEventListener('ended',()=>{
    if (current?.station) { radioPlayer.failed(false); return; }
    if(current) current.position=0;
    step(1);
  });
  $('#listen-prev').addEventListener('click',()=>step(-1));
  $('#listen-next').addEventListener('click',()=>step(1));
  $('#listen-stop').addEventListener('click',()=>{closeTrack();(add.hidden ? title : add).focus({preventScroll:true});});

  return {
    navigate(previous, next) {
      if (previous==='listen' && next!=='listen') {
        radioDirectory?.update(false);
        if (!current?.station) audio.pause();
        side.hidden = back.hidden = true;
        if (!restoring && next !== 'settings') remember('pushState',next);
      }
      if (next!=='listen' || restoring) return;
      if (previous === 'listen') { if (section!=='home') goBack(); return; }
      if (previous === 'settings') return;
      remember('replaceState',previous);
      remember('pushState','listen');
      section = 'home';
      homeScroll = 0;
      opener = null;
      query.value = notice.textContent = '';
    },
    enter(focus) { render(); if (focus) title.focus({preventScroll:true}); },
    pause() { if (current?.station) closeTrack(); else audio.pause(); },
    suspend(persisted) {
      radioDirectory?.cancel();
      generation++;
      importing = add.disabled = false;
      closeTrack();
      if (!persisted) { tracks.length=recent.length=0; }
    }
  };
}

// Browser layout preferences only. No account identifiers, media data or URLs are stored here.
const KEY = 'cedar.web.preview.home.v1';
const branches = {
  browse: 'Browse chapters',
  'continue-shelf': 'Continue Watching',
  'home-my-list': 'My List',
};
const standardIDs = Object.keys(branches);
const siloBranches = {
  'continue-shelf': 'Continue Watching', 'home-my-list': 'My List', browse: 'Picks from Your Library',
  'home-movies': 'Movies', 'home-tv': 'TV Shows',
};
const siloIDs = Object.keys(siloBranches);
const heroStyles = { fade: 'Fade', card: 'Card', fullscreen: 'Fullscreen', off: 'Hidden' };
const carouselStyles = { fade:'Fade', card:'Card', fullscreen:'Fullscreen', parallax:'Parallax', off:'Hidden' };
const layouts = { standard: 'Standard', superHero: 'Super Hero', minimalist: 'Minimalist' };
const layoutNotes = {
  standard: 'Show more of your first branch beneath the hero.',
  superHero: 'Fill the window with artwork and leave a peek of the first branch.',
  minimalist: 'Scroll down to see your branches.',
};
const heroFacts = { genre:'Show Genres', description:'Show Description', ageRating:'Show Age Rating',
  releaseDate:'Show Release Date', mediaType:'Show Media Type', ratings:'Show Available Ratings' };
const detailStyles = { plain: 'Plain', capsules: 'Capsules', off: 'Hidden' };

// Same order and scales as HeroMetadataPresentation.home. No runtime, season
// count, scraped scores or generic provider scores relabelled as TMDB.
const ratingServices = {
  tmdb:'TMDB', imdb:'IMDb', trakt:'Trakt', rottentomatoes:'Rotten Tomatoes',
  rottentomatoesaudience:'Rotten Tomatoes Audience', metacritic:'Metacritic',
  letterboxd:'Letterboxd', anilist:'AniList',
};
const serviceIDs = Object.keys(ratingServices);
const chosenServices = ids => serviceIDs.filter(id => Array.isArray(ids) && ids.includes(id));
function scoreText(id, value) {
  const points = ['imdb','letterboxd'].includes(id);
  const ten = ['tmdb','trakt','imdb'].includes(id);
  if (!Number.isFinite(value) || value<0 || value>(ten?10:id==='letterboxd'?5:100)) return '';
  if (points) return value.toFixed(1);
  return Math.round(value*(ten?10:1))+(id==='metacritic'?'':'%');
}

// Bind to this slide only. The visible slide reads the same scoped metadata
// request as clear art; no extra provider call when paging or saving settings.
export function bindHeroFacts(home, target, item) {
  let source=item, stopped=false;
  const facts=el('span','hs-facts'), ratings=el('span','hs-scores');
  target.classList.add('hs-hero-lines');
  target.replaceChildren(facts,ratings);
  let width;
  function fit() {
    if (stopped || !target.clientWidth) return;
    width=target.clientWidth;
    facts.removeAttribute('data-compact');
    if (facts.scrollWidth<=width+1) return;
    // Prefer a single dotted line to a truncated chip. Scale within the
    // native minimum only if needed; wrap as a last resort for long text.
    for (const size of ['normal','small','smaller','minimum']) {
      facts.dataset.compact=size;
      if (facts.scrollWidth<=width+1) return;
    }
    facts.dataset.compact='wrap';
  }
  const observer=new ResizeObserver(()=>{
    if (width!==target.clientWidth) fit();
  });
  function draw() {
    if (stopped) return;
    const omit=(home.dataset.homeOmit || '').split(' ');
    const providers=(home.dataset.homeProviders || '').split(' ').filter(Boolean);
    facts.replaceChildren(); ratings.replaceChildren();
    function add(key,value) {
      if (!value || omit.includes(key)) return;
      const fact=el('span','hs-fact-'+key,value);
      fact.dir='auto';
      if (facts.childElementCount) {
        const dot=el('span','hs-separator','·');
        dot.setAttribute('aria-hidden','true');
        facts.append(dot);
      }
      facts.append(fact);
    }
    const year=source.year;
    if (/^(?:18|19|20|21)\d{2}$|^2200$/.test(year)) add('releaseDate',String(year));
    if (Array.isArray(source.genres)) {
      add('genre',source.genres.filter(g=>typeof g==='string' && g.trim()).slice(0,2).map(g=>g.trim()).join(', '));
    }
    const age=source.contentRating || source.certification;
    if (typeof age==='string' && age.trim().length<=20) add('ageRating',age.trim());
    const kind=item.type || item.kind;
    add('mediaType',kind==='movie'?'Movie':kind==='series'?'TV Show':'');
    if (!omit.includes('ratings')) {
      const max=home.clientWidth>=700 ? 7 : 5;
      for (const id of serviceIDs) {
        if (providers.length && !providers.includes(id)) continue;
        const fallback=id==='tmdb' && (source.ratingSource==='TMDB' ||
          (item.type && !source.ratingSource && (source.voteCount===undefined || source.voteCount>0))) ? source.rating:null;
        const score=scoreText(id,source.ratings?.[id] ?? fallback);
        if (!score) continue;
        const provider=ratingServices[id];
        const mark=el('span','hs-fact-ratings');
        mark.setAttribute('aria-label',provider+' rating '+score);
        const name=el('b','hs-provider',provider);
        name.dataset.service=id;
        mark.append(name,document.createTextNode(' '+score));
        ratings.append(mark);
        if (ratings.childElementCount>=max) break;
      }
    }
    facts.hidden=!facts.childElementCount;
    ratings.hidden=!ratings.childElementCount;
    target.hidden=facts.hidden && ratings.hidden;
    fit();
  }
  observer.observe(target);
  home.addEventListener('cedar:hero-facts',draw);
  draw();
  document.fonts?.ready.then(fit);
  return {
    enrich(data) {
      if (stopped || !data || data.type!==item.type) return;
      source={...item,...data};
      draw();
    },
    clear() {
      stopped=true;
      observer.disconnect();
      home.removeEventListener('cedar:hero-facts',draw);
      target.classList.remove('hs-hero-lines');
      target.replaceChildren();
    }
  };
}

// The server-facing document is only a set of saved rules. Never store an
// approved item ID, session, account, title list, credential, or media route.
const branchTypes = { both:'Movies & TV Shows', movies:'Movies', shows:'TV Shows' };
const branchSorts = {
  catalog:'Library order', alphabetical:'Title A–Z', alphabeticalDescending:'Title Z–A',
  newest:'Newest first', oldest:'Oldest first', topRated:'Top rated',
};
const branchStyles = { poster:'Poster', landscape:'Landscape' };
const limit = 12;
const listOf = (value, keys) => value && typeof value==='object' && !Array.isArray(value) &&
  Object.keys(value).length === keys.length && keys.every(key=>Object.hasOwn(value,key));
function labelSafe(text,size) {
  return typeof text==='string' && text===text.trim() && [...text].length<=size &&
    !/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]|:\/\//.test(text);
}
function validRule(row) {
  return listOf(row,['id','name','type','genre','decade','sort','style']) &&
    typeof row.id==='string' && /^custom-[a-f0-9]{16}$/.test(row.id) &&
    labelSafe(row.name,48) && row.name.length>0 && labelSafe(row.genre,64) &&
    typeof row.type==='string' && Object.hasOwn(branchTypes,row.type) &&
    (row.decade===0 || (Number.isInteger(row.decade) && row.decade>=1800 &&
      row.decade<=2200 && row.decade%10===0)) &&
    typeof row.sort==='string' && Object.hasOwn(branchSorts,row.sort) &&
    typeof row.style==='string' && Object.hasOwn(branchStyles,row.style);
}
function newRuleID() {
  return 'custom-'+Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('');
}
export function branchSnapshot(raw) { return ruleSnapshot(raw,siloIDs); }
function ruleSnapshot(raw,baseIDs) {
  const fail = () => { throw new TypeError('Invalid Home branches'); };
  if (!listOf(raw,['custom','order','hidden']) || !Array.isArray(raw.custom) ||
      raw.custom.length>limit || !raw.custom.every(validRule)) fail();
  const ids = new Set([...baseIDs, ...raw.custom.map(row=>row.id)]);
  const valid = list=>Array.isArray(list) && list.length<=ids.size &&
    list.every(id=>ids.has(id)) && new Set(list).size===list.length;
  if (ids.size!==baseIDs.length+raw.custom.length || !valid(raw.order) ||
      raw.order.length!==ids.size || !valid(raw.hidden)) fail();
  return {custom:raw.custom.map(row=>({...row})),order:[...raw.order],hidden:[...raw.hidden]};
}
const projectRules = prefs=>branchSnapshot({custom:prefs.custom??[],order:prefs.order,hidden:prefs.hidden});
const decadeOf = item=>Number.isInteger(item.year) ? Math.floor(item.year/10)*10 : 0;

// Operate on pre-authorized roots, never on flattened episodes or a global
// search. A missing genre or year cannot silently expand a saved selection.
function matchesRule(item,rule) {
  return (rule.type==='both' ? ['movie','series'].includes(item.kind) :
      rule.type==='movies' ? item.kind==='movie' : item.kind==='series') &&
    (!rule.genre || item.genres?.includes(rule.genre)) &&
    (!rule.decade || decadeOf(item)===rule.decade);
}

// Only suggest filters this catalog can actually fulfill. A suggestion is
// editable, not a saved list of title IDs or a new provider entitlement.
export function quickBranches(model) {
  const roots=model?.roots || [];
  const cards=[];
  function offer(name,type,sort,style='poster',genre='',decade=0) {
    if (cards.length>=5) return;
    const rule={name,type,genre,decade,sort,style};
    if (roots.some(item=>matchesRule(item,rule) &&
        (sort!=='topRated' || Number.isFinite(item.rating)) &&
        (sort!=='newest' || Number.isInteger(item.year)))) cards.push(rule);
  }
  offer('90s Laughs','movies','catalog','poster','Comedy',1990);
  offer('Family Movie Night','movies','catalog','poster','Family');
  offer('TV Dramas','shows','catalog','landscape','Drama');
  offer('Top Rated','both','topRated','landscape');
  offer('Newer Movies','movies','newest');
  offer('TV A–Z','shows','alphabetical','landscape');
  offer('Movies A–Z','movies','alphabetical');
  return cards;
}

export function matchingBranch(model,rule) {
  if (!validRule(rule) || !model?.roots) return [];
  const titles=model.roots.filter(item=>matchesRule(item,rule));
  if (['alphabetical','alphabeticalDescending'].includes(rule.sort)) {
    const collator=new Intl.Collator(undefined,{sensitivity:'base',numeric:true});
    const direction=rule.sort==='alphabetical'?1:-1;
    titles.sort((a,b)=>direction*collator.compare(a.title,b.title));
  } else if (rule.sort!=='catalog') {
    const field=rule.sort==='topRated'?'rating':'year';
    const direction=rule.sort==='oldest'?1:-1;
    titles.sort((a,b)=>{
      const av=a[field],bv=b[field],okA=Number.isFinite(av),okB=Number.isFinite(bv);
      return okA && okB ? direction*(av-bv) : Number(okB)-Number(okA);
    });
  }
  return titles;
}

// A single local browser profile, separate from every signed-in library.
// Local slots reference built-in rows or positions in custom[], never media IDs.
// Group labels are local only. No provider data or title art is copied to storage.
const discoveryTitles={
  'trending-movies':'Trending Movies','trending-series':'Trending TV Shows',
  'popular-movies':'Popular Movies','top-rated-series':'Top Rated TV Shows',
};
const discoveryIDs=Object.keys(discoveryTitles);
const discoverySorts={catalog:'Home order',alphabetical:'Title A–Z',alphabeticalDescending:'Title Z–A',
  newest:'Newest first',oldest:'Oldest first'};
function discoveryName({type,decade,sort}) {
  return (decade?decade+'s ':'')+branchTypes[type]+' · '+discoverySorts[sort];
}
const groupIDs=Array.from({length:6},(_,i)=>'group-'+(i+1));
const shapes={landscape:'Landscape',square:'Square',poster:'Poster'};
const validGroupName=name=>labelSafe(name,36) && /[\p{L}\p{N}]/u.test(name) &&
  /^[\p{L}\p{M}\p{N} &'’(),+!\-]+$/u.test(name) && !/[a-zA-Z0-9]{25}/.test(name);
function discoverySnapshot({order,hidden,custom,groups=[]}) {
  const fail=()=>{throw new TypeError('Invalid Branch Group');};
  if (!Array.isArray(groups) || groups.length>groupIDs.length) fail();
  const groupKeys=groups.map(group=>group?.id);
  const snapshot=ruleSnapshot({order,hidden,custom},[...discoveryIDs,...groupKeys]);
  if (!groups.length) return snapshot;
  const choices=new Set([...discoveryIDs,...snapshot.custom.map(rule=>rule.id)]);
  const names=new Set([...Object.values(discoveryTitles),...snapshot.custom.map(rule=>rule.name)].map(name=>name.toLowerCase()));
  snapshot.groups=groups.map(group=>{
    if (!listOf(group,['id','name','shape','members']) || !groupIDs.includes(group.id) ||
        !validGroupName(group.name) || names.has(group.name.toLowerCase()) ||
        typeof group.shape!=='string' || !Object.hasOwn(shapes,group.shape) ||
        !Array.isArray(group.members) || !group.members.length || group.members.length>choices.size ||
        !group.members.every(id=>choices.has(id)) || new Set(group.members).size!==group.members.length) fail();
    names.add(group.name.toLowerCase());
    return {...group,members:[...group.members]};
  });
  return snapshot;
}
function defaultDiscovery() {return {order:[...discoveryIDs],hidden:[],custom:[]};}
function encodeDiscovery(input) {
  const {custom,order,hidden,groups}=discoverySnapshot(input);
  const slot=id=>discoveryIDs.includes(id)||groupIDs.includes(id)?id:custom.findIndex(rule=>rule.id===id);
  const folders=groups?.map(group=>({...group,members:group.members.map(slot)}));
  return {...(folders?{groups:folders}:{}),order:order.map(slot),hidden:hidden.map(slot),custom:custom.map(({type,decade,sort,style})=>{
    if (!Object.hasOwn(discoverySorts,sort)) throw new TypeError('Invalid Home ordering');
    return {type,decade,sort,style};
  })};
}
function decodeDiscovery(input) {
  const fail=()=>{throw new TypeError('Invalid discovery layout');};
  if (!(listOf(input,['order','hidden','custom']) || listOf(input,['order','hidden','custom','groups'])) ||
      !Array.isArray(input.custom) || input.custom.length>limit) fail();
  const custom=input.custom.map((rule,index)=>{
    if (!listOf(rule,['type','decade','sort','style']) || typeof rule.sort!=='string' ||
        !Object.hasOwn(discoverySorts,rule.sort) || typeof rule.type!=='string' || !Object.hasOwn(branchTypes,rule.type) ||
        !Number.isInteger(rule.decade)) fail();
    return {...rule,id:'custom-'+index.toString(16).padStart(16,'0'),name:discoveryName(rule),genre:''};
  });
  const restore=list=>{
    if (!Array.isArray(list)||list.length>discoveryIDs.length+limit+groupIDs.length) fail();
    return list.map(slot=>discoveryIDs.includes(slot)||groupIDs.includes(slot)?slot:Number.isInteger(slot)?custom[slot]?.id:fail());
  };
  const {groups=[]}=input;
  if (!Array.isArray(groups) || groups.length>groupIDs.length) fail();
  return discoverySnapshot({custom,order:restore(input.order),hidden:restore(input.hidden),
    groups:groups.map(group=>({...group,members:restore(group.members)}))});
}
export function createDiscoveryPreferences(storage=browserStorage()) {
  const key=KEY+'.local.discovery';
  let saved=defaultDiscovery(),raw;
  try {raw=storage?.getItem(key);} catch {storage=null;}
  if (typeof raw==='string' && raw.length<=4096) {
    try {saved=decodeDiscovery(JSON.parse(raw));} catch {} // ignore malformed local data
  }
  let persistent=!!storage;
  return {
    get:()=>discoverySnapshot(saved),
    isPersistent:()=>persistent,
    save(next){
      const encoded=encodeDiscovery(next);
      saved=decodeDiscovery(encoded);
      try {storage?.setItem(key,JSON.stringify(encoded));persistent=!!storage;}
      catch {persistent=false;}
      return persistent;
    },
  };
}
function discoveryModel(rows) {
  const unique=new Map();
  for (const row of rows) for (const item of row.items) {
    if (!unique.has(item.id)) unique.set(item.id,{kind:item.type,title:item.title,item,
      year:/^(?:18|19|20|21)\d{2}$|^2200$/.test(item.year)?Number(item.year):null});
  }
  return {roots:[...unique.values()],discovery:true};
}
function orderedDiscovery(rows,model,prefs) {
  const byID=new Map(rows.filter(row=>discoveryIDs.includes(row.id)).map(row=>[row.id,row]));
  for (const rule of prefs.custom) {
    const items=matchingBranch(model,rule).map(root=>root.item);
    if (items.length) byID.set(rule.id,{title:rule.name,style:rule.style,items});
  }
  // Groups contain only ordinary leaf rows from the current discovery scope.
  // Hiding a member hides it here too; an unavailable leaf can't borrow another.
  for (const group of prefs.groups || []) {
    const folders=group.members.filter(id=>!prefs.hidden.includes(id)).map(id=>byID.get(id)).filter(Boolean);
    if (folders.length) byID.set(group.id,{title:group.name,shape:group.shape,folders});
  }
  const visible=prefs.order.filter(id=>!prefs.hidden.includes(id)).map(id=>byID.get(id)).filter(Boolean);
  // Preserve any new provider rows that this client does not recognize yet.
  return visible.concat(rows.filter(row=>!discoveryIDs.includes(row.id)));
}

function guestHome(input, siloHome = false) {
  const ids = siloHome ? siloIDs : standardIDs;
  const list = values => Array.isArray(values) ? values.filter(id => ids.includes(id)) : [];
  const name = typeof input?.name === 'string'
    ? input.name.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, 32).replace(/[\ud800-\udbff]$/, '')
    : '';
  const omitted = siloHome && Array.isArray(input?.omitFacts)
    ? Object.keys(heroFacts).filter(key=>input.omitFacts.includes(key)) : siloHome && !input ? ['ratings'] : [];
  const providers=siloHome ? chosenServices(input?.ratingProviderIDs):[];
  return {
    ...(providers.length && providers.length<serviceIDs.length ? {ratingProviderIDs:providers} : {}),
    ...(omitted.length ? {omitFacts:omitted} : {}),
    name: name || (siloHome ? 'This Browser' : 'Guest'),
    // Before layouts were independent, Fullscreen also controlled the height.
    layout: Object.keys(layouts).includes(input?.layout) ? input.layout :
      input?.layout === undefined && input?.hero === 'fullscreen' ? 'minimalist' : 'standard',
    hero: Object.keys(siloHome ? carouselStyles : heroStyles).includes(input?.hero) ? input.hero : 'fade',
    ...(siloHome && input?.autoRotate === true ? {autoRotate:true} : {}),
    details: Object.keys(detailStyles).includes(input?.details) ? input.details : siloHome?'capsules':'plain',
    order: [...new Set([...list(input?.order), ...ids])],
    hidden: [...new Set(list(input?.hidden))],
  };
}

function browserStorage() {
  try { return globalThis.localStorage; }
  catch { return null; }
}

export function createHomePreferences(storage = browserStorage(), siloHome = false) {
  const normalize = raw => guestHome(raw,siloHome);
  // Keep the richer branch set from being truncated by a later guest edit.
  const key = siloHome ? KEY + '.library' : KEY;
  let raw;
  try { raw = storage?.getItem(key); }
  catch { storage = null; } // Do not overwrite a layout that couldn't be read.
  let prefs = normalize();
  if (typeof raw === 'string' && raw.length <= 4096) {
    try { prefs = normalize(JSON.parse(raw)); }
    catch { /* Ignore malformed preferences until an explicit save. */ }
  }
  let persistent = Boolean(storage);
  function commit(next) {
    prefs = normalize(next);
    try {
      if (next) storage?.setItem(key, JSON.stringify(prefs));
      else storage?.removeItem(key);
      persistent = Boolean(storage);
    } catch { persistent = false; }
    return persistent;
  }
  return {
    get: () => normalize(prefs),
    save: commit,
    reset: () => commit(null),
    isPersistent: () => persistent,
  };
}

// The hero is pinned, and inactive branches keep their slots while visible ones move.
export function moveHomeBranch(prefs, id, direction, siloHome = false) {
  const next = guestHome(prefs,siloHome);
  if (siloHome && prefs?.custom) Object.assign(next,projectRules(prefs));
  return moveVisible(next,id,direction);
}
function moveVisible(next,id,direction) {
  const visible = next.order.filter(key => !next.hidden.includes(key));
  const index = visible.indexOf(id);
  if (index < 0 || ![-1, 1].includes(direction) || !visible[index + direction]) return next;
  const a = next.order.indexOf(id), b = next.order.indexOf(visible[index + direction]);
  [next.order[a], next.order[b]] = [next.order[b], next.order[a]];
  return next;
}

function el(tag, style, text) {
  const node = document.createElement(tag);
  if (style) node.className = style;
  if (text) node.textContent = text;
  return node;
}
function button(label, style) {
  const node = el('button', style, label);
  node.type = 'button';
  return node;
}
function picker(label, id, options) {
  const row = el('label', 'hs-picker', label);
  const select = el('select');
  select.id = id;
  for (const [value, title] of Object.entries(options)) select.append(new Option(title, value));
  row.append(select);
  return row;
}

// A separate sheet keeps the containing Home draft untouched until Add /
// Apply. Closing Home without Save discards all edits, including deletions.
function editRule({model,active,initial,names,existing,finish}) {
  const sheet=el('dialog','dialog hs-editor');
  sheet.id='branch-editor';
  sheet.setAttribute('aria-labelledby','branch-title');
  const editing=!!initial;
  const id=initial?.id || newRuleID();
  const heading=el('h2','',editing?'Edit Branch':'New Branch');
  heading.id='branch-title';
  const name=el('input');
  name.type='text';
  name.id='branch-name';
  name.maxLength=96;
  name.autocomplete='off';
  name.placeholder='e.g. Family Movie Night';
  name.value=initial?.name || '';
  const caption=el('label','hs-profile','Branch name');
  caption.append(name);
  const fields=el('div','hs-rule-fields');
  const refine=el('details','hs-refine');
  const summary=el('summary','','Refine Results');
  const advanced=el('div','hs-advanced');
  refine.append(summary,advanced);
  refine.open=true;
  const select=(title,key,values,target=fields)=>{
    const label=picker(title,'branch-'+key,values);
    const input=label.querySelector('select');
    if (initial) input.value=String(initial[key]);
    target.append(label);
    return input;
  };
  const type=select('Content','type',branchTypes);
  const genre=select('Genre','genre',{'':'All genres'});
  const genres=[...new Set(model.roots.flatMap(item=>item.genres || []))]
    .filter(tag=>tag && labelSafe(tag,64)).sort((a,b)=>a.localeCompare(b));
  for (const tag of genres) genre.add(new Option(tag,tag));
  if (initial?.genre && !genres.includes(initial.genre)) genre.add(new Option(initial.genre+' (unavailable)',initial.genre));
  genre.value=initial?.genre||'';
  if (model.discovery) {
    genre.parentElement.hidden=true;
    name.readOnly=true;
    name.setAttribute('aria-label','Automatic branch name');
    caption.firstChild.textContent='Automatic branch name';
  }
  const decade=select('Decade','decade',{0:'All decades'},advanced);
  const decades=[...new Set(model.roots.map(decadeOf).filter(Boolean))].sort((a,b)=>b-a);
  for (const d of decades) decade.add(new Option(d+'s',String(d)));
  if (initial?.decade && !decades.includes(initial.decade))
    decade.add(new Option(initial.decade+'s (unavailable)',String(initial.decade)));
  decade.value=String(initial?.decade||0);
  const sort=select('Sort by','sort',model.discovery?discoverySorts:branchSorts,advanced);
  const style=select('Row style','style',branchStyles);
  fields.append(refine);
  const matches=el('div','hs-match');
  matches.setAttribute('role','status');
  const help=el('p','hs-note',model.discovery ? 'Matches come from today’s Home titles. The branch name follows your filters. Save in Home & Branches to keep it in this browser.' : 'Matches update with your library. Choose Save in Home & Branches to keep these changes.');
  const error=el('p','hs-status');
  error.setAttribute('role','alert');
  const footer=el('div','hs-footer');
  const cancel=button('Cancel','secondary');
  const submit=button(editing?'Apply':'Add','primary');
  const remove=button('Remove','hs-reset hs-delete');
  remove.hidden=!editing;
  let confirming=false;
  if (editing) {
    footer.append(remove,cancel,submit);
    sheet.append(heading,caption,fields,matches,help,error,footer);
  } else {
    // A nested sheet edits only this draft. Starting with a preset never
    // silently submits it or replaces a name the user has already typed.
    const header=el('div','hs-editor-nav');
    header.append(cancel,heading,submit);
    sheet.classList.add('hs-create-sheet');
    sheet.append(header);
    let automatic='';
    const used=new Set(names.map(n=>n.toLocaleLowerCase()));
    function unique(title) {
      for (let i=1;i<=used.size+1;i++) {
        const suffix=i===1?'':' '+i;
        const value=[...title].slice(0,48-suffix.length).join('').trimEnd()+suffix;
        if (!used.has(value.toLocaleLowerCase())) return value;
      }
    }
    function use(rule) {
      if (!active()) return sheet.close();
      if (!name.value.trim() || name.value===automatic) name.value=automatic=unique(rule.name);
      type.value=rule.type;
      genre.value=rule.genre;
      decade.value=String(rule.decade);
      sort.value=rule.sort;
      style.value=rule.style;
      update();
      matches.scrollIntoView({block:'nearest',behavior:'instant'});
    }
    const presets=quickBranches(model);
    if (presets.length) {
      const quick=el('div','hs-quick');
      quick.setAttribute('role','group');
      quick.setAttribute('aria-label','Quick Add');
      for (const rule of presets) {
        const choice=button('','hs-preset');
        const traits=[rule.decade?rule.decade+'s':'',rule.genre,rule.type==='both'?'Movies & TV':branchTypes[rule.type]];
        choice.append(el('strong','',rule.name),el('small','',traits.filter(Boolean).join(' · ')));
        choice.addEventListener('click',()=>use(rule));
        quick.append(choice);
      }
      sheet.append(el('h3','','Quick Add'),quick);
    }
    // Offer real library lists and copies of existing rules, not a link to
    // an unavailable remote catalog. Missing filters must never broaden.
    const lists=['movies','shows'].map(type=>({
      type,name:branchTypes[type],genre:'',decade:0,sort:'catalog',style:'poster'
    })).concat(existing).filter(rule=>model.roots.some(item=>matchesRule(item,rule)));
    if (lists.length) {
      const from=picker(model.discovery?'Home Lists':'Library Lists','branch-list',{'':'Choose a list or branch…'});
      const source=from.querySelector('select');
      for (const [i,rule] of lists.entries()) source.add(new Option(rule.name,String(i)));
      source.addEventListener('change',()=>{
        if (source.value==='') return;
        const rule=lists[Number(source.value)];
        source.value='';
        if (rule) use(rule);
      });
      sheet.append(from);
    }
    sheet.append(el('h3','','Build Your Own'),caption,fields,matches,help,error);
  }
  document.body.append(sheet);
  function values() {
    return {id,name:name.value.trim(),type:type.value,genre:genre.value,decade:Number(decade.value),
      sort:sort.value,style:style.value};
  }
  function update() {
    if (!active()) return sheet.close();
    confirming=false; remove.textContent='Remove';
    error.textContent='';
    if (model.discovery) name.value=discoveryName(values());
    const rows=matchingBranch(model,{...values(),name:'Preview'});
    matches.replaceChildren(el('strong','',rows.length===1?'1 matching title':rows.length+' matching titles'));
    if (rows.length) {
      const preview=el('p','',rows.slice(0,3).map(row=>row.title).join(' · ')+(rows.length>3?' …':''));
      preview.dir='auto'; matches.append(preview);
    } else matches.append(el('p','','Choose a different filter. Empty branches are hidden on Home.'));
    submit.disabled=!rows.length && !editing;
  }
  function done(row) {
    if (!active()) return sheet.close();
    sheet.close(); sheet.remove();
    finish(row);
  }
  remove.addEventListener('click',()=>{
    if (confirming) return done(null);
    confirming=true;
    remove.textContent='Remove now';
    error.textContent='Remove this branch? Your library stays unchanged.';
  });
  cancel.addEventListener('click',()=>sheet.close());
  submit.addEventListener('click',()=>{
    const rule=values();
    if (!validRule(rule) || names.some(n=>n.toLocaleLowerCase()===rule.name.toLocaleLowerCase())) {
      error.textContent=!validRule(rule) ? 'Enter a name up to 48 characters without links.' : 'Choose a different name. This one is already in use.';
      if (model.discovery) {error.textContent='This branch already exists. Change the content, decade or sort order.';type.focus();}
      else name.focus();
      return;
    }
    done(rule);
  });
  name.addEventListener('keydown',e=>{
    if (e.key==='Enter' && !e.isComposing) { e.preventDefault(); submit.click(); }
  });
  name.addEventListener('input',update);
  fields.addEventListener('change',update);
  sheet.addEventListener('close',()=>sheet.remove(),{once:true});
  update(); sheet.showModal();
  if (editing) (model.discovery?type:name).focus({preventScroll:true});
  else sheet.scrollTop=0;
  return sheet;
}

// Web-only, one active Home branch per folder. The outer Home sheet owns Save.
function editGroup({initial,id,choices,names,active,finish}) {
  const sheet=el('dialog','dialog hs-editor hs-create-sheet');
  sheet.id='branch-group-editor';
  const heading=el('h2','',initial?'Edit Branch Group':'New Branch Group');
  heading.id='branch-group-heading';
  sheet.setAttribute('aria-labelledby',heading.id);
  const nav=el('div','hs-editor-nav');
  const cancel=button('Cancel','secondary'), submit=button(initial?'Apply':'Add','primary');
  nav.append(cancel,heading,submit);
  const label=el('label','hs-profile','Title');
  const name=el('input');name.type='text';name.id='branch-group-name';name.maxLength=36;
  name.autocomplete='off';name.placeholder='Weekend Watch';name.value=initial?.name||'';
  label.append(name);
  const shape=picker('Card Shape','branch-group-shape',shapes);
  const select=shape.querySelector('select'); select.value=initial?.shape||'landscape';
  const folders=el('ol','hs-group-members');
  const help=el('p','hs-note','Each folder opens one Home branch. Hidden and empty branches won’t appear. This group stays in this browser.');
  const error=el('p','hs-status');error.setAttribute('role','alert');
  const remove=button('Remove Group','hs-reset hs-delete');
  remove.hidden=!initial;
  const members=initial?[...initial.members]:[];
  let confirm=false;
  function refresh(focusID,direction) {
    confirm=false;remove.textContent='Remove Group';error.textContent='';
    const order=[...members,...choices.map(row=>row.id).filter(key=>!members.includes(key))];
    folders.replaceChildren(...order.map(key=>{
      const row=el('li','hs-row');
      row.dataset.member=key;
      const choice=choices.find(item=>item.id===key);
      const check=el('input');check.type='checkbox';check.checked=members.includes(key);
      check.setAttribute('aria-label',choice.title);
      const label=el('label','hs-visibility');label.append(check,el('span','',choice.title));
      row.append(label);
      check.addEventListener('change',()=>{
        if (check.checked) members.push(key);
        else members.splice(members.indexOf(key),1);
        refresh(key);
      });
      const pos=members.indexOf(key);
      if (pos>=0) for (const [dir,step] of [['up',-1],['down',1]]) {
        const move=button('','hs-move');
        move.dataset.move=dir;
        move.setAttribute('aria-label','Move '+choice.title+' '+dir);
        move.disabled=!members[pos+step];
        move.addEventListener('click',()=>{
          [members[pos],members[pos+step]]=[members[pos+step],members[pos]];
          refresh(key,dir);
        });
        row.append(move);
      }
      return row;
    }));
    if (focusID) {
      const row=folders.querySelector('[data-member="'+focusID+'"]');
      const target=direction && row.querySelector('[data-move="'+direction+'"]:enabled');
      (target||row.querySelector('input')).focus();
    }
    submit.disabled=!members.length;
  }
  function done(group) {
    if (!active()) return sheet.close();
    sheet.close();sheet.remove();finish(group);
  }
  cancel.addEventListener('click',()=>sheet.close());
  submit.addEventListener('click',()=>{
    const title=name.value.trim().normalize('NFC');
    if (!validGroupName(title)||names.some(n=>n.toLowerCase()===title.toLowerCase())) {
      error.textContent=validGroupName(title)?'That title is already in use.':'Use a short title with letters or numbers, without links.';
      name.focus();return;
    }
    done({id,name:title,shape:select.value,members});
  });
  remove.addEventListener('click',()=>{
    if (confirm) return done(null);
    confirm=true;remove.textContent='Remove now';
    error.textContent='Remove this group? Its individual branches will stay on Home.';
  });
  sheet.append(nav,label,error,shape,el('h3','','Folders'),help,folders,remove);
  sheet.addEventListener('close',()=>sheet.remove(),{once:true});
  refresh();
  document.body.append(sheet);sheet.showModal();
  return sheet;
}

// One clock serves whichever catalog is currently visible. Never click a
// control synthetically: moving between titles must not open a player.
function heroClock(home) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(hover:hover)');
  const root = document.documentElement;
  let timer, enabled=false, pressing=false, trialRotation=null;
  if(document.querySelector('meta[name="cedar-home-trial"]')){
    window.addEventListener('cedar:trial-rotation',event=>{
      trialRotation=typeof event.detail==='boolean'?event.detail:null;
      schedule();
    });
    new MutationObserver(schedule).observe(home,{attributes:true,attributeFilter:['data-discover','data-home-no-feature']});
  }
  function schedule() {
    clearTimeout(timer);
    const rotate=trialRotation!==null&&home.hasAttribute('data-discover') ?
      trialRotation&&!home.hasAttribute('data-home-no-feature') : enabled;
    if (rotate && !reduced.matches && !document.hidden && root.dataset.reduceMotion!=='true' &&
        root.dataset.cedarView==='home' && !pressing) timer=setTimeout(advance,8000);
  }
  function advance() {
    const target=home.querySelector(home.hasAttribute('data-discover') ? '#cd-feature' : '#spotlight');
    const bounds=target?.getBoundingClientRect();
    if (bounds && bounds.width && bounds.bottom>bounds.height/2 && bounds.top<innerHeight/2 &&
        !target.matches(':focus-within') && !(hover.matches && target.matches(':hover')) &&
        !target.querySelector('[aria-busy=true]') && !document.querySelector('dialog[open]') &&
        ![...document.querySelectorAll('video')].some(video=>!video.paused)) {
      target.dispatchEvent(new Event('cedar:hero-next'));
    }
    schedule();
  }
  const prefs=new MutationObserver(schedule);
  prefs.observe(root,{attributes:true,attributeFilter:['data-cedar-view','data-reduce-motion']});
  reduced.addEventListener('change',schedule);
  document.addEventListener('visibilitychange',()=>{pressing=false;schedule();});
  document.addEventListener('pointerdown',()=>{pressing=true;schedule();},true);
  for (const event of ['pointerup','pointercancel']) {
    document.addEventListener(event,()=>{pressing=false;schedule();},true);
  }
  for (const event of ['keydown','scroll','focusout','close','pointerout']) {
    document.addEventListener(event,schedule,{capture:true,passive:true});
  }
  return value=>{if (value!==enabled) {enabled=value;schedule();}};
}

function mountHomeLayout(home, siloHome) {
  const rotate=siloHome ? heroClock(home) : null;
  const ids = siloHome ? siloIDs : standardIDs;
  const labels = siloHome ? siloBranches : branches;
  // Direct-only branches participate in the same visibility, focus and ordering
  // rules as existing rails. They stay empty until the approved catalog arrives.
  for (const id of ids.filter(id => !standardIDs.includes(id))) {
    const section = el('section','shelf');
    section.id = id;
    section.hidden = true;
    const title = el('h2','',labels[id]);
    title.id = id + '-title';
    section.setAttribute('aria-labelledby',title.id);
    section.append(title,el('div','rail'));
    home.append(section);
  }
  const hero = home.querySelector('#spotlight');
  const saved = el('section', 'shelf');
  saved.id = 'home-my-list';
  const heading = el('h2', '', branches[saved.id]);
  heading.id = 'home-my-list-title';
  saved.setAttribute('aria-labelledby', heading.id);
  const rail = el('div', 'rail');
  saved.append(heading, rail);
  const empty = el('section', 'empty-state');
  const customize = button('Customize Home', 'secondary');
  customize.dataset.homeSetup = '';
  const library = button('Open Library', 'primary');
  library.dataset.view = 'library';
  const actions = el('div', 'actions');
  actions.append(library, customize);
  empty.append(el('h1', '', 'Nothing on Home yet'),
    el('p', '', 'Choose a branch to show here, or visit your Library to save a title.'), actions);
  const warning = el('p', 'hs-warning');
  warning.setAttribute('role', 'status');
  home.append(saved, empty, warning);

  const menu = document.querySelector('.sidebar-context');
  const rows = new Map(ids.map(id => {
    const node = document.getElementById(id);
    const link = menu?.querySelector('[data-jump="' + id + '"]') || button(labels[id], 'section-link');
    link.dataset.jump = id;
    return [id, { node, link }];
  }));
  // Keyboard focus must travel along the actual visible rail without scrolling
  // a focused card behind the fixed mobile tab bar or bouncing the full page.
  home.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey ||
        !event.target.matches('.tile')) return;
    const rail = event.target.closest('.rail');
    if (!rail) return;
    const buttons = [...rail.querySelectorAll('.tile:not(:disabled):not([hidden])')];
    const i = buttons.indexOf(event.target);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 :
      event.key === 'ArrowLeft' ? i - 1 : event.key === 'ArrowRight' ? i + 1 : null;
    if (i < 0 || next == null) return;
    event.preventDefault();
    const target = buttons[next];
    if (!target) return;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
  });
  menu?.addEventListener('click', event => {
    const link = event.target.closest('button[data-jump]');
    if (!link || link.hidden) return;
    const destination = document.getElementById(link.dataset.jump);
    if (!destination || !home.contains(destination)) return;
    destination.querySelector('button.tile:not(:disabled), .actions button:not(:disabled)')?.focus({ preventScroll: true });
  });
  let lastOrder, lastSaved = [];
  return (prefs, persistent, source) => {
    // Preserve keyboard focus & scroll position on periodic playback checkpoints.
    const tiles = [...document.querySelectorAll('[data-cards="my-list"] > .tile')];
    if (tiles.length !== lastSaved.length || tiles.some((tile, i) => tile !== lastSaved[i])) {
      rail.replaceChildren(...tiles.map(tile => {
        const copy = tile.cloneNode(true);
        // Event listeners are not copied. Preserve the in-app title fallback
        // instead of showing a broken image if a saved poster expires.
        for (const image of copy.querySelectorAll('img[data-shared-poster]')) {
          image.onerror = () => { image.hidden = true; };
          image.onload = () => {
            image.dataset.aspect = image.naturalWidth >= image.naturalHeight*1.25 ? 'landscape' : 'portrait';
          };
        }
        return copy;
      }));
      lastSaved = tiles;
    }
    saved.hidden = tiles.length === 0;
    const live=source?.active() ? prefs.custom || [] : [];
    const rules=new Map(live.map(rule=>[rule.id,rule]));
    for (const [id,entry] of rows) {
      if (!entry.custom || rules.has(id)) continue;
      entry.release(entry.node);
      entry.node.remove();
      entry.link.remove();
      rows.delete(id);
      lastOrder=null;
    }
    for (const [id,rule] of rules) {
      let row=rows.get(id);
      if (!row) {
        const node=el('section','shelf');
        node.id=id;
        node.dataset.customBranch='';
        node.hidden=true;
        const title=el('h2');
        title.id=id+'-title';
        title.dir='auto';
        node.setAttribute('aria-labelledby',title.id);
        node.append(title,el('div','rail'));
        const link=button('','section-link');
        link.dataset.jump=id;
        link.dir='auto';
        row={node,link,title,custom:true,release:source.release};
        rows.set(id,row);
        lastOrder=null;
      }
      const key=JSON.stringify([rule,source.thumbnailsHidden()]);
      if (row.key===key && row.model===source.model) continue;
      row.title.textContent=row.link.textContent=rule.name;
      row.model=source.model;
      row.key=key;
      source.paint(row.node,matchingBranch(source.model,rule),rule.style==='landscape');
    }
    if (lastOrder !== prefs.order.join()) {
      for (const id of prefs.order) {
        if (!rows.has(id)) continue;
        const { node, link } = rows.get(id);
        home.insertBefore(node, empty);
        menu?.insertBefore(link, menu.querySelector('[data-home-setup]'));
      }
      lastOrder = prefs.order.join();
    }
    home.dataset.homeLayout = prefs.layout;
    home.toggleAttribute('data-home-no-feature',prefs.hero==='off');
    home.dataset.homeOmit=(prefs.omitFacts||[]).join(' ');
    rotate?.(prefs.hero!=='off' && prefs.autoRotate===true);
    // Hidden applies to a signed-in catalog, never to signing in again.
    // Resolve this during every render, including a Settings update or reload.
    const recovery = siloHome && !home.dataset.privateHome && prefs.hero === 'off';
    home.dataset.homeHero = recovery ? 'fade' : prefs.hero;
    home.dataset.homeDetails = recovery ? 'plain' : prefs.details;
    home.dataset.homeProviders = (prefs.ratingProviderIDs || []).join(' ');
    home.dispatchEvent(new Event('cedar:hero-facts'));
    hero.hidden = home.dataset.homeHero === 'off';
    const heroLink = menu?.querySelector('[data-jump="spotlight"]');
    if (heroLink) heroLink.hidden = hero.hidden;
    let hasContent = !hero.hidden;
    for (const [id, { node, link }] of rows) {
      // The player and library own 'hidden'; never reveal an empty branch.
      node.toggleAttribute('data-home-suppressed', prefs.hidden.includes(id));
      link.hidden = node.hidden || prefs.hidden.includes(id);
      if (!link.hidden) hasContent = true;
    }
    empty.hidden = hasContent;
    warning.textContent = persistent ? '' : 'Home changes last only until this page reloads.';
  };
}

export function mountHomeSetup(host, { storage, onClose, onChange, browseTitle, branchStore, discoveryHome = false, siloHome = false } = {}) {
  const state = createHomePreferences(storage,siloHome);
  const apply = mountHomeLayout(document.getElementById('view-home'),siloHome);
  const dialog = host.closest('dialog');
  const initialHost=host.parentElement;
  let inlineDone;
  const close = saved => {
    if (inlineDone) {
      inline.back();
      setDraft(current());
      if (saved===true) status.textContent='Home saved.';
      inlineDone();
    } else if (onClose) onClose();
    else dialog?.close();
  };
  const name = el('input');
  name.type = 'text';
  name.id = 'home-profile-name';
  name.maxLength = 32;
  name.placeholder = siloHome ? 'This Browser' : 'Guest';
  name.autocomplete = 'off';
  const profile = el('label', 'hs-profile', 'Display name');
  profile.append(name);
  const hero = picker('Style', 'home-hero-style', siloHome ? carouselStyles : heroStyles);
  const layout = picker('Layout', 'home-layout', layouts);
  const layoutSelect = layout.querySelector('select');
  // Minimalist and Super Hero share the compact rendering. Don't show two
  // names for the same layout or overwrite a desktop choice on rotation.
  const phone = matchMedia('(max-width:800px), (max-width:960px) and (max-height:500px) and (pointer:coarse)');
  function syncLayouts() {
    const options=Object.entries(layouts).filter(([key])=>!phone.matches || key!=='minimalist');
    layoutSelect.replaceChildren(...options.map(([key,label])=>new Option(label,key)));
    layoutSelect.value=phone.matches && draft.layout==='minimalist'?'superHero':draft.layout;
    describeLayout();
  }
  const description = el('p', 'hs-note hs-layout-note');
  description.id = 'home-layout-description';
  description.setAttribute('aria-live', 'polite');
  layoutSelect.setAttribute('aria-describedby', description.id);
  const details = siloHome ? el('div','hs-detail-style') : picker('Details', 'home-hero-details', detailStyles);
  if (siloHome) details.append(picker('Details','home-hero-details',detailStyles).querySelector('select'));
  const heroSelect = hero.querySelector('select'), detailSelect = details.querySelector('select');
  layoutSelect.setAttribute('aria-label', 'Home Layout');
  heroSelect.setAttribute('aria-label', 'Hero style');
  detailSelect.setAttribute('aria-label', 'Hero details');
  function group(title, ...rows) {
    const section = el('section', 'hs-group');
    const card = el('div', 'hs-card');
    card.append(...rows);
    section.append(el('h3', '', title), card);
    return section;
  }
  const homeGroup = group('Home', layout);
  homeGroup.append(description);
  const heroGroup = group('Hero', hero, details);
  const auto=el('input');
  auto.type='checkbox';
  auto.id='home-auto-rotate';
  auto.setAttribute('role','switch');
  const fields=el('details','hs-metadata');
  const switches=[];
  const services=el('details','hs-rating-services');
  const serviceSummary=el('summary');
  const providerChecks=[];
  const styleButtons=[];
  const helper=el('small','hs-style-help');
  function nativeSwitch(key,title,container) {
    const control=el('input');
    control.type='checkbox'; control.value=key;
    control.setAttribute('role','switch');
    const line=el('label','hs-rotate hs-visibility');
    line.append(control,el('span','',title));
    container.append(line);
    return control;
  }
  function syncServices() {
    const count=providerChecks.filter(control=>control.checked).length;
    serviceSummary.textContent='Rating Services · '+(count===providerChecks.length?'All':count+' of '+providerChecks.length);
    services.hidden=!switches.find(input=>input.value==='ratings')?.checked;
  }
  if (siloHome) {
    const row=el('label','hs-rotate hs-visibility');
    const label=el('span','','Auto-Rotate Hero');
    label.append(el('small','','Advance after 8 seconds without interaction'));
    row.append(auto,label);
    hero.after(row);
    const group=el('div','hs-segments');
    group.setAttribute('role','group'); group.setAttribute('aria-label','Details Style');
    for (const id of ['capsules','plain']) {
      const choice=button(detailStyles[id],'');
      choice.addEventListener('click',()=>{ detailSelect.value=id; describeLayout(); });
      group.append(choice);
      styleButtons.push([id,choice]);
    }
    detailSelect.hidden=true;
    details.replaceChildren(el('h3','','Details Style'),group,helper,detailSelect);
    fields.append(el('summary','','Hero metadata'),el('h3','','Metadata'));
    for (const [key,title] of Object.entries(heroFacts)) {
      if (key==='ratings') continue;
      switches.push(nativeSwitch(key,title,fields));
    }
    fields.append(el('h3','','Ratings'));
    const ratings=nativeSwitch('ratings',heroFacts.ratings,fields);
    switches.push(ratings);
    ratings.addEventListener('change',syncServices);
    services.append(serviceSummary);
    for (const [id,label] of Object.entries(ratingServices)) {
      const control=nativeSwitch(id,label,services);
      providerChecks.push(control);
      control.addEventListener('change',()=>{
        if (!providerChecks.some(input=>input.checked)) {
          ratings.checked=false;
          for (const other of providerChecks) other.checked=true;
          services.open=false;
          ratings.focus({preventScroll:true});
        }
        syncServices();
      });
    }
    fields.append(services,el('p','hs-note hs-rating-note','TMDB is included. Other scores appear only when supplied by the source.'));
    details.after(fields);
  }
  const profileGroup = group('Local profile', profile);
  function describeLayout() {
    const hidden = heroSelect.value === 'off';
    layoutSelect.disabled = detailSelect.disabled = auto.disabled = hidden;
    fields.hidden=hidden || detailSelect.value==='off';
    for (const [id,choice] of styleButtons) {
      choice.disabled=hidden;
      choice.setAttribute('aria-pressed',String(id===detailSelect.value));
    }
    helper.textContent=detailSelect.value==='capsules'?'Facts and scores sit in glass capsules.':
      detailSelect.value==='plain'?'Facts use a dotted line and scores have no capsules.':
      'Details are hidden. Choose a style to show them again.';
    description.textContent = hidden ? 'Your branches start at the top of Home.' : layoutNotes[layoutSelect.value];
  }
  const list = el('ol', 'hs-branches');
  const note = el('p', 'hs-note');
  const status = el('p', 'hs-status');
  status.setAttribute('role', 'status');
  const reset = button('Reset', 'hs-reset');
  const cancel = button('Cancel', 'secondary');
  const save = button('Save', 'primary');
  const footer = el('div', 'hs-footer');
  footer.append(status, reset, cancel, save);
  const hasStore=siloHome && !!branchStore;
  const discovery=discoveryHome && siloHome ? createDiscoveryPreferences(storage) : null;
  const title=el('div','hs-branches-title');
  const add=button('+ Add Branch','hs-create');
  add.id='home-add-branch';

  const retry=button('Reload Branches','hs-retry');
  retry.hidden=true;
  const heading=el('h3','','Branches');
  heading.id='home-branches-title';
  list.setAttribute('aria-labelledby',heading.id);
  title.append(heading);
  if (siloHome) title.append(add);

  host.replaceChildren(homeGroup,heroGroup,title,list,note,retry,profileGroup,footer);
  let draft,source,guest,editor,savedRules,loadController,saveController;
  let phase='idle';
  const available=()=>!!source?.active();
  const localOnly=()=>!!discovery && !source;
  const model=()=>localOnly()?guest?.model:available()?source.model:null;
  // No viewer means only local preferences can be saved. A bound viewer
  // must still wait for their rules, including on retries and conflicts.
  const locked=()=>hasStore && !!source && (phase!=='ready' || !available());
  const current=()=>{
    const local=state.get();
    if (!siloHome) return local;
    if (localOnly()) return {...local,...discovery.get()};
    const defaults=hasStore ? guestHome(null,true) : local;
    return {...local,...(savedRules && available()?branchSnapshot(savedRules):projectRules(defaults))};
  };
  const groupFor=id=>draft.groups?.find(group=>group.id===id);
  const branchName = id => groupFor(id)?.name ?? ( siloHome ? (localOnly()?discoveryTitles:siloBranches)[id] || draft.custom.find(rule=>rule.id===id)?.name :
    id === 'browse' && browseTitle ? browseTitle : branches[id]);
  function hint() {
    if (!siloHome) return 'Empty branches appear once you start watching or save a title. '
      + (state.isPersistent() ? 'Changes stay in this browser.' : 'Changes last only until reload.');
    if (localOnly()) {
      if (!discovery.isPersistent()) return 'Branch changes last only until this page reloads.';
      if (draft.custom.length>=limit) return 'Remove a custom branch to add another. Changes stay in this browser.';
      return guest?'Filters use the current Home titles. Empty branches stay hidden. Changes stay in this browser.':
        'Load Home to create a filtered branch. Changes stay in this browser.';
    }
    if (!available()) return 'Sign in to a library to create branches.';
    if (phase==='loading') return 'Loading your saved branches…';
    if (phase==='failed') return 'Your saved branches couldn’t load. Reload them before editing.';
    if (phase==='conflict') return 'Your branches changed elsewhere. Reload to see them and discard these unsaved edits.';
    if (draft.custom.length>=limit) return 'You can have up to 12 custom branches. Remove one to add another.';
    return hasStore ? 'Branches are saved for this viewer. Layout and display name stay in this browser.' :
      'Custom branches last until you reload or sign out. This server doesn’t save them yet.';
  }
  function removeRow(id) {
    draft.order=draft.order.filter(key=>key!==id);
    draft.hidden=draft.hidden.filter(key=>key!==id);
  }
  function launchGroup(initial) {
    if (!localOnly() || locked() || saveController) return;
    const id=initial?.id || groupIDs.find(key=>!groupFor(key));
    if (!id) return;
    const current=draft;
    editor=editGroup({initial,id,active:()=>current===draft && localOnly(),
      choices:draft.order.filter(key=>!groupFor(key)).map(key=>({id:key,title:branchName(key)})),
      names:draft.order.filter(key=>key!==id).map(branchName),
      finish:group=>{
        draft.groups=(draft.groups||[]).filter(item=>item.id!==id);
        if (group) {
          draft.groups.push(group);
          if (!initial) draft.order.push(id);
        } else removeRow(id);
        renderBranches();
        status.textContent='Group '+(group?initial?'updated':'added':'removed')+'. Choose Save to apply.';
        const target=group ? list.querySelector('[data-branch="'+id+'"] .hs-edit') : add;
        target?.focus();
      },
    });
  }

  function launch(initial) {
    if (!model() || locked() || saveController || (!initial && draft.custom.length>=limit)) return;
    const currentModel=model();
    editor=editRule({
      model:currentModel,active:()=>currentModel===model(),initial,
      existing:draft.order.map(id=>draft.custom.find(rule=>rule.id===id)).filter(Boolean),
      names:draft.order.filter(id=>id!==initial?.id).map(branchName),
      finish:rule=>{
        if (initial) draft.custom=draft.custom.filter(item=>item.id!==initial.id);
        if (rule) {
          draft.custom.push(rule);
          if (!initial) draft.order.push(rule.id);
        } else {
          removeRow(initial.id);
          if (draft.groups) draft.groups=draft.groups.filter(group=>{
            group.members=group.members.filter(key=>key!==initial.id);
            if (!group.members.length) removeRow(group.id);
            return group.members.length;
          });
        }
        renderBranches();
        status.textContent=(rule?'Branch '+(initial?'updated':'added'):'Branch removed')+'. Choose Save to apply.';
        const target=rule ? list.querySelector('[data-branch="'+rule.id+'"] .hs-edit') : add;
        target?.focus({preventScroll:true});
        target?.scrollIntoView({block:'nearest',behavior:'instant'});
      },
    });
  }
  const canCreateBranch=()=>!!model()?.roots.length && draft.custom.length<limit;
  const canCreateGroup=()=>localOnly() && (draft.groups?.length??0)<groupIDs.length;
  add.addEventListener('click',()=>{
    if (locked() || saveController || add.disabled) return;
    const sheet=el('dialog','dialog hs-editor');
    editor=sheet;
    sheet.id='branch-chooser';
    const heading=el('h2','','Add Branch');
    heading.id='branch-chooser-title';
    sheet.setAttribute('aria-labelledby',heading.id);
    const back=button('Back','secondary');
    back.addEventListener('click',()=>sheet.close());
    const nav=el('div','hs-choice-nav');
    nav.append(back,heading);
    sheet.append(nav);
    function choice(id,label,description,allowed,open) {
      const row=button('','hs-choice');
      row.id=id;
      row.append(el('strong','',label),el('span','',description));
      row.disabled=!allowed();
      row.addEventListener('click',()=>{
        if (!allowed() || locked() || saveController) return;
        sheet.close();
        open();
      });
      sheet.append(row);
    }
    choice('home-add-rule','Branch',canCreateBranch()
      ? 'Titles side by side, like Trending or 90s Comedies'
      : draft.custom.length>=limit?'Remove a custom branch to add another.':'Load Home titles first.',
      canCreateBranch,()=>launch());
    choice('home-add-group','Branch Group',canCreateGroup()
      ? 'Folders that open into Branches, like Studios or Genres'
      : localOnly()?'Remove a group to add another.':'Available only on browser-local Home, not in a Silo library.',
      canCreateGroup,()=>launchGroup());
    sheet.addEventListener('close',()=>{
      sheet.remove();
      if (editor===sheet) editor=null;
    },{once:true});
    document.body.append(sheet);
    sheet.showModal();
  });
  function renderBranches() {
    const disabled=locked() || !!saveController || (hasStore && !localOnly() && !available());
    const visible=draft.order.filter(id=>!draft.hidden.includes(id));
    const rows=draft.order.map(id=>{
      const row=el('li','hs-row');
      row.dataset.branch=id;
      const custom=draft.custom?.find(rule=>rule.id===id);
      const group=groupFor(id);
      const label=el('label','hs-visibility');
      const toggle=el('input');
      toggle.type='checkbox';
      toggle.checked=visible.includes(id);
      toggle.disabled=disabled;
      toggle.setAttribute('role','switch');
      toggle.setAttribute('aria-label','Show '+branchName(id));
      const caption=el('span','',branchName(id));
      caption.dir='auto';
      if (custom) {
        const n=model()?matchingBranch(model(),custom).length:0;
        caption.append(el('small','',(!n?'No matches':n===1?'1 title':n+' titles')+' · '+branchStyles[custom.style]));
      }
      if (group) caption.append(el('small','','Branch Group · '+group.members.length+(group.members.length===1?' folder':' folders')));
      label.append(toggle,caption);
      row.append(label);
      if (custom || group) {
        const edit=button('Edit','hs-edit');
        edit.disabled=disabled || (!group && !model());
        edit.setAttribute('aria-label','Edit '+branchName(id));
        edit.addEventListener('click',()=>group?launchGroup(group):launch(custom));
        row.append(edit);
      }
      const index=visible.indexOf(id);
      for (const [direction, delta] of [['up',-1],['down',1]]) {
        const move=button('','hs-move');
        move.dataset.move=direction;
        move.setAttribute('aria-label','Move '+branchName(id)+' '+direction);
        move.disabled=disabled || index<0 || !visible[index+delta];
        move.addEventListener('click',()=>{
          draft=localOnly()?moveVisible(draft,id,delta):moveHomeBranch(draft,id,delta,siloHome);
          renderBranches();
          const at=list.querySelector('[data-branch="'+id+'"]');
          const focus=at.querySelector('[data-move="'+direction+'"]:enabled') || at.querySelector('button:enabled');
          focus?.focus({preventScroll:true});
          focus?.scrollIntoView({block:'nearest',behavior:'instant'});
          status.textContent=branchName(id)+' moved to position '+(index+delta+1)+' of '+visible.length+'.';
        });
        row.append(move);
      }
      toggle.addEventListener('change',()=>{
        draft.hidden=toggle.checked ? draft.hidden.filter(key=>key!==id) : [...draft.hidden,id];
        renderBranches();
        list.querySelector('[data-branch="'+id+'"] input').focus({preventScroll:true});
        status.textContent='';
      });
      return row;
    });
    list.replaceChildren(...rows);
    note.textContent=hint();
    add.disabled=disabled || (!canCreateBranch() && !canCreateGroup());
    save.disabled=reset.disabled=locked() || !!saveController;
    retry.hidden=!['conflict','failed'].includes(phase);
  }
  function setDraft(prefs) {
    draft=prefs;
    name.value=draft.name;
    heroSelect.value=draft.hero;
    detailSelect.value=draft.details;
    auto.checked=draft.autoRotate===true;
    for (const control of switches) control.checked=!draft.omitFacts?.includes(control.value);
    for (const control of providerChecks) control.checked=!draft.ratingProviderIDs?.length || draft.ratingProviderIDs.includes(control.value);
    services.open=false;
    syncServices();
    fields.open=false;
    syncLayouts();
    status.textContent='';
    renderBranches();
  }
  function refresh() {
    const prefs=current();
    apply(prefs,state.isPersistent() && (!localOnly() || discovery.isPersistent()),available()?source:null);
    for (const node of document.querySelectorAll('[data-home-name]')) {
      if (node.textContent!==prefs.name) node.textContent=prefs.name;
    }
  }
  function updateProfile() {
    const { name }=state.get();
    for (const node of document.querySelectorAll('.desktop-profile strong')) node.textContent=name;
    const badge=document.querySelector('.desktop-profile .profile-initial');
    if (badge) badge.textContent=Array.from(name)[0].toLocaleUpperCase();
    for (const node of document.querySelectorAll('#view-library .page-intro .eyebrow, #home-setup-dialog .eyebrow')) {
      node.textContent=name+' · Local profile';
    }
  }
  function setBusy(value) {
    host.toggleAttribute('inert',value);
    dialog?.querySelector('[data-close]')?.toggleAttribute('disabled',value);
    save.textContent=value?'Saving…':'Save';
    save.disabled=value || locked();
    host.setAttribute('aria-busy',String(value));
  }
  async function loadRules() {
    if (!hasStore || !available()) return;
    loadController?.abort();
    const task=loadController=new AbortController();
    phase='loading';setDraft(current());
    try {
      const data=await branchStore.load({signal:task.signal});
      if (task.signal.aborted || !available()) return;
      savedRules=data===null ? projectRules(guestHome(null,true)) : branchSnapshot(data);
      phase='ready';
    } catch {
      if (task.signal.aborted || !available()) return;
      phase='failed';
    }
    loadController=null;
    setDraft(current());
    refresh();
  }
  retry.addEventListener('click',()=>void loadRules());
  function setDiscovery(rows,paint) {
    if (!discovery) return paint?.(rows);
    if (guest && editor) {editor.close();editor.remove();editor=null;}
    const bound=guest=rows && !source ? {model:discoveryModel(rows)} : null;
    if (bound) {
      bound.paint=()=>paint(orderedDiscovery(rows,bound.model,discovery.get()));
      bound.paint();
    }
    if (localOnly()) renderBranches();
  }
  function setLibrary(next) {
    if (!siloHome || source===next) return;
    loadController?.abort(); saveController?.abort();
    loadController=saveController=null;
    if (editor) {editor.close();editor.remove();editor=null;}
    if ((source || discovery) && dialog?.open) dialog.close();
    guest=null;
    source=next; savedRules=null; phase='idle';
    setBusy(false); setDraft(current()); refresh();
    if (available() && hasStore) void loadRules();
  }
  function localCommit(next) {
    if (localOnly()) discovery.save(next||defaultDiscovery());
    // Only browser layout + built-in visibility may use the old local key.
    // Silo names, rules and viewer order never go to localStorage.
    const persisted=next ? state.save(hasStore || localOnly()?{name:next.name,layout:next.layout,hero:next.hero,details:next.details,autoRotate:next.autoRotate,omitFacts:next.omitFacts,ratingProviderIDs:next.ratingProviderIDs}:next) : state.reset();
    updateProfile(); refresh();
    guest?.paint();
    onChange?.(current());
    return persisted && (!localOnly() || discovery.isPersistent());
  }
  async function commit() {
    if (saveController || locked()) return;
    const next={...draft,name:name.value,hero:heroSelect.value,details:detailSelect.value,autoRotate:auto.checked,
      ratingProviderIDs:providerChecks.filter(control=>control.checked).map(control=>control.value),
      omitFacts:switches.filter(control=>!control.checked).map(control=>control.value)};
    if (siloHome && available()) {
      const snapshot=projectRules(next);
      if (hasStore && JSON.stringify(snapshot)!==JSON.stringify(savedRules)) {
        const task=saveController=new AbortController();
        setBusy(true);
        try {
          await branchStore.save(snapshot,{signal:task.signal});
          if (task.signal.aborted || !available()) return;
        } catch (error) {
          if (task.signal.aborted || !available()) return;
          if ([409,412].includes(error?.status)) phase='conflict';
          renderBranches();
          status.textContent='Nothing was saved. '+(phase==='conflict'?'Reload your branches to continue.':'Check your connection and choose Save again.');
          status.scrollIntoView({block:'nearest'});
          return;
        } finally {
          if (task===saveController) {
            saveController=null;
            setBusy(false);
            renderBranches();
          }
        }
      }
      savedRules=snapshot;
    } else if (!localOnly() && next.custom?.length) {
      status.textContent='Sign in again to save these branches.';
      return;
    }
    localCommit(next);
    close(true);
  }
  heroSelect.addEventListener('change',describeLayout);
  detailSelect.addEventListener('change',describeLayout);
  layoutSelect.addEventListener('change',()=>{draft.layout=layoutSelect.value;describeLayout();});
  phone.addEventListener('change',syncLayouts);
  reset.addEventListener('click',()=>{
    setDraft({...guestHome(null,siloHome),custom:[],...(localOnly()?defaultDiscovery():{})});
    status.textContent='Save to restore the default name and layout.'+(siloHome && (available()||localOnly())?' This removes your custom branches and groups.':'');
  });
  cancel.addEventListener('click',close);
  save.addEventListener('click',()=>void commit());
  dialog?.addEventListener('cancel',event=>{if(saveController)event.preventDefault();});
  name.addEventListener('keydown',e=>{
    if (e.key==='Enter' && !e.isComposing) {e.preventDefault();save.click();}
  });
  function open() {
    inline.hide();
    setDraft(current());
    if (dialog) dialog.scrollTop=0;
  }
  // Settings and the Home shortcut reparent this one form. Moving it only
  // upon entering/leaving a route preserves all listeners and the saved scope.
  function makeInlineHome() {
    let navigation,child,returnFocus,offset;
    const appRow=(title,value='App only')=>{
      const row=el('div','hs-readonly');
      row.tabIndex=-1;
      row.append(el('span','',title),el('small','',value));
      return row;
    };
    function link(title,caption,page,section) {
      const row=button('','hs-link'),text=el('span','',title);
      text.append(el('small','',caption));
      row.append(text);
      row.addEventListener('click',()=>{
        if (!inlineDone) return;
        offset=host.closest('.pref-content').scrollTop;
        returnFocus=row;
        child=section;
        reset.hidden=true;
        host.dataset.child=page;
        if (page==='facts') {
          section.querySelector('.hs-card').append(details);
          if (siloHome) {fields.open=true; section.querySelector('.hs-card').append(fields);}
        }
        host.insertBefore(section,footer);
        navigation(page==='advanced'?'Advanced Hero Options':title);
      });
      return row;
    }
    const pages=el('div','hs-pages');
    pages.setAttribute('role','group');pages.setAttribute('aria-label','Page');
    for (const page of ['Home','Movies','TV Shows']) {
      const entry=el('span','',page);
      if (page!=='Home') {entry.setAttribute('aria-disabled','true');entry.title='App only';}
      pages.append(entry);
    }
    const pageBar=el('section','hs-page-bar');
    pageBar.append(pages,el('p','hs-note','Separate Movies and TV Shows pages are available in the Cedar app.'));
    const content=appRow('Content','Standard');
    content.querySelector('span').append(el('small','','My Taste is available in the app.'));
    const previews=group('Previews',appRow('Hero & Detail Previews'),appRow('Poster Previews'),appRow('Add a Trailer Source'));
    const playback=group('Playback',appRow('Start After'),appRow('Trailer Sound'),appRow('Trailer Language'),appRow('Use Cellular Data'));
    previews.querySelectorAll('.hs-readonly')[1].classList.add('hs-wide-only');
    playback.querySelectorAll('.hs-readonly')[3].classList.add('hs-phone-only');
    const trailerPage=el('div','hs-subpage');trailerPage.append(previews,playback);
    const trailers=link('Trailer Previews','App only','trailers',trailerPage);
    const sources=group('Sources',appRow('Primary Source'),appRow('Secondary Source'));
    const advancedPage=el('div','hs-subpage');
    advancedPage.append(sources,group('Titles',appRow('Number of Titles')));
    const advanced=link('Advanced Options','Custom sources, lists and hand-picked titles · App only','advanced',advancedPage);
    const primary=appRow('Primary Source'),secondary=appRow('Secondary Source');
    details.classList.add('hs-inline-details');
    const metadata=group('Details');
    metadata.querySelector('h3').hidden=!!details.querySelector('.hs-segments');
    metadata.classList.add('hs-subpage');
    const facts=link('Hero Details','Metadata and ratings','facts',metadata);
    const expanded=group('Expanded Branches',appRow('Always Use Posters'));
    expanded.append(el('p','hs-note','Branches on Home keep their own layout.'));
    const transfers=group('Import & Export Branches',...['Import from File','Import from Link','Export Branches','Share Setup'].map(label=>appRow(label)));
    const restore=button('Restore Default Branches','hs-restore');
    const defaults=group('Defaults',restore);
    defaults.append(el('p','hs-note','Replaces branches and groups when you save. Keeps your profile and hero settings.'));
    restore.addEventListener('click',()=>{
      if (locked() || saveController) return;
      const next=localOnly()?defaultDiscovery():guestHome(null,siloHome);
      draft={...draft,order:next.order,hidden:next.hidden,custom:[]};
      delete draft.groups;
      renderBranches();
      status.textContent='Defaults selected. Save to replace branches or Cancel to discard.';
    });
    const extras=[pageBar,content,trailers,primary,secondary,advanced,facts,expanded,transfers,defaults];
    function back(){
      if (!child) return false;
      if (child===metadata) {
        heroGroup.querySelector('.hs-card').append(details);
        if (siloHome) {fields.removeAttribute('open');details.after(fields);}
      }
      child.remove();child=null;
      reset.hidden=false;
      delete host.dataset.child;
      navigation(null);
      host.closest('.pref-content').scrollTop=offset;
      returnFocus.focus({preventScroll:true});
      return true;
    }
    function hide(){
      if (!inlineDone) return;
      back();
      inlineDone=null;
      extras.forEach(node=>node.remove());
      delete host.dataset.inline;
      initialHost.append(host);
    }
    function show(parent,jump,done){
      if (inlineDone) {back();return;}
      inlineDone=done;navigation=jump;
      parent.append(host);
      host.dataset.inline='';
      host.prepend(pageBar);
      homeGroup.querySelector('.hs-card').append(content,trailers);
      details.before(primary,secondary,advanced,facts);
      profileGroup.before(expanded,transfers,defaults);
      setDraft(current());
    }
    return {show,hide,back,busy:()=>!!inlineDone && !!saveController,
      targets:{customize:layoutSelect,homeContent:content,homeTrailers:trailers,homeStyle:heroSelect,
        homeRotate:siloHome?auto:null,homeAdvanced:advanced,homeFacts:facts,homeRows:list,
        homePosters:expanded.querySelector('.hs-readonly'),homeShare:transfers.querySelector('.hs-readonly'),homeRestore:restore}};
  }
  const inline=makeInlineHome();
  updateProfile();
  refresh();
  open();
  return {inline,open,refresh,setLibrary,setDiscovery,reset:()=>localCommit(null),get:current,isPersistent:()=>state.isPersistent() && (!localOnly() || discovery.isPersistent())};
}

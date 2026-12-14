import {httpsEndpoint} from './browser-tie.js?v=1';
import { bindHeroFacts } from './home-setup.js?v=18';
import { mountBranchBrowse } from './branch-browse.js?v=6';
import { cardMetadata, showClearTitle } from './title-details.js?v=11';
// Guest Home belongs to the same opaque title scope as Search. Silo owns the
// original #spotlight and its branches; never replace their state or handlers.
const guestStages = new Set(['idle','suspended','ended','missing','error','revoked','limited']);
const validTitle = item => item && /^[\w-]{32}$/.test(item.id) &&
  ['movie','series'].includes(item.type) && typeof item.title === 'string' && item.title.trim();
const el = (tag, className, text = '') =>
  Object.assign(document.createElement(tag), {className, textContent:text});
function button(className, text, click) {
  const node = el('button',className,text);
  node.type = 'button';
  node.addEventListener('click',click);
  return node;
}
function image(path, className, eager, onFail, smallPoster = false) {
  const remote=httpsEndpoint(path,location.origin);
  if (!(remote&&!remote.search&&/\.(png|jpe?g|webp)$/i.test(remote.pathname))&&(typeof path !== 'string' || !/^\/v1\/web\/ties\/art\/[\w-]{32}(?:\/(?:backdrop|logo|portrait))?$/.test(path))) return null;
  const img = el('img',className);
  img.alt = '';
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  if (eager) img.fetchPriority = 'high';
  else img.loading = 'lazy';
  img.onerror = () => {
    if (img.hasAttribute('srcset') && /\/poster-(154|185)$/.test(img.currentSrc)) {
      img.removeAttribute('srcset'); img.removeAttribute('sizes'); img.src=path; return;
    }
    img.remove(); onFail?.();
  };
  // Only standard-density poster rails: leave the hero and landscape fallbacks alone.
  if (smallPoster && window.devicePixelRatio <= 1 && /^\/v1\/web\/ties\/art\/[\w-]{32}$/.test(path)) {
    img.sizes = 'auto, 342px';
    img.srcset = path + '/poster-154 154w, ' + path + '/poster-185 185w, ' + path + ' 342w';
  }
  img.src = path;
  return img;
}
function artwork(parent, first, fallback, eager = false, smallPoster = false) {
  const alternate = () => {
    const other = fallback !== first && image(fallback,'cd-fallback',eager);
    if (other) parent.append(other);
  };
  const main = image(first,'cd-image',eager,alternate,smallPoster);
  if (main) parent.append(main);
  else alternate();
}
function feature(item, onOpen, showLogo) {
  const hero = el('div','hero cd-feature');
  hero.id = 'cd-feature';
  const art = el('div','hero-art');
  artwork(art,item.backdrop,item.poster,true);
  const copy = el('div','hero-content');
  const heading = el('h1','cd-title',item.title);
  const logo = el('img','cd-logo');
  copy.append(logo);
  const meta = el('p','meta');
  showLogo(item,heading,logo,meta);
  copy.append(heading,meta);
  const foot = el('div','cd-summary');
  if (typeof item.overview === 'string' && item.overview.trim()) {
    foot.append(el('p','description',item.overview.trim()));
  }
  const open = button('cd-more','More',()=>onOpen(item));
  open.setAttribute('aria-label','More about ' + item.title);
  foot.append(open);
  copy.append(foot);
  hero.append(art,copy);
  return hero;
}
// Use only scoped data already delivered with Home. Other than artwork for the
// current slide, paging does not prefetch any titles or start any new queries.
function carousel(home, first, rows, onOpen, showLogo) {
  const deck = [first];
  const seen = new Set([first.id]);
  for (const row of rows) {
    for (const item of row.items) {
      if (deck.length===10) break;
      if (!seen.has(item.id) && (item.backdrop || item.poster)) {
        seen.add(item.id);
        deck.push(item);
      }
    }
  }
  const hero = feature(first,onOpen,showLogo);
  if (deck.length===1) return hero;
  hero.setAttribute('role','region');
  hero.setAttribute('aria-label','Featured titles');
  hero.setAttribute('aria-roledescription','carousel');
  const pager=el('div','cd-pager');
  const dots=el('span','cd-dots');
  dots.setAttribute('aria-hidden','true');
  dots.append(...deck.map(()=>el('span','')));
  const current=el('span','visually-hidden');
  current.setAttribute('aria-live','polite');
  current.setAttribute('aria-atomic','true');
  let page=0, drag, suppressClick=false;
  function update(automatic=false) {
    [...dots.children].forEach((dot,i)=>dot.toggleAttribute('data-current',i===page));
    current.setAttribute('aria-live',automatic?'off':'polite');
    current.textContent=(page+1)+' of '+deck.length+': '+deck[page].title;
  }
  function move(step,automatic=false) {
    page=(page+step+deck.length)%deck.length;
    const focused=hero.querySelector('.cd-more')===document.activeElement;
    const slide=feature(deck[page],onOpen,showLogo);
    const copy=slide.querySelector('.hero-content');
    const art=slide.querySelector('.hero-art');
    hero.querySelector('.hero-art').replaceWith(art);
    hero.querySelector('.hero-content').replaceWith(copy);
    if (focused) copy.querySelector('.cd-more').focus({preventScroll:true});
    update(automatic);
    if (document.documentElement.dataset.reduceMotion==='true' ||
        matchMedia('(prefers-reduced-motion: reduce)').matches || !copy.animate) return;
    const style=home.dataset.homeHero;
    function turn(node,offset,duration) {
      node.animate([{transform:'translateX('+step*offset+'px)',opacity:.35},
                    {transform:'translateX(0)',opacity:1}],
                   {duration,easing:'cubic-bezier(.18,.75,.3,1)'});
    }
    turn(copy,36,260);
    // Fade keeps artwork stationary, while the copy still slides.
    const trail=style==='parallax';
    if (style==='fade') art.animate([{opacity:0},{opacity:1}],{duration:280});
    else turn(art,trail?14:36,trail?425:260);
  }
  function arrow(step) {
    const control=button('cd-turn','',()=>move(step));
    control.dataset.direction=step<0?'previous':'next';
    control.setAttribute('aria-label',(step<0?'Previous':'Next')+' featured title');
    return control;
  }
  pager.append(arrow(-1),dots,current,arrow(1));
  hero.append(pager);
  update();
  hero.addEventListener('cedar:hero-next',()=>move(1,true));
  hero.addEventListener('keydown',e=>{
    if (e.altKey || e.metaKey || e.ctrlKey || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    move(e.key==='ArrowLeft'?-1:1);
  });
  hero.addEventListener('pointerdown',e=>{
    suppressClick=false;
    drag=e.pointerType==='touch' && e.isPrimary && !pager.contains(e.target) ?
      {id:e.pointerId,x:e.clientX,y:e.clientY} : null;
  });
  hero.addEventListener('pointercancel',()=>{drag=null;});
  hero.addEventListener('pointerup',e=>{
    if (drag?.id!==e.pointerId) return;
    const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
    drag=null;
    if (Math.abs(dx)>Math.max(40,Math.abs(dy)*1.4)) {
      suppressClick=true;
      move(dx<0?1:-1);
    }
  });
  hero.addEventListener('click',e=>{
    if (suppressClick && e.detail) {e.preventDefault();e.stopPropagation();}
    suppressClick=false;
  },true);
  return hero;
}
function controls(rail, title) {
  const box = el('div','cd-paging');
  for (const direction of [-1,1]) {
    const back = direction < 0;
    const turn = button('cd-arrow','',()=>{
      const card = rail.querySelector('.tile');
      const stride = card.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap);
      const count = Math.max(1,Math.floor((rail.clientWidth - 2 * parseFloat(getComputedStyle(rail).paddingLeft)) / stride));
      rail.scrollBy({left:direction * count * stride});
    });
    turn.setAttribute('aria-label',(back ? 'Previous titles in ' : 'Next titles in ') + title);
    turn.dataset.direction = back ? 'previous' : 'next';
    box.append(turn);
  }
  const update = () => {
    box.firstChild.disabled = rail.scrollLeft < 2;
    box.lastChild.disabled = rail.scrollWidth - rail.clientWidth - rail.scrollLeft < 2;
    box.hidden = rail.scrollWidth <= rail.clientWidth + 1;
  };
  rail.addEventListener('scroll',update,{passive:true});
  return {box,update};
}
function tile(item,i,landscape,open,load,subtitle) {
  const card = button(landscape ? 'tile' : 'tile poster','',open);
  const thumb = el('span','thumb');
  thumb.setAttribute('aria-hidden','true');
  thumb.dataset.tone = String(i%6);
  thumb.append(el('span','cd-missing',item.title));
  load(thumb, () => artwork(thumb,
    landscape ? item.backdrop : item.poster,landscape ? item.poster : item.backdrop,false,!landscape));
  const name = el('span','tile-title',item.title);
  name.dir = 'auto';
  card.setAttribute('aria-label',item.title);
  card.append(thumb,name);
  cardMetadata(card,item.year,subtitle);
  return card;
}
function discoveryBrowseOptions(row,onOpen) {
  return {
    scope:'Home preview · Filters apply to these titles.',
    makeCard:(item,i)=>tile(item,i,false,()=>onOpen(item,'Back to '+row.title),
      (_,load)=>load(),item.type==='movie'?'Movie':'TV show')
  };
}
function branch(row, index, onOpen, loadNearViewport, browse) {
  const section = el('section','shelf cd-branch');
  section.id = 'cd-branch-' + index;
  const head = el('div','cd-head');
  const title = el('h2','',row.title);
  title.id = section.id + '-heading';
  title.dir = 'auto';
  section.setAttribute('aria-labelledby',title.id);
  const wide = row.style === 'landscape';
  const rail = el('div',wide ? 'rail' : 'rail posters');
  const pager = controls(rail,row.title);
  head.append(title,pager.box);
  row.items.forEach((item,i)=>rail.append(tile(item,i,wide,()=>onOpen(item),loadNearViewport)));
  section.append(head,rail);
  browse.heading(section,row,discoveryBrowseOptions(row,onOpen));
  return {section,rail,measure:pager.update};
}
// Group headings are labels, not See All links. Cards open individual rows.
function branchGroupRail(group,index,onOpen,loadNearViewport,browse) {
  const section=el('section','shelf cd-branch cd-group');
  section.id='cd-branch-'+index;
  section.dataset.shape=group.shape;
  const head=el('div','cd-head');
  const heading=el('h2','',group.title);
  heading.id=section.id+'-heading';
  heading.dir='auto';
  section.setAttribute('aria-labelledby',heading.id);
  const wide=group.shape==='landscape';
  const rail=el('div',wide?'rail':'rail posters');
  const pager=controls(rail,group.title);
  head.append(heading,pager.box);
  for (const folder of group.folders) {
    const card=button(wide?'tile':'tile poster','',()=>window.cedarOpenHomeBranch(folder,card));
    browse.register(folder,section,discoveryBrowseOptions(folder,onOpen),card);
    const thumb=el('span','thumb');
    const item=folder.items.find(it=>wide?it.backdrop:it.poster) || folder.items[0];
    loadNearViewport(thumb,()=>artwork(thumb,wide?item.backdrop:item.poster,wide?item.poster:item.backdrop,false,!wide));
    const title=el('span','cd-folder-title',folder.title);
    title.dir='auto';
    thumb.append(title);
    card.append(thumb);
    rail.append(card);
  }
  section.append(head,rail);
  return {section,rail,measure:pager.update};
}

export function mountHomeDiscover({onOpen,onSearch,ensureScope,homeSetup,heroLogo,heroMetadata,loadDiscovery}) {
  const home = document.querySelector('#view-home');
  const spotlight = home?.querySelector('#spotlight');
  if (!spotlight) return;
  const browse = mountBranchBrowse(home);
  const root = el('div','cedar-discover');
  root.hidden = true;
  spotlight.before(root);
  const menu = document.querySelector('.sidebar-context');
  const jumps = el('div','cd-jumps');
  menu?.querySelector('[data-jump="spotlight"]')?.before(jumps);
  const measures = new Map();
  const observer = new ResizeObserver(entries => {
    for (const {target} of entries) measures.get(target)?.();
  });
  const pendingArt = new Map();
  const artObserver = typeof IntersectionObserver !== 'undefined' ?
    new IntersectionObserver(entries => {
      for (const {target,isIntersecting} of entries) {
        if (!isIntersecting) continue;
        artObserver.unobserve(target);
        const load = pendingArt.get(target);
        pendingArt.delete(target);
        if (active && !disposed && target.isConnected) load?.();
      }
    }, {rootMargin:'200px 0px'}) : null;
  function loadNearViewport(thumb, load) {
    // Native lazy loading can eagerly fetch much of the next few shelves.
    // Observe the reserved tile geometry first instead; the hero stays eager.
    if (!artObserver) { load(); return; }
    pendingArt.set(thumb,load);
    artObserver.observe(thumb);
  }
  let active = false, disposed = false, request;
  function clear() {
    homeSetup?.setDiscovery?.(null);
    clearRails();
  }
  let dismissLogo;
  function showLogo(item,heading,logo,meta) {
    dismissLogo?.();
    const current=()=>active && !disposed && root.contains(heading);
    const facts=bindHeroFacts(home,meta,item);
    const dismiss=showClearTitle(heading,logo,()=>{
      // Respect the same visibility/debounce gate as the first clear logo.
      // Don't wait for metadata to render artwork already present on Home.
      const art=heroLogo?.(item) ?? item.logo;
      if (heroMetadata) Promise.resolve().then(()=>heroMetadata(item)).then(data=>{
        if (current()) facts.enrich(data);
      }).catch(()=>{}); // a sparse hero stays readable on an enrichment miss
      return art;
    },current,true);
    dismissLogo=()=>{dismiss();facts.clear();};
  }
  function clearRails() {
    dismissLogo?.();
    dismissLogo=undefined;
    browse.clear();
    observer.disconnect();
    artObserver?.disconnect();
    measures.clear();
    pendingArt.clear();
    root.replaceChildren();
    jumps.replaceChildren();
  }
  function link(node, label) {
    const jump = button('section-link',label,()=>{
      node.querySelector('button.cd-more,button.tile')?.focus({preventScroll:true});
    });
    jump.dataset.jump = node.id;
    jumps.append(jump);
  }
  function render(data) {
    const rows = (Array.isArray(data?.branches) ? data.branches : [])
      .filter(row => typeof row?.title === 'string' && row.title.trim() && Array.isArray(row.items))
      .map(row=>({...row,items:row.items.filter(validTitle)})).filter(row=>row.items.length);
    const item = validTitle(data?.hero) ? data.hero :
      rows.flatMap(row=>row.items).find(it=>it.backdrop) || rows[0]?.items[0];
    if (!item) throw new Error('Discovery unavailable');
    const paint=visible=>paintHome(item,rows,visible);
    if (homeSetup?.setDiscovery) homeSetup.setDiscovery(rows,paint);
    else paint(rows);
  }
  function paintHome(item,rows,visible) {
    clearRails();
    const hero = carousel(home,item,rows,onOpen,showLogo);
    root.append(hero);
    link(hero,'Featured');
    visible.forEach((row,index) => {
      const {section,rail,measure} = row.folders ? branchGroupRail(row,index,onOpen,loadNearViewport,browse) :
        branch(row,index,onOpen,loadNearViewport,browse);
      root.append(section);
      link(section,row.title);
      measures.set(rail,measure);
      observer.observe(rail);
    });
  }
  async function refresh() {
    if (!active || disposed) return;
    request?.abort();
    const controller = request = new AbortController();
    const {signal} = controller;
    clear();
    const pending = el('div','cd-pending','Loading Home…');
    pending.setAttribute('role','status');
    root.append(pending);
    root.setAttribute('aria-busy','true');
    let timedOut = false;
    const timeout = setTimeout(()=>{ timedOut = true; controller.abort(); },20000);
    try {
      await ensureScope?.();
      if (signal.aborted) throw new Error('Cancelled');
      const data=loadDiscovery?await loadDiscovery(signal):await (async()=>{
      const response = await fetch('/v1/web/ties/discover',{
        signal,credentials:'same-origin',mode:'same-origin',cache:'no-store',
        redirect:'error',referrerPolicy:'no-referrer'
      });
      if (!response.ok) throw new Error('Discovery unavailable');
      return response.json();
      })();
      if (!signal.aborted) render(data);
    } catch {
      if (request !== controller || !active || (signal.aborted && !timedOut)) return;
      clear();
      const notice = el('div','cd-pending');
      const message = el('p','','Home couldn’t load.');
      message.setAttribute('role','status');
      const actions = el('div','actions');
      actions.append(button('primary','Try Again',refresh),button('secondary','Search',onSearch));
      notice.append(message,actions);
      root.append(notice);
    } finally {
      clearTimeout(timeout);
      if (request === controller) root.removeAttribute('aria-busy');
    }
  }
  function update(stage) {
    const next = guestStages.has(stage);
    if (disposed || next === active) return;
    active = next;
    root.hidden = !active;
    home.toggleAttribute('data-discover',active);
    if (active) return refresh();
    request?.abort();
    request = undefined;
    clear();
    root.removeAttribute('aria-busy');
  }
  function destroy() {
    update(null);
    disposed = true;
    window.removeEventListener('cedar:ties-source-change',refresh);
    root.remove();
    jumps.remove();
  }
  window.addEventListener('cedar:ties-source-change',refresh);
  return {update,refresh,destroy};
}

// This preview has a single licensed movie. Clips are offsets into that movie,
// not separate sources. Keep the exact resume time for playback, not the label.
const runtime = 634.634;
const clock = seconds => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');

export function detailPosition(clips, seconds, showProgress = true) {
  const at = Number.isFinite(seconds) && seconds >= 1 && seconds < runtime ? seconds : 0;
  const visible = showProgress && at > 0;
  return {
    at,
    action: !at ? 'Play' : visible ? 'Resume · ' + clock(at) : 'Resume',
    remaining: visible ? clock(runtime - at) + ' left' : '',
    chapter: visible ? clips.findLastIndex(clip => clip.at <= at) : -1,
  };
}

// The chapter bar tracks this part of the film, not the entire movie.
export function chapterPosition(clips, {at, chapter}) {
  if (!clips[chapter]) return null;
  const start = clips[chapter].at;
  const duration = (clips[chapter + 1]?.at ?? runtime) - start;
  return duration > 0 ? Math.max(0, Math.min(1, (at - start) / duration)) : null;
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function button(className, label, action) {
  const node = element('button', className, label);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

const paths = {
  back: 'M15 4 7 12l8 8',
  play: 'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',
  bookmark: 'M6 21V4q0-1 1-1h10q1 0 1 1v17l-6-5Z',
  restart: 'M3 9a9 9 0 1 1 .5 7M3 3v6h6',
  browse: 'M3 6h1m4 0h13M3 12h1m4 0h13M3 18h1m4 0h13',
  info: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5m0-9v.5',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
};

function icon(name) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', paths[name]);
  svg.append(path);
  return svg;
}

function roundAction(name, label, action) {
  const node = button('icon-button td-round td-' + name, '', action);
  node.setAttribute('aria-label', label);
  node.title = label;
  node.append(icon(name));
  return node;
}

function artwork(name) {
  const image = element('img');
  image.alt = '';
  image.loading = 'lazy';
  image.src = './art/' + name + '.webp';
  image.width = 640;
  image.height = 360;
  image.decoding = 'async';
  return image;
}

function link(text, href) {
  const anchor = element('a', '', text);
  anchor.href = href;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  return anchor;
}

function credits() {
  const section = element('section', 'td-about');
  const list = element('dl', 'td-credits');
  for (const [role, name] of [
    ['Director', 'Sacha Goedegebure'], ['Art director', 'Andy Goralczyk'],
    ['Music and sound', 'Jan Morgenstern'], ['Producer', 'Ton Roosendaal'],
  ]) {
    const row = element('div');
    row.append(element('dt', '', role), element('dd', '', name));
    list.append(row);
  }
  const attribution = element('footer', 'td-attribution');
  attribution.append(link('Big Buck Bunny', 'https://peach.blender.org/about/'),
    ' © 2008 Blender Foundation · ', link('CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/'),
    '. Still frames cropped for Cedar.');
  const header = element('div', 'td-header');
  header.append(element('h3', '', 'About'), link('Full credits ↗', 'https://peach.blender.org/the-team/'));
  section.append(header, list, attribution);
  return section;
}

export function mountTitleDetails(dialog, {
  clips, getResume, isSaved, onToggle, onPlay, showProgress = () => true,
}) {
  const film = clips[0];
  let position;
  let fromPlayer = null;
  let origin = null;

  function launch(at, target) {
    // Preserve the user's place on the sheet without holding a media URL.
    // onPlay must run on this click, not after an animation (Safari autoplay).
    fromPlayer = { target, top: dialog.scrollTop, left: rail.scrollLeft };
    dialog.close();
    onPlay(at);
  }

  dialog.classList.add('title-details');
  const back = roundAction('back', 'Back', () => dialog.close());
  const about = credits();
  about.tabIndex = -1;
  about.setAttribute('aria-label', 'About ' + film.title);
  function reveal(node) {
    node.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    node.focus({ preventScroll: true });
  }
  const menu = element('details', 'td-options');
  const more = element('summary', 'icon-button td-round td-more');
  more.append(icon('more'));
  more.setAttribute('aria-label', 'More options');
  const options = element('div', 'td-options-panel');
  options.append(button('', 'About this movie', () => reveal(about)),
    link('Full credits ↗', 'https://peach.blender.org/the-team/'),
    link('Movie website ↗', 'https://peach.blender.org/about/'),
    link('License ↗', 'https://creativecommons.org/licenses/by/3.0/'));
  menu.append(more, options);
  dialog.addEventListener('click', event => {
    if (!more.contains(event.target)) menu.open = false;
  });
  menu.addEventListener('focusout', event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
  dialog.addEventListener('cancel', event => {
    if (menu.open) {
      event.preventDefault();
      menu.open = false;
      more.focus({ preventScroll: true });
    }
  });
  const bar = element('div', 'td-bar');
  const compact = element('div', 'td-compact');
  const quickPlay = button('primary', '', () => launch(position.at, quickPlay));
  compact.append(element('strong', '', film.title), quickPlay);
  compact.hidden = true;
  const barTitle = element('strong', 'td-bar-title', film.title);
  bar.append(back, barTitle, compact, menu);
  const canvas = element('div', 'td-backdrop');
  canvas.append(artwork(film.art));

  const hero = element('header', 'td-hero');
  const image = artwork(film.art);
  const title = element('h2', '', film.title);
  title.id = 'about-title';
  const copy = element('div', 'td-copy');
  const meta = element('div', 'meta');
  for (const fact of ['2008', clock(runtime), 'Animated short', 'HD']) meta.append(element('span', '', fact));
  const synopsis = element('p', 'td-synopsis',
    'Three forest bullies spoil a gentle rabbit’s morning. This time, he has a plan to get even.');
  copy.append(title, meta, synopsis);
  hero.append(image, copy);

  const controls = element('div', 'td-actions');
  const play = button('primary td-play', '', () => launch(position.at, play));
  const secondary = element('div', 'td-secondary');
  const restart = roundAction('restart', 'Start Over', () => launch(0, restart));
  const browse = roundAction('browse', 'Browse chapters', () => reveal(buttons[Math.max(0, position.chapter)]));
  const info = roundAction('info', 'About this movie', () => reveal(about));
  const save = roundAction('bookmark', 'My List: ' + film.title, () => updateSaved(onToggle()));
  save.classList.add('td-save');
  function updateSaved(saved) {
    save.setAttribute('aria-pressed', String(saved));
    save.title = saved ? 'Remove from My List' : 'Add to My List';
  }
  secondary.append(restart, browse, info, save);
  controls.append(play, secondary);

  const chapters = element('section', 'td-chapters');
  const heading = element('h3', '', 'Chapters');
  heading.id = 'td-chapters-title';
  chapters.setAttribute('aria-labelledby', heading.id);
  const rail = element('div', 'td-rail');
  const buttons = clips.map((clip, i) => {
    const name = clip.at === 0 ? 'Opening' : clip.title;
    const chapter = button('td-chapter', '', () => launch(clip.at, chapter));
    chapter.dataset.detailsChapter = String(clip.at);
    chapter.setAttribute('aria-label', 'Play ' + name + ' at ' + clock(clip.at));
    const frame = element('span', 'thumb');
    const track = element('progress', 'td-track');
    track.setAttribute('aria-hidden', 'true');
    track.hidden = true;
    frame.append(artwork(clip.art), track);
    const label = element('span', 'td-name');
    label.append(element('span', 'td-index', (i + 1) + ' · '), name);
    chapter.append(frame, label, element('span', 'td-stamp', clock(clip.at)));
    return chapter;
  });
  rail.append(...buttons);
  rail.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const current = buttons.indexOf(event.target);
    const next = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: buttons.length - 1 }[event.key];
    if (current < 0 || next == null) return;
    event.preventDefault();
    buttons[next]?.focus();
  });
  chapters.append(heading, rail);
  dialog.replaceChildren(canvas, bar, hero, controls, chapters, about);

  function updateCompactBar() {
    compact.hidden = controls.getBoundingClientRect().bottom > bar.getBoundingClientRect().bottom;
    barTitle.hidden = !compact.hidden;
  }
  dialog.addEventListener('scroll', updateCompactBar, { passive: true });
  window.addEventListener('resize', () => { if (dialog.open) updateCompactBar(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Backspace' && !event.defaultPrevented) {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    if (dialog.open || fromPlayer || document.querySelector('dialog[open]')) return;
    // Removing this film from My List can replace the originating tile.
    const target = origin?.isConnected ? origin : document.querySelector('.view:not([hidden]) [data-about]');
    target?.focus({ preventScroll: true });
    origin = null;
  });

  function present(savedView) {
    position = detailPosition(clips, getResume(), showProgress());
    updateSaved(isSaved());
    menu.open = false;
    play.replaceChildren(icon('play'), position.at ? 'Resume' : 'Play');
    if (position.remaining) play.append(element('span', 'td-time', position.remaining));
    play.setAttribute('aria-label', position.action);
    quickPlay.textContent = position.at ? 'Resume' : 'Play';
    restart.hidden = !position.at;
    const fraction = chapterPosition(clips, position);
    buttons.forEach((chapter, i) => {
      const track = chapter.querySelector('progress');
      track.hidden = i !== position.chapter || fraction == null;
      track.value = track.hidden ? 0 : fraction;
      if (i === position.chapter) chapter.setAttribute('aria-current', 'true');
      else chapter.removeAttribute('aria-current');
    });
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = savedView?.top ?? 0;
    rail.scrollLeft = savedView?.left ?? 0;
    const target = savedView?.target;
    // Reopen right at the selected chapter on phones, including after a rotation.
    const selected = buttons.includes(target) ? target : buttons[position.chapter];
    if (selected) {
      const card = selected.getBoundingClientRect();
      const shelf = rail.getBoundingClientRect();
      if (card.left < shelf.left || card.right > shelf.right) {
        rail.scrollLeft += card.left - shelf.left - (shelf.width - card.width) / 2;
      }
    }
    updateCompactBar();
    (target?.getClientRects().length ? target : play).focus({ preventScroll: true });
  }
  return {
    open() {
      if (dialog.open) return;
      origin = document.activeElement;
      fromPlayer = null;
      present(null);
    },
    close() { dialog.close(); },
    returnFromPlayer() {
      const savedView = fromPlayer;
      fromPlayer = null;
      if (savedView && !document.querySelector('dialog[open]')) present(savedView);
    },
  };
}

// Browser presentation only. Neither the title nor progress goes into settings.
export function cardMetadata(button, year, subtitle='') {
  const thumb = button.querySelector('.thumb');
  const valid = (typeof year==='string' || typeof year==='number') &&
    /^\d{4}$/.test(String(year)) && Number(year)>=1800 && Number(year)<=2200;
  let meta = button.querySelector('.tile-meta');
  if (!meta && !valid && !subtitle) return;
  if (!meta) {
    meta = document.createElement('span');
    meta.className = 'tile-meta';
    button.append(meta);
  }
  const existing = thumb.querySelector('.co-year');
  if (!valid) existing?.remove();
  meta.textContent = '';
  if (valid) {
    const badge = existing || document.createElement('span');
    badge.className = 'co-year';
    badge.textContent = String(year);
    badge.setAttribute('aria-hidden','true');
    if (!existing) thumb.append(badge);
    const text = document.createElement('span');
    text.className = 'co-year-caption';
    text.textContent = String(year) + (subtitle ? ' · ' : '');
    meta.append(text);
  }
  if (subtitle) meta.append(document.createTextNode(subtitle));
  meta.classList.toggle('co-only-year',valid && !subtitle);
  meta.hidden = !valid && !subtitle;
}

// Promote only actual, partial playback. Never infer watched status from missing progress.
export function cardProgress(thumb,bar) {
  let meter = thumb.querySelector('.co-meter');
  if (!(bar.value>0 && bar.value<bar.max && Number.isFinite(bar.max))) {
    meter?.remove();
    return;
  }
  if (!meter) {
    meter=document.createElement('span');
    meter.className='co-meter';
    meter.setAttribute('aria-hidden','true');
    thumb.append(meter);
  }
  const ratio=bar.value/bar.max;
  meter.dataset.percent=Math.min(99,Math.round(ratio*100))+'%';
  const minutes=Math.ceil((bar.max-bar.value)/60);
  meter.dataset.left=minutes+' min left';
  meter.style.setProperty('--co-angle',(ratio*360)+'deg');
}

// Title stays in the accessibility tree. Reveal a decoded mark OR the text,
// never text followed by a late logo. The deadline includes metadata lookup.
export function showClearTitle(heading, logo, resolve, current, observe=false) {
  let done=false, deadline, delay, observer;
  logo.alt='';
  logo.hidden=true;
  logo.decoding='async';
  logo.fetchPriority='high';
  logo.referrerPolicy='no-referrer';
  heading.classList.remove('visually-hidden');
  heading.style.opacity='0';
  function stop() {
    done=true;
    observer?.disconnect();
    clearTimeout(delay);
    clearTimeout(deadline);
    logo.onload=logo.onerror=null;
  }
  function finish(ok) {
    if (done) return;
    stop();
    if (!ok) logo.removeAttribute('src');
    if (!current() || !heading.isConnected || !logo.isConnected) return;
    heading.classList.toggle('visually-hidden',ok);
    heading.style.removeProperty('opacity');
    logo.hidden=!ok;
  }
  async function load() {
    if (done || !current() || !heading.isConnected) return;
    deadline=setTimeout(()=>finish(false),1300);
    try {
      const path=await resolve();
      if (done || !current() || !heading.isConnected) return;
      if (!path || !/^\/v1\/web\/(?:ties\/art\/[\w-]{32}\/logo|art\/[\w-]{32}\/logo\.png)$/.test(path)) return finish(false);
      logo.onerror=()=>finish(false);
      logo.onload=async()=>{
        try {
          if (logo.decode) await logo.decode();
          finish(logo.naturalWidth>0 && logo.naturalHeight>0);
        } catch {finish(false);}
      };
      logo.src=path;
    } catch {finish(false);}
  }
  if (observe && typeof IntersectionObserver!=='undefined') {
    // Skip suppressed/offscreen heroes and slides that the user swipes past.
    observer=new IntersectionObserver(entries=>{
      clearTimeout(delay);
      if (!done && entries.at(-1)?.isIntersecting) delay=setTimeout(()=>{
        observer.disconnect();
        load();
      },65);
    });
    observer.observe(heading);
  } else queueMicrotask(load);
  return ()=>{
    stop();
    logo.removeAttribute('src');
    logo.hidden=true;
    heading.style.removeProperty('opacity');
    heading.classList.remove('visually-hidden');
  };
}

// Only show public data the provider actually reported. Revenue is worldwide
// gross, not profit; one known figure is still useful in About on its own.
export function detailFacts(data,movie){
  const amount=value=>movie&&Number.isSafeInteger(value)&&value>0?value:null;
  const budget=amount(data.budget),revenue=amount(data.revenue);
  const dollars=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
  const earned=revenue?dollars.format(revenue):'',cost=budget?dollars.format(budget):'';
  const rated=Number.isSafeInteger(data.voteCount)&&data.voteCount>0&&Number.isFinite(data.rating)&&data.rating>=0&&data.rating<=10;
  const rating=rated?data.rating.toFixed(1)+' / 10':'';
  let release='';
  if(movie&&typeof data.releaseDate==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(data.releaseDate)){
    const date=new Date(data.releaseDate+'T00:00:00Z');
    if(Number.isFinite(date.valueOf())&&date.toISOString().slice(0,10)===data.releaseDate)
      release=new Intl.DateTimeFormat(undefined,{dateStyle:'long',timeZone:'UTC'}).format(date);
  }
  return {budget,revenue,cost,earned,rating,release};
}

export function renderBoxOffice(section,{budget,revenue,earned,cost}){
  section.replaceChildren();section.hidden=!budget||!revenue;
  if(section.hidden)return;
  section.append(element('h3','','Box Office'));
  const short=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',notation:'compact',maximumFractionDigits:1});
  for(const [label,value,full] of [['Worldwide',revenue,earned],['Budget',budget,cost]]){
    const row=element('div','ties-amount'),bar=element('progress');
    bar.setAttribute('aria-hidden','true');bar.max=Math.max(revenue,budget);bar.value=value;
    const amount=element('strong','',short.format(value));
    amount.title=full;amount.setAttribute('aria-label',full+' USD');
    row.append(element('span','',label),bar,amount);section.append(row);
  }
  const ratio=revenue/budget;
  section.append(element('p','',(ratio<.05?'<0.1':ratio.toFixed(1))+'× its budget'));
}

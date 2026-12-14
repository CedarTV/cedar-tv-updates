import {createTieAdapter} from './browser-tie-adapter.js?v=1';
import {mountTies} from './tailnet-ties.js?v=27';
import {mountHomeDiscover} from './home-discover.js?v=14';
import { directRadioStream } from './radio-stream.js?v=1';
import { radioCatalog } from './radio-directory.js?v=1';
import { createPlayer, DEMO_URL } from './player.js?v=11';
import { createDemoProgress } from './progress.js';
import { createLibraryState } from './library-state.js';
import { createLocalFilePlayer, createLocalHistory, mountLocalHistory, LOCAL_VIDEO_ACCEPT } from './local-file.js?v=2';
import { mountSettings } from './settings.js?v=25';
import { createNavigationStore, applyNavigationLayout } from './navigation-layout.js';
import { mountHomeSetup } from './home-setup.js?v=18';
import { mountTitleDetails } from './title-details.js?v=11';
import { mountLiveGuide, mountScopedLiveGuide } from './live-guide.js?v=7';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const privatePlayback=false,privateTies=false,siloSignIn=false,privateGuide=false,readOnlyGuide=false;
const branchStore=null;
const radioStream=directRadioStream;
const publicBrowser=true;
let guideAccess=null,liveGuideBridge=null;
const edges=document.createElement('link');
edges.rel='stylesheet';edges.href='./safari-edges.css?v=4';document.head.append(edges);
const pages = new Set(['home', 'live', 'library', 'listen', 'search', 'settings']);
const clips = privatePlayback ? [] : [
  { title: 'Big Buck Bunny', art: 'hero', note: 'Full film · HD', at: 0 },
  { title: 'A Morning in the Forest', art: 'forest', note: 'Chapter · 1:40', at: 100 },
  { title: 'Trouble in the Trees', art: 'trailer', note: 'Chapter · 2:50', at: 170 },
  { title: 'Bunny’s Big Plan', art: 'chapter', note: 'Chapter · 6:00', at: 360 },
  { title: 'The Finale', art: 'outro', note: 'Chapter · 7:15', at: 435 },
];
const stage = $('#watch-dialog');
const video = $('#video');
const playbackStatus = $('#player-status');
let pairing, shared, sharedClips = [], tiePath = null, stopTie = null, homeDiscover=null, lastSiloStage='checking';
const resumeBehavior = () => prefs?.resumeBehavior;
const tieAPI=createTieAdapter(video);
const player = createPlayer(video, playbackStatus, {
  resumeBehavior,
  canPlayShared: path => path===tiePath || pairing?.canPlay(path),
  onAccessEnded: () => pairing?.refresh(),
});
const localHistory = privatePlayback ? createLocalHistory() : null;
const localPlayer = createLocalFilePlayer(video, playbackStatus, {history:localHistory, resumeBehavior});
let localShelf, playbackControls;
const library = privatePlayback ? null : createLibraryState(['big-buck-bunny']);
const localInput = $('#local-video');
localInput.accept = LOCAL_VIDEO_ACCEPT;
const chapterDisclosure = $('#chapters-disclosure');
let sourceMode = null;
const progress = privatePlayback ? null : createDemoProgress();
const speed = $('#playback-speed');
const chapterList = $('#player-chapters');
let activeView = 'home', resume = progress?.get() || 0, hasPlayed = false, finished = false;
let lastSave = 0;
let homeSetup = null, guide = null, prefs = null, details = null, leavingPage = false;
let settingsReturn = 'home';
const listenPage = mountListen();
document.documentElement.dataset.cedarView = 'home';
const formatTime = seconds => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

for (const clip of clips) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'player-chapter';
  button.dataset.chapter = String(clip.at);
  const stamp = document.createElement('span');
  stamp.className = 'chapter-time';
  stamp.textContent = formatTime(clip.at);
  const title = document.createElement('span');
  title.textContent = clip.at === 0 ? 'Opening' : clip.title;
  button.append(stamp, title);
  chapterList.append(button);
}

const chapterButtons = [...chapterList.querySelectorAll('[data-chapter]')];
const timelineButtons = [...$$('[data-skip]'), ...chapterButtons];
let lastTimelineReady = null, lastChapter = null;

function renderResume() {
  if (privatePlayback) return shared?.drawResume();
  $('#continue-shelf').hidden = resume < 1;
  $('#resume-time').hidden = prefs?.showProgress === false;
  $('#resume-time').textContent = resume >= 1 ? `Resume · ${formatTime(resume)}` : 'Resume';
  homeSetup?.refresh();
}
renderResume();

function setTimeline() {
  const ready = stage.open && video.readyState >= 1 && Number.isFinite(video.duration);
  if (ready !== lastTimelineReady) {
    timelineButtons.forEach(button => { button.disabled = !ready; });
    lastTimelineReady = ready;
  }
  const current = ready && sourceMode === 'demo' ? clips.reduce((at, clip) => clip.at <= video.currentTime + 0.15 ? clip.at : at, 0) : null;
  if (current === lastChapter) return;
  chapterButtons.forEach(button => {
    if (Number(button.dataset.chapter) === current) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
  lastChapter = current;
}

function saveCheckpoint(force = false) {
  if (sourceMode === 'shared') { if (hasPlayed) shared?.checkpoint(); return; }
  if (sourceMode !== 'demo' || !hasPlayed || finished || !Number.isFinite(video.duration) || video.currentTime < 1) return;
  if (!force && Date.now() - lastSave < 4800) return;
  resume = progress.save(video.currentTime, video.duration);
  lastSave = Date.now();
  renderResume();
}

function seek(seconds) {
  if (!stage.open || video.readyState < 1 || !Number.isFinite(video.duration)) return;
  video.currentTime = Math.max(0, Math.min(seconds, Math.max(0, video.duration - .25)));
  setTimeline();
}

function makeTile(clip) {
  const item = document.createElement('button');
  item.type = 'button';
  item.className = 'tile';
  if (clip.shared) item.dataset.pairedAbout = clip.id;
  else if (clip.at === 0) item.dataset.about = '';
  else item.dataset.play = String(clip.at);
  const frame = document.createElement('span');
  frame.className = 'thumb';
  const image = document.createElement('img');
  if (clip.shared) {
    // A local title treatment doubles as the loading state and as a real
    // fallback for missing posters. Never substitute another title's art.
    const fallback = document.createElement('span');
    fallback.className = 'shared-no-poster';
    fallback.setAttribute('aria-hidden','true');
    fallback.textContent = clip.title;
    frame.append(fallback);
    if (clip.posterPath) {
      image.dataset.sharedPoster = '';
      image.src = clip.posterPath;
    } else image.hidden = true;
  } else image.src = './art/' + clip.art + '.webp';
  image.alt = '';
  image.width = 640;
  image.height = 360;
  image.loading = 'lazy';
  frame.append(image);
  const title = document.createElement('span');
  title.className = 'tile-title';
  title.textContent = clip.title;
  const caption = document.createElement('span');
  caption.className = 'tile-meta';
  caption.textContent = clip.note;
  item.append(frame, title, caption);
  return item;
}
function paint(parent, items) { parent.replaceChildren(...items.map(makeTile)); }
paint($('[data-cards=chapters]'), clips.slice(1));
paint($('[data-cards=library]'), clips.slice(0, 1));
function renderMyList(announce = '') {
  const saved = library.has('big-buck-bunny');
  paint($('[data-cards=my-list]'), saved ? clips.slice(0, 1) : []);
  $('#my-list-empty').hidden = saved;
  const note = library.isPersistent() ? 'My List stays in this browser.' : 'Changes last until you reload this page.';
  $('#my-list-note').textContent = [announce, saved || announce ? note : ''].filter(Boolean).join(' ');
  $$('[data-library-toggle]').forEach(button => {
    button.setAttribute('aria-pressed', String(saved));
    button.setAttribute('aria-label', 'My List: Big Buck Bunny');
    button.textContent = saved ? '✓ In My List' : '+ My List';
  });
  homeSetup?.refresh();
}
if (!privatePlayback) renderMyList();
function searchText(text) {
  return text.normalize('NFD').replace(/\p{Mark}/gu,'').toLowerCase();
}
function filter() {
  if (shared?.search?.($('#query').value)) return;
  const query = searchText($('#query').value.trim());
  const catalog = privatePlayback ? sharedClips : clips;
  const matches = catalog.filter(({ title, note }) => searchText(title + ' ' + note).includes(query));
  paint($('[data-cards=search]'), matches);
  $('#search-results-title').textContent = query ? 'Search results' : privatePlayback ? 'Shared With This Browser' : 'Browse the demo';
  $('#search-summary').textContent = query ? (matches.length ? `${matches.length} result${matches.length === 1 ? '' : 's'}` : 'No matches.') : privatePlayback && !sharedClips.length ? 'No shared titles yet.' : '';
}
filter();
$('#query').addEventListener('input', filter);
function show(name, focus = false) {
  if (!pages.has(name)) return;
  const settingsBackdrop = $('#settings-backdrop');
  if (name === 'settings' && activeView !== 'settings') {
    settingsReturn = activeView;
    // Only carry forward a loaded, scoped Home image. Never put account,
    // source or externally hosted content in the decorative backdrop.
    const hero = $('#view-home .cd-feature .hero-art img:not([hidden])');
    if (activeView === 'home' && window.scrollY < 48 &&
        matchMedia('(max-width:760px)').matches && hero?.complete && hero.naturalWidth) {
      const art = new URL(hero.currentSrc || hero.src, location.href);
      if (art.origin === location.origin && /^\/v1\/web\/ties\/art\/[\w-]{32}(?:\/backdrop)?$/.test(art.pathname) && !art.search && !art.hash) {
        settingsBackdrop.src = art.pathname;
        settingsBackdrop.hidden = false;
      }
    }
  } else if (name !== 'settings' && settingsBackdrop.hasAttribute('src')) {
    settingsBackdrop.hidden = true;
    settingsBackdrop.removeAttribute('src');
  }
  if (name !== activeView) shared?.leaveView?.();
  listenPage.navigate(activeView, name);
  activeView = name;
  document.documentElement.dataset.cedarView = name;
  $$('.view').forEach((view) => { view.hidden = view.id !== 'view-' + name; });
  $$('.nav-item').forEach((button) => {
    if (button.dataset.view === name) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  $('#page-label').textContent = name[0].toUpperCase() + name.slice(1);
  $('.sidebar-context').hidden = name !== 'home';
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (name === 'listen') listenPage.enter(focus);
  if (name === 'live') {
    if (privateGuide) liveGuideBridge?.show();
    else guide?.refresh();
  } else liveGuideBridge?.hide();
  if (name === 'settings') {
    settings.open?.();
    if (focus) $('#settings-title').focus({ preventScroll: true });
  }
  if (focus && name === 'search') $('#query').focus({ preventScroll: true });
}
function openPlayback(mode,sharedTitle) {
  listenPage.pause();
  if (stage.open) stage.close();
  $$('dialog[open]').forEach(dialog => dialog.close());
  sourceMode = null;
  player.stop();
  localPlayer.stop();
  hasPlayed = false;
  finished = false;
  lastSave = 0;
  sourceMode = mode;
  chapterDisclosure.open = false;
  chapterDisclosure.hidden = mode !== 'demo';
  const title = mode === 'demo' ? 'Big Buck Bunny' : ['shared','tie'].includes(mode) ? sharedTitle : 'Local video';
  $('#watch-title').textContent = title;
  video.setAttribute('aria-label', title + ' video player');
  $('#paired-player-actions').hidden = mode !== 'shared';
  if (mode === 'demo') video.setAttribute('poster', './art/hero.webp');
  else video.removeAttribute('poster');
  stage.showModal();
  if (privatePlayback) {
    // A hardware Space press should pause, not activate the default Close button.
    const heading = $('#watch-title');
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
  }
  setTimeline();
}
function play(at) {
  if (privatePlayback) return;
  openPlayback('demo');
  // Chapter starts are explicit; only the saved position follows the preference.
  player.play(DEMO_URL, { startAt: at, saved: Math.abs(at - resume) < .5, type: 'hls' }).catch(() => {});
}
function playLocal(file,restart = false,chosen = false) {
  openPlayback('local');
  localPlayer.play(file,{restart,chosen}).catch(() => {});
}
$('#open-local-video').addEventListener('click', () => localInput.click());
localInput.addEventListener('change', () => {
  const file = localInput.files?.[0];
  localInput.value = '';
  if (!file) return;
  playLocal(file);
});
video.addEventListener('emptied', setTimeline);
video.addEventListener('loadedmetadata', () => {
  video.playbackRate = Number(speed.value);
  setTimeline();
});
video.addEventListener('playing', () => {
  hasPlayed = true;
  finished = false;
  setTimeline();
});
video.addEventListener('timeupdate', () => {
  if (!stage.open) return;
  setTimeline();
  saveCheckpoint();
});
video.addEventListener('pause', () => { if (stage.open) saveCheckpoint(true); });
video.addEventListener('seeked', () => { if (stage.open) { setTimeline(); saveCheckpoint(true); } });
video.addEventListener('ended', () => {
  if (sourceMode === 'shared') { if (hasPlayed) shared?.checkpoint(); return; }
  if (sourceMode !== 'demo') return;
  finished = true;
  resume = progress.clear();
  renderResume();
});
speed.addEventListener('change', () => { video.playbackRate = Number(speed.value); });
window.addEventListener('cedar:ties-source-change',event=>{
  if(event.detail?.connected===false&&sourceMode==='tie'&&stage.open)stage.close();
});
stage.addEventListener('close', () => {
  if (stage.open) return;
  const mode = sourceMode;
  if(mode==='tie'){stopTie?.(tiePath);tiePath=null;}
  saveCheckpoint(true);
  sourceMode = null;
  player.stop();
  localPlayer.stop();
  hasPlayed = false;
  setTimeline();
  if (mode === 'local' && localShelf && !leavingPage) localShelf.closed();
  else if (mode === 'shared' && !leavingPage) shared?.closePlayer();
  else if (!leavingPage) details?.returnFromPlayer?.();
});
if (!privatePlayback) {
  $('#resume-card').addEventListener('click', () => play(resume));
  $('#clear-progress').addEventListener('click', () => {
    resume = progress.clear();
    renderResume();
    $('#browse').querySelector('button')?.focus({ preventScroll: true });
  });
}
const homeDialog = $('#home-setup-dialog');
homeSetup = mountHomeSetup($('#home-setup-panel'), {
  onClose: () => homeDialog.close(), browseTitle: privatePlayback ? 'Shared With This Browser' : null,
  siloHome: siloSignIn, branchStore, discoveryHome: true,
});
if (!privatePlayback) details = mountTitleDetails($('#info-dialog'), {
  clips,
  getResume: () => resume,
  showProgress: () => prefs?.showProgress !== false,
  isSaved: () => library.has('big-buck-bunny'),
  onToggle: () => {
    const saved = library.toggle('big-buck-bunny');
    renderMyList(saved ? 'Saved to My List.' : 'Removed from My List.');
    return saved;
  },
  onPlay: play,
});
function openPairing() { pairing?.open(); }
import('./player-surface.js?v=2').then(({mountPlayerSurface})=>{
  mountPlayerSurface(stage,video,{seek});
}).catch(()=>{});

function applyPreferences(next, key) {
  prefs = next;
  const seconds = Number(prefs.skipSeconds) || 10;
  for (const button of $$('[data-skip]')) {
    const back = Number(button.dataset.skip) < 0;
    button.textContent = (back ? '−' : '+') + seconds + 's';
    button.setAttribute('aria-label', (back ? 'Go back ' : 'Skip forward ') + seconds + ' seconds');
  }
  if (key === 'playbackRate' && [...speed.options].some(option => option.value === String(prefs.playbackRate))) {
    speed.value = String(prefs.playbackRate);
    video.playbackRate = prefs.playbackRate;
  }
  if (key === 'showProgress') localShelf?.drawLibrary();
  const guidePrefs = {
    guideStyle: prefs.guideStyle,
    timeFormat: prefs.timeFormat,
    cleanUpNames: prefs.cleanUpNames,
    countryFlags: prefs.countryFlags,
    sportIcons: prefs.sportIcons,
    emptySlotLabel: prefs.emptySlotLabel
  };
  guide?.update(guidePrefs);
  liveGuideBridge?.update(guidePrefs);
  renderResume();
}
// Browser-only order; Home, Search and Settings remain reachable.
let navigationStorage;
try { navigationStorage = window.localStorage; } catch { navigationStorage = undefined; }
const navigation = createNavigationStore(navigationStorage);
const applyNavigation = (layout = navigation.get()) => applyNavigationLayout($('.nav'), layout);
applyNavigation();
const settings = mountSettings($('#settings-panel'), {
  homeSetup,
  navigation: { store: navigation, onChange: applyNavigation },
  onChange: applyPreferences,
  filterTrackDefaults:prefs => playbackControls?.filterDefaults(prefs) ?? prefs,
  onPair: privatePlayback ? openPairing : undefined,
  tieAPI, openTieTitle:item=>{show('library');stopTie?.openTitle?.(item,$('#view-library'),'Back to Library');},
  webAccessLabel: siloSignIn ? 'Silo Sign-In' : undefined,
  onClose: () => show(settingsReturn),
  onReset: privatePlayback ? null : () => {
    library.clear();
    resume = progress.clear();
    renderMyList();
    renderResume();
    return undefined;
  },
});
applyPreferences(settings.get(), 'playbackRate');
for(const href of ['./tailnet-ties.css?v=15','./home-discover.css?v=2','./branch-browse.css?v=6']){
 const style=document.createElement('link');style.rel='stylesheet';style.href=href;document.head.append(style);
}
stopTie=mountTies({transport:tieAPI,browserLibrary:tieAPI,getPreferences:()=>settings.get(),openMediaServers:()=>{show('settings');settings.openMediaServers();},play:(title,path,direct)=>{
 if(!direct||!/^https:\/\//.test(path))return;
 openPlayback('tie',title);tiePath=path;void player.play(path,{direct:true});
}});
homeDiscover=mountHomeDiscover({homeSetup,loadDiscovery:signal=>tieAPI('discover',{},signal),
  heroLogo:item=>stopTie?.heroLogo(item),heroMetadata:item=>stopTie?.heroMetadata(item),
  onOpen:(item,label)=>stopTie?.openTitle(item,$('#view-home'),label),onSearch:()=>show('search',true)
});
function renderBrowserTitles(){
 const library=$('#view-library');
 for(const [kind,label] of [['bookmark','Saved Titles'],['favorite','Favorites']]){
   let section=library.querySelector('[data-browser-titles="'+kind+'"]');
   if(!section){
     section=document.createElement('section');section.className='shelf';section.dataset.browserTitles=kind;
     const title=document.createElement('h2'),rail=document.createElement('div');
     title.textContent=label;rail.className='rail';section.append(title,rail);library.querySelector('#my-list').before(section);
   }
   const rows=tieAPI.list(kind);section.hidden=!rows.length;
   const rail=section.querySelector('.rail');rail.replaceChildren();
   for(const item of rows){
     const b=document.createElement('button');b.type='button';b.className='tile';
     const frame=document.createElement('span');frame.className='thumb shared-no-poster';frame.textContent=item.title;frame.setAttribute('aria-hidden','true');
     const title=document.createElement('span');title.className='tile-title';title.textContent=item.title;
     b.append(frame,title);b.addEventListener('click',()=>stopTie.openTitle(item,library,'Back to Library'));rail.append(b);
   }
 }
}
renderBrowserTitles();
window.addEventListener('cedar:local-titles-change',renderBrowserTitles);
window.addEventListener('cedar:ties-source-change',({detail})=>{
 homeDiscover?.update(detail?.connected?'idle':null);
 renderBrowserTitles();
});

if (!privatePlayback) guide = mountLiveGuide($('#view-live'), {
  guideStyle: prefs.guideStyle, timeFormat: prefs.timeFormat,
  cleanUpNames: prefs.cleanUpNames, countryFlags: prefs.countryFlags,
  sportIcons: prefs.sportIcons, emptySlotLabel: prefs.emptySlotLabel,
  clips,
  onPlay: startAt => play(Number.isFinite(startAt) ? startAt : 0),
});
if (readOnlyGuide) {
  const page=$('#view-live');
  const fallback=page.querySelector('.empty-state');
  if(fallback)fallback.hidden=true;
  const note=document.createElement('p');
  note.className='cg-authorization-note';
  note.textContent='Guide preview · Live playback and recording aren’t available here.';
  const holder=document.createElement('div');
  holder.id='scoped-live-guide';page.append(note,holder);
  liveGuideBridge=mountScopedLiveGuide(holder,{
    guideStyle:prefs?.guideStyle,timeFormat:prefs?.timeFormat,
    cleanUpNames:prefs?.cleanUpNames,countryFlags:prefs?.countryFlags,
    sportIcons:prefs?.sportIcons,emptySlotLabel:prefs?.emptySlotLabel
  });
  if(activeView==='live')liveGuideBridge.show();
} else if (privateGuide)
  import('./private-guide-bridge.js?v=7').then(({mountPrivateGuideBridge})=>{
    if (leavingPage) return;
    liveGuideBridge=mountPrivateGuideBridge($('#view-live'),{
      guideStyle:prefs?.guideStyle,timeFormat:prefs?.timeFormat,
      cleanUpNames:prefs?.cleanUpNames,countryFlags:prefs?.countryFlags,
      sportIcons:prefs?.sportIcons,emptySlotLabel:prefs?.emptySlotLabel,
      getAccess:()=>guideAccess,
      onExpired:()=>pairing?.refresh(),
    });
    liveGuideBridge.setAccess(guideAccess);
    if (activeView==='live') liveGuideBridge.show();
  }).catch(()=>{});
if (prefs.startPage && prefs.startPage !== 'home' &&
    navigation.get().items.some(item => item.id === prefs.startPage && item.visible))
  show(prefs.startPage);

document.addEventListener('click', (event) => {
  const action = event.target.closest('button');
  if (!action) return;
  if (action.dataset.view) show(action.dataset.view, true);
  if (action.dataset.jump) {
    if (activeView !== 'home') show('home');
    document.getElementById(action.dataset.jump)?.scrollIntoView({ block: 'start' });
  }
  if ('play' in action.dataset) play(Number(action.dataset.play));
  if ('skip' in action.dataset) seek(video.currentTime + Math.sign(Number(action.dataset.skip)) * (Number(prefs?.skipSeconds) || 10));
  if ('chapter' in action.dataset) seek(Number(action.dataset.chapter));
  if (library && 'libraryToggle' in action.dataset) {
    const saved = library.toggle('big-buck-bunny');
    renderMyList(saved ? 'Saved to My List.' : 'Removed from My List.');
  }
  if ('about' in action.dataset) details?.open();
  if ('pairedAbout' in action.dataset) shared?.openDetails(action.dataset.pairedAbout,action);
  if ('pairedResume' in action.dataset) shared?.resume(action.dataset.pairedResume,action);
  if ('homeSetup' in action.dataset) { homeSetup.open(); homeDialog.showModal(); }
  if ('pair' in action.dataset && !action.closest('#settings-panel')) openPairing();
  if ('close' in action.dataset) action.closest('dialog')?.close();
});
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') pairing?.refresh();
  if (document.visibilityState === 'hidden' && stage.open) saveCheckpoint(true);
});
window.addEventListener('pageshow', e => { leavingPage = false; if (e.persisted) pairing?.restore(); });
window.addEventListener('pagehide', (e) => {
  listenPage.suspend(e.persisted);
  leavingPage = true;
  if (stage.open) saveCheckpoint(true);
  localInput.value = '';
  pairing?.suspend();
  if (e.persisted) { if (stage.open) stage.close(); player.stop(); localPlayer.stop(); return; }
  guide?.destroy();
  liveGuideBridge?.destroy();
  player.destroy();
  localPlayer.destroy();
});

// Listen owns a tab-local queue. Nothing from File objects goes to the network,
// browser storage, the URL, or session history. Only the current track needs a blob URL.
function mountListen() {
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
    if (activeView !== 'listen' || !Object.hasOwn(pages,target) || target === section) return;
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
      if (activeView !== 'listen') show('listen');
      if (section === 'home') restoreHome();
      else { query.value = notice.textContent = ''; render(); title.focus({preventScroll:true}); }
    } finally { restoring = false; }
  });
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.key !== 'Escape' || e.isComposing || activeView !== 'listen' || $('dialog[open]')) return;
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
      if (activeView==='listen') remember('replaceState','listen',section);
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
      const target=activeView==='listen'?title:$('.nav-item[aria-current=page]');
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

import {mountBrowserTie} from './browser-tie-panel.js?v=1';
import {mountListen} from './listen.js?v=1';
import { createPlayer, DEMO_URL, FIXTURE_URL } from './player.js?v=6';
import { mountDemoPairing } from './pairing.js?v=6';
import { createDemoProgress } from './progress.js';
import { createLibraryState } from './library-state.js';
import { createLocalFilePlayer, LOCAL_VIDEO_ACCEPT } from './local-file.js';
import { mountSettings } from './settings.js?v=6';
import { mountHomeSetup } from './home-setup.js';
import { mountTitleDetails } from './title-details.js?v=5';
import { mountLiveGuide } from './live-guide.js?v=5';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const pages = new Set(['home', 'live', 'library', 'listen', 'search', 'settings']);
const clips = [
  { title: 'Big Buck Bunny', art: 'hero', note: 'Full film · HD', at: 0 },
  { title: 'A Morning in the Forest', art: 'forest', note: 'Chapter · 1:40', at: 100 },
  { title: 'Trouble in the Trees', art: 'trailer', note: 'Chapter · 2:50', at: 170 },
  { title: 'Bunny’s Big Plan', art: 'chapter', note: 'Chapter · 6:00', at: 360 },
  { title: 'The Finale', art: 'outro', note: 'Chapter · 7:15', at: 435 },
];
const stage = $('#watch-dialog');
const video = $('#video');
const playbackStatus = $('#player-status');
let pairing = null;
const player = createPlayer(video, playbackStatus, {isFixtureApproved:()=>pairing?.state().playable === true});
const sharedClip = {title:'Cedar Test Film', art:'paired-fixture', note:'Approved test title · 12s', fixture:true};
const localPlayer = createLocalFilePlayer(video, playbackStatus);
const library = createLibraryState(['big-buck-bunny']);
const localInput = $('#local-video');
localInput.accept = LOCAL_VIDEO_ACCEPT;
const chapterDisclosure = $('#chapters-disclosure');
let sourceMode = null;
const progress = createDemoProgress();
const speed = $('#playback-speed');
const chapterList = $('#player-chapters');
let activeView = 'home', resume = progress.get(), hasPlayed = false, finished = false;
let lastSave = 0;
let homeSetup = null, guide = null, prefs = null, details = null, leavingPage = false;
let settingsReturn = 'home';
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
  if (clip.fixture) item.dataset.pairedAbout = '';
  else if (clip.at === 0) item.dataset.about = '';
  else item.dataset.play = String(clip.at);
  const frame = document.createElement('span');
  frame.className = 'thumb';
  const image = document.createElement('img');
  image.src = './art/' + clip.art + '.webp';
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
renderMyList();
function filter() {
  const query = $('#query').value.trim().toLowerCase();
  const catalog = pairing?.state().playable ? [...clips, sharedClip] : clips;
  const matches = catalog.filter(({ title, note }) => (title + ' ' + note).toLowerCase().includes(query));
  paint($('[data-cards=search]'), matches);
  $('#search-results-title').textContent = query ? 'Search results' : 'Browse the demo';
  $('#search-summary').textContent = query ? (matches.length ? `${matches.length} result${matches.length === 1 ? '' : 's'}` : 'No matches in this preview.') : '';
}
filter();
$('#query').addEventListener('input', filter);
const listenPage=mountListen({stage,show,activePage:()=>activeView});
mountBrowserTie($('#browser-tie'),{beforePlay:()=>listenPage.pause()});
function show(name, focus = false) {
  if (!pages.has(name)) return;
  if (name === 'settings' && activeView !== 'settings') settingsReturn = activeView;
  listenPage.navigate(activeView,name);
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
  if (name === 'live') guide?.refresh();
  if (name === 'listen') listenPage.enter(focus);
  if (name === 'settings') {
    settings.open?.();
    if (focus) $('#settings-title').focus({ preventScroll: true });
  }
  if (focus && name === 'search') $('#query').focus({ preventScroll: true });
}
function openPlayback(mode) {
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
  const title = mode === 'demo' ? 'Big Buck Bunny' : mode === 'fixture' ? sharedClip.title : 'Local video';
  $('#watch-title').textContent = title;
  video.setAttribute('aria-label', title + ' video player');
  $('#paired-player-actions').hidden = mode !== 'fixture';
  if (mode === 'demo') video.setAttribute('poster', './art/hero.webp');
  else if (mode === 'fixture') video.setAttribute('poster','./art/paired-fixture.webp?v=6');
  else video.removeAttribute('poster');
  stage.showModal();
  setTimeline();
}
function play(at) {
  openPlayback('demo');
  player.play(DEMO_URL, { startAt: at, type: 'hls' }).catch(() => {});
}
$('#open-local-video').addEventListener('click', () => localInput.click());
localInput.addEventListener('change', () => {
  const file = localInput.files?.[0];
  localInput.value = '';
  if (!file) return;
  openPlayback('local');
  localPlayer.play(file).catch(() => {});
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
  if (sourceMode !== 'demo') return;
  finished = true;
  resume = progress.clear();
  renderResume();
});
speed.addEventListener('change', () => { video.playbackRate = Number(speed.value); });
stage.addEventListener('close', () => {
  if (stage.open) return;
  const mode = sourceMode;
  saveCheckpoint(true);
  sourceMode = null;
  player.stop();
  localPlayer.stop();
  hasPlayed = false;
  setTimeline();
  if (mode === 'fixture') {
    pairing?.stop();
    if (!leavingPage && pairing?.state().playable) $('[data-cards=paired-demo] button')?.focus({preventScroll:true});
  } else if (!leavingPage) details?.returnFromPlayer?.();
});
$('#resume-card').addEventListener('click', () => play(resume));
$('#clear-progress').addEventListener('click', () => {
  resume = progress.clear();
  renderResume();
  $('#browse').querySelector('button')?.focus({ preventScroll: true });
});
const homeDialog = $('#home-setup-dialog');
homeSetup = mountHomeSetup($('#home-setup-panel'), { onClose: () => homeDialog.close() });
details = mountTitleDetails($('#info-dialog'), {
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
const pairDialog = $('#pair-dialog');
const pairedTitleDialog = $('#paired-title-dialog');
pairing = mountDemoPairing($('#pair-content'), {
  onLibrary: () => { pairDialog.close(); show('library', true); $('[data-cards=paired-demo] button')?.focus(); },
  onChange: ({stage: state, playable}) => {
    const shelf = $('#paired-demo-shelf');
    if (shelf.hidden === playable) {
      shelf.hidden = !playable;
      paint($('[data-cards=paired-demo]'), playable ? [sharedClip] : []);
      filter();
    }
    if (!playable && ['revoked','ended'].includes(state)) {
      if (pairedTitleDialog.open) pairedTitleDialog.close();
      if (sourceMode === 'fixture') { player.stop(); stage.close(); }
      $('#paired-demo-status').textContent = state === 'revoked' ? 'Test access revoked. Playback stopped.' : 'Test access expired.';
    }
  },
});
function openPairing() { pairing.refresh(); if (!pairDialog.open) pairDialog.showModal(); }
$('#play-paired-title').addEventListener('click', () => {
  if (!pairing.play()) return;
  openPlayback('fixture');
  player.play(FIXTURE_URL).catch(() => {});
});
$('#manage-paired-title').addEventListener('click', () => { pairedTitleDialog.close(); openPairing(); });
$('#revoke-test-playback').addEventListener('click', () => { pairing.revoke(); show('library'); openPairing(); });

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
  guide?.update({ guideStyle: prefs.guideStyle, timeFormat: prefs.timeFormat });
  renderResume();
}
const settings = mountSettings($('#settings-panel'), {
  onChange: applyPreferences,
  onPair: openPairing,
  onClose: () => show(settingsReturn),
  onReset: () => {
    library.clear();
    pairing.reset();
    resume = progress.clear();
    renderMyList();
    renderResume();
    return undefined;
  },
});
applyPreferences(settings.get(), 'playbackRate');
guide = mountLiveGuide($('#view-live'), {
  guideStyle: prefs.guideStyle, timeFormat: prefs.timeFormat, clips,
  onPlay: startAt => play(Number.isFinite(startAt) ? startAt : 0),
});
if (prefs.startPage && prefs.startPage !== 'home') show(prefs.startPage);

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
  if ('libraryToggle' in action.dataset) {
    const saved = library.toggle('big-buck-bunny');
    renderMyList(saved ? 'Saved to My List.' : 'Removed from My List.');
  }
  if ('about' in action.dataset) details.open();
  if ('pairedAbout' in action.dataset && pairing.state().playable && !pairedTitleDialog.open) pairedTitleDialog.showModal();
  if ('homeSetup' in action.dataset) { homeSetup.open(); homeDialog.showModal(); }
  if ('pair' in action.dataset) openPairing();
  if ('close' in action.dataset) action.closest('dialog')?.close();
});
document.addEventListener('visibilitychange', () => {
  pairing.refresh();
  if (document.visibilityState === 'hidden' && stage.open) saveCheckpoint(true);
});
window.addEventListener('pageshow', () => { leavingPage = false; });
window.addEventListener('pagehide', (e) => {
  listenPage.suspend(e.persisted);
  leavingPage = true;
  if (stage.open) saveCheckpoint(true);
  pairing.reset();
  if (e.persisted) { if (stage.open) stage.close(); player.stop(); localPlayer.stop(); return; }
  pairing.destroy();
  guide?.destroy();
  player.destroy();
  localPlayer.destroy();
});

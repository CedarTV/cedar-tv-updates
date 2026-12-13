import { createPlayer, DEMO_URL } from './player.js';
import { mountDemoPairing } from './pairing.js';
import { createDemoProgress } from './progress.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const pages = new Set(['home', 'live', 'library', 'search']);
const clips = [
  { title: 'Big Buck Bunny', art: 'hero', note: 'Full film · HD', at: 0 },
  { title: 'A Morning in the Forest', art: 'forest', note: 'Chapter · 1:40', at: 100 },
  { title: 'Trouble in the Trees', art: 'trailer', note: 'Chapter · 2:50', at: 170 },
  { title: 'Bunny’s Big Plan', art: 'chapter', note: 'Chapter · 6:00', at: 360 },
  { title: 'The Finale', art: 'outro', note: 'Chapter · 7:15', at: 435 },
];
const stage = $('#watch-dialog');
const video = $('#video');
const player = createPlayer(video, $('#player-status'));
const progress = createDemoProgress();
const speed = $('#playback-speed');
const chapterList = $('#player-chapters');
let activeView = 'home', resume = progress.get(), hasPlayed = false, finished = false;
let lastSave = 0;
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
  $('#resume-time').textContent = resume >= 1 ? `Resume · ${formatTime(resume)}` : 'Resume';
}
renderResume();

function setTimeline() {
  const ready = stage.open && video.readyState >= 1 && Number.isFinite(video.duration);
  if (ready !== lastTimelineReady) {
    timelineButtons.forEach(button => { button.disabled = !ready; });
    lastTimelineReady = ready;
  }
  const current = ready ? clips.reduce((at, clip) => clip.at <= video.currentTime + 0.15 ? clip.at : at, 0) : null;
  if (current === lastChapter) return;
  chapterButtons.forEach(button => {
    if (Number(button.dataset.chapter) === current) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
  lastChapter = current;
}

function saveCheckpoint(force = false) {
  if (!hasPlayed || finished || !Number.isFinite(video.duration) || video.currentTime < 1) return;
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
  item.dataset.play = String(clip.at);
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
function filter() {
  const query = $('#query').value.trim().toLowerCase();
  const matches = clips.filter(({ title, note }) => (title + ' ' + note).toLowerCase().includes(query));
  paint($('[data-cards=search]'), matches);
  $('#search-results-title').textContent = query ? 'Search results' : 'Browse the demo';
  $('#search-summary').textContent = query ? (matches.length ? `${matches.length} result${matches.length === 1 ? '' : 's'}` : 'No matches in this preview.') : '';
}
filter();
$('#query').addEventListener('input', filter);
function show(name, focus = false) {
  if (!pages.has(name)) return;
  activeView = name;
  $$('.view').forEach((view) => { view.hidden = view.id !== 'view-' + name; });
  $$('.nav-item').forEach((button) => {
    if (button.dataset.view === name) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  $('#page-label').textContent = name[0].toUpperCase() + name.slice(1);
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (focus && name === 'search') $('#query').focus({ preventScroll: true });
}
function closeDialogs() { $$('dialog[open]').forEach((dialog) => dialog.close()); }
function play(at) {
  closeDialogs();
  hasPlayed = false;
  finished = false;
  lastSave = 0;
  chapterList.closest('details')?.removeAttribute('open');
  stage.showModal();
  setTimeline();
  player.play(DEMO_URL, { startAt: at, type: 'hls' }).catch(() => {});
}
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
  finished = true;
  resume = progress.clear();
  renderResume();
});
speed.addEventListener('change', () => { video.playbackRate = Number(speed.value); });
stage.addEventListener('close', () => {
  saveCheckpoint(true);
  player.stop();
  hasPlayed = false;
  setTimeline();
});
$('#resume-card').addEventListener('click', () => play(resume));
$('#clear-progress').addEventListener('click', () => {
  resume = progress.clear();
  renderResume();
  $('#browse').querySelector('button')?.focus({ preventScroll: true });
});
const pairCleanup = mountDemoPairing($('#pair-content'));
document.addEventListener('click', (event) => {
  const action = event.target.closest('button');
  if (!action) return;
  if (action.dataset.view) show(action.dataset.view, true);
  if (action.dataset.jump) {
    if (activeView !== 'home') show('home');
    document.getElementById(action.dataset.jump)?.scrollIntoView({ block: 'start' });
  }
  if ('play' in action.dataset) play(Number(action.dataset.play));
  if ('skip' in action.dataset) seek(video.currentTime + Number(action.dataset.skip));
  if ('chapter' in action.dataset) seek(Number(action.dataset.chapter));
  if ('about' in action.dataset) $('#info-dialog').showModal();
  if ('pair' in action.dataset) $('#pair-dialog').showModal();
  if ('close' in action.dataset) action.closest('dialog')?.close();
});
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden' && stage.open) saveCheckpoint(true);
});
window.addEventListener('pagehide', (e) => {
  if (stage.open) saveCheckpoint(true);
  if (e.persisted) { stage.close(); player.stop(); return; }
  if (typeof pairCleanup === 'function') pairCleanup();
  player.destroy();
});

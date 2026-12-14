// Private player chrome. The existing transport, consent, caption, stats and
// checkpoint owners keep the original media element and every source decision.
export function playerClock(value) {
  if (!Number.isFinite(value) || value < 0) return '–:––';
  const stamp = Math.floor(value), hours = Math.floor(stamp / 3600);
  return (hours ? hours + ':' : '') +
    String(Math.floor(stamp / 60) % 60).padStart(hours ? 2 : 1, '0') + ':' +
    String(stamp % 60).padStart(2, '0');
}

const glyphs = {
  close: 'M5 5l14 14M5 19L19 5',
  play: 'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',
  pause: 'M5 4Q5 3 6 3H9Q10 3 10 4V20Q10 21 9 21H6Q5 21 5 20ZM14 4Q14 3 15 3H18Q19 3 19 4V20Q19 21 18 21H15Q14 21 14 20Z',
  mute: 'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m-6 0 6-6',
  sound: 'M2 9h4l5-4v14l-5-4H2ZM15 9q3 3 0 6M18 5q7 7 0 14',
  expand: 'M9 4H4v5M4 4l6 6M20 15v5h-5M20 20l-6-6',
  collapse: 'M4 10h6V4M4 4l6 6M20 14h-6v6M20 20l-6-6',
  pip: 'M9 19H4q-2 0-2-2V6q0-2 2-2h15q2 0 2 2v3M12 12h10v8H12Z',
  options: 'M5 12h.02M12 12h.02M19 12h.02',
  step: 'M12 1.5l-3 2.8L12 7M10 4.3a9 9 0 1 1-5.7 4',
  stats: 'M4 19v-5q0-1 1-1h1q1 0 1 1v5Zm6 0V9q0-1 1-1h1q1 0 1 1v10Zm6 0V5q0-1 1-1h1q1 0 1 1v14Z',
  subtitles: 'M6 5h12q3 0 3 3v7q0 3-3 3h-4l-3 3v-3H6q-3 0-3-3V8q0-3 3-3Zm1 5h4m3 0h3M7 14h10',
};
function icon(key) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns,'svg'), path = document.createElementNS(ns,'path');
  svg.setAttribute('viewBox','0 0 24 24');
  svg.setAttribute('aria-hidden','true');
  path.setAttribute('d',glyphs[key]);
  path.setAttribute('stroke-linecap','round');
  path.setAttribute('stroke-linejoin','round');
  path.setAttribute('stroke-width',key === 'options' ? '3.5' : '1.9');
  const solid = key === 'play' || key === 'pause';
  path.setAttribute('stroke',solid ? 'none' : 'currentColor');
  path.setAttribute('fill',solid ? 'currentColor' : 'none');
  svg.append(path);
  return svg;
}
function node(tag,cls,text) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text) el.textContent = text;
  return el;
}
function paint(button,label,key) {
  if (button.title === label) return;
  button.title = label;
  button.setAttribute('aria-label',label);
  button.replaceChildren(icon(key));
}
function button(id,label,key) {
  const el = node('button','cs-button');
  el.type = 'button';
  el.id = 'surface-' + id;
  paint(el,label,key);
  return el;
}
function slider(id,label) {
  const input = node('input','cs-slider');
  input.id = 'surface-' + id;
  input.type = 'range';
  input.min = 0;
  input.setAttribute('aria-label',label);
  return input;
}

export function mountPlayerSurface(stage,video,{seek} = {}) {
  if (!stage || !video || !seek || stage.classList.contains('cs-mounted') ||
      !getComputedStyle(stage).getPropertyValue('--cedar-player-surface').trim()) return false;
  // Never reparent an active video if this optional chunk arrived late.
  if (stage.open) {
    stage.addEventListener('close',()=>mountPlayerSurface(stage,video,{seek}),{once:true});
    return false;
  }
  const q = selector => stage.querySelector(selector);
  const title = q('#watch-title'), close = q('[data-close]'), player = q('.player');
  const controls = q('.playback-tools'), actions = q('.playback-actions');
  const transport = q('.skip-pair'), status = q('#player-status');
  const disconnect = q('#paired-player-actions'), chapters = q('#chapters-disclosure');
  const backward = q('[data-skip^="-"]'), forward = q('[data-skip]:not([data-skip^="-"])');
  if (![title,close,player,controls,actions,transport,status,disconnect,chapters,backward,forward].every(Boolean)) return false;
  const shell = node('div','cs-shell');
  const top = node('div','cs-top');
  const mute = button('mute','Mute','sound'), volume = slider('volume','Player volume');
  volume.max = 1;
  volume.step = .01;
  const sound = node('div','cs-sound');
  sound.append(mute,volume);
  const pip = button('pip','Picture in Picture','pip');
  const full = button('full','Enter Full Screen','expand');
  const canFullscreen = !!(document.fullscreenEnabled && shell.requestFullscreen);
  const canPiP = () => document.pictureInPictureEnabled &&
    video.requestPictureInPicture && !video.disablePictureInPicture;
  const play = button('toggle','Play','play');
  const more = button('options','Playback options','options');
  more.setAttribute('aria-controls','surface-menu');
  more.setAttribute('aria-expanded','false');
  const menu = node('section','cs-panel');
  menu.id = 'surface-menu';
  menu.hidden = true;
  menu.setAttribute('aria-labelledby',more.id);
  const fit = node('button','cs-menu-row');
  fit.type = 'button';
  fit.id = 'surface-fit';
  const bottom = node('div','cs-bottom');
  const identity = node('div','cs-identity');
  const line = node('div','cs-line');
  const timeline = node('div','cs-timeline');
  const position = node('span','cs-elapsed'), remaining = node('span','cs-remaining');
  const finish = node('span','cs-finish');
  const scrub = slider('seek','Playback position');
  scrub.step = 1;
  const note = node('p','cs-note');
  note.setAttribute('role','status');
  const interactive = 'button,input,select,summary,a,.cs-panel';
  let hideTimer, toastTimer, lastTouch, held = false, scrubbing = false;
  const ready = () => stage.open && video.readyState >= 1 && !video.error;
  const canSeek = () => ready() && Number.isFinite(video.duration) && video.duration > 0;
  const openPanel = () => q('.cs-panel:not([hidden])');
  function hide() {
    clearTimeout(hideTimer);
    if (stage.open && !video.paused && !video.ended && !held && !scrubbing &&
        !openPanel() && !shell.matches(':has(:focus-visible:is(button,input,select,summary))'))
      shell.classList.add('cs-idle');
  }
  function reveal() {
    clearTimeout(hideTimer);
    shell.classList.remove('cs-idle');
    if (stage.open && !video.paused && !video.ended && !openPanel()) hideTimer = setTimeout(hide, 3500);
  }
  function message(text) {
    clearTimeout(toastTimer);
    note.textContent = text;
    toastTimer = setTimeout(()=>{ note.textContent = ''; },3000);
  }
  function closePanels(except) {
    for (const toggle of actions.querySelectorAll('button[aria-expanded="true"]'))
      if (toggle !== except) toggle.click();
  }
  function paneHeader(panel,toggle,label) {
    const header = node('div','cs-panel-header');
    const done = node('button',null,'Done');
    done.type = 'button';
    done.addEventListener('click',() => { toggle.click(); toggle.focus({preventScroll:true}); });
    header.append(node('strong',null,label),done);
    panel.classList.add('cs-panel');
    panel.prepend(header);
  }
  function decoratePanels() {
    for (const [id,key] of [['toggle-track-controls','subtitles'],['toggle-playback-stats','stats']]) {
      const toggle = q('#' + id);
      if (!toggle || toggle.querySelector('svg')) continue;
      const label = toggle.textContent;
      const panel = q('#'+toggle.getAttribute('aria-controls'));
      if (!panel || !label) continue;
      paint(toggle,label,key);
      // private-controls refreshes its own button text on every new track.
      if (!toggle.querySelector('svg')) toggle.replaceChildren(icon(key));
      if (!panel.classList.contains('cs-panel')) paneHeader(panel,toggle,label);
      else panel.querySelector('strong').textContent = label;
    }
  }
  // Reuse original controls and the same media element.
  paint(close,'Close player','close');
  close.classList.add('cs-button');
  top.append(close,pip,sound,full);
  transport.insertBefore(play,forward);
  transport.setAttribute('role','group');
  transport.setAttribute('aria-label','Transport');
  function decorateSkip(button) {
    const seconds = button.getAttribute('aria-label')?.match(/\d+/)?.[0];
    const amount = node('span',null,seconds);
    amount.setAttribute('aria-hidden','true');
    button.title = button.getAttribute('aria-label');
    button.replaceChildren(icon('step'),amount);
  }
  for (const button of [backward,forward]) {
    decorateSkip(button);
    new MutationObserver(()=>decorateSkip(button)).observe(button,{attributes:true,attributeFilter:['aria-label']});
  }
  paneHeader(menu,more,'Playback options');
  menu.append(fit,chapters,disconnect);
  actions.append(more);
  line.append(scrub);
  timeline.append(line,position,finish,remaining);
  identity.append(title,actions);
  bottom.append(identity,timeline);
  // Preserve the parent page's source and seek listeners.
  controls.append(bottom,menu);
  stage.querySelector('.dialog-top')?.remove();
  stage.insertBefore(shell,player);
  shell.append(player,top,transport,controls,note);
  // Stats and subtitle modules insert after .playback-actions. Pull the new
  // panels to the shell's overlay plane so they never resize the timeline.
  const syncPanels = () => {
    for (const panel of shell.querySelectorAll('#track-controls,#playback-stats'))
      if (panel.parentNode !== controls) controls.append(panel);
    decoratePanels();
    if (openPanel()) reveal();
  };
  new MutationObserver(syncPanels).observe(identity,{subtree:true,childList:true});
  syncPanels();
  more.addEventListener('click',()=>{
    menu.hidden = !menu.hidden;
    more.setAttribute('aria-expanded', String(!menu.hidden));
    if (!menu.hidden) menu.scrollTop = 0;
  });
  actions.addEventListener('click',event=>{
    const toggle = event.target.closest('button[aria-controls]');
    if (!toggle) return;
    // Close only the other pane, preserving its module's metric/track cleanup.
    if (toggle.getAttribute('aria-expanded') === 'true') closePanels(toggle);
    reveal();
  });
  stage.addEventListener('cancel',event=>{
    if (menu.hidden) return;
    event.preventDefault();
    more.click();
    more.focus({preventScroll:true});
  });
  function resetFit() {
    shell.classList.toggle('cs-fill',document.documentElement.dataset.videoFit === 'cover');
    fit.textContent = shell.classList.contains('cs-fill') ? 'Fit to Screen' : 'Fill Screen';
  }
  function toggleFit() {
    const filled = shell.classList.toggle('cs-fill');
    fit.textContent = filled ? 'Fit to Screen' : 'Fill Screen';
    message(filled ? 'Fill' : 'Fit');
    closePanels();
  }
  fit.addEventListener('click',()=>{ toggleFit(); more.focus({preventScroll:true}); });
  function updateTime() {
    if (scrubbing) return;
    const valid = canSeek();
    scrub.disabled = !valid;
    scrub.max = valid ? Math.ceil(video.duration) : 1;
    displayPosition(valid ? video.currentTime : 0,valid);
  }
  function displayPosition(value,valid) {
    scrub.value = value;
    const total = valid ? video.duration : 0;
    const time = valid ? Math.min(value,total) : 0;
    const clock = playerClock(time);
    position.textContent = valid ? clock : '';
    const prefs = document.documentElement.dataset;
    remaining.textContent = !valid ? '' : prefs.remainingTime === 'false' ? playerClock(total) :
      '−' + playerClock(Math.ceil(total-time));
    finish.textContent = valid && prefs.finishTime === 'true' && total > time ?
      'Finish at ' + new Date(Date.now() + 1000 * (total-time) / Math.max(video.playbackRate, .1))
        .toLocaleTimeString([], {hour:'numeric', minute:'2-digit'}) : '';
    scrub.setAttribute('aria-valuetext',valid ? clock + ' of ' + playerClock(total) : 'Not seekable');
    scrub.style.setProperty('--cs-pct',(valid ? 100*time/total : 0)+'%');
  }
  scrub.addEventListener('input',()=>{
    if (!canSeek()) return;
    scrubbing = true;
    displayPosition(Number(scrub.value),true);
    reveal();
  });
  scrub.addEventListener('change',()=>{
    if (scrubbing && canSeek()) seek(Number(scrub.value));
    scrubbing = false;
    updateTime();
    reveal();
  });
  for (const event of ['pointercancel','blur']) scrub.addEventListener(event,()=>{
    scrubbing = false;
    updateTime();
  });
  function updateAudio() {
    const muted = video.muted || !video.volume;
    paint(mute,muted ? 'Unmute' : 'Mute',muted ? 'mute' : 'sound');
    volume.value = muted ? 0 : video.volume;
    volume.style.setProperty('--cs-pct',(100*Number(volume.value))+'%');
  }
  mute.addEventListener('click',()=>{
    if (!video.volume) video.volume = 1;
    video.muted = !video.muted && Number(volume.value) > 0;
    updateAudio();
  });
  volume.addEventListener('input',()=>{
    video.volume = Number(volume.value);
    video.muted = video.volume === 0;
    updateAudio();
  });
  function fullscreenState() {
    full.hidden = !canFullscreen && !(ready() && video.webkitEnterFullscreen && video.webkitSupportsFullscreen !== false);
    const active = document.fullscreenElement === shell;
    paint(full,active ? 'Exit Full Screen' : 'Enter Full Screen',active ? 'collapse' : 'expand');
    reveal();
  }
  async function fullscreen() {
    if (!stage.open || full.hidden) return;
    try {
      if (document.fullscreenElement === shell) await document.exitFullscreen();
      else if (canFullscreen) await shell.requestFullscreen();
      else video.webkitEnterFullscreen();
    } catch { message('Full screen isn’t available here.'); }
  }
  full.addEventListener('click',fullscreen);
  document.addEventListener('fullscreenchange',fullscreenState);
  video.addEventListener('webkitendfullscreen',fullscreenState);
  function pictureState() {
    pip.hidden = !ready() || !video.videoWidth || !canPiP();
    paint(pip,document.pictureInPictureElement === video ? 'Exit Picture in Picture' : 'Picture in Picture','pip');
  }
  pip.addEventListener('click',async()=>{
    try {
      if (document.pictureInPictureElement === video) await document.exitPictureInPicture();
      else if (ready() && canPiP()) await video.requestPictureInPicture();
    } catch { message('Picture in Picture isn’t available here.'); }
  });
  video.addEventListener('enterpictureinpicture',pictureState);
  video.addEventListener('leavepictureinpicture',pictureState);
  function togglePlayback() {
    if (!stage.open || !video.getAttribute('src') || video.error) return;
    if (video.paused || video.ended) video.play().catch(error=>{
      if (stage.open && error.name !== 'AbortError') message('Press Play to try again.');
    });
    else video.pause();
  }
  play.addEventListener('click',togglePlayback);
  function syncState() {
    const active = !video.paused && !video.ended;
    paint(play,active ? 'Pause' : video.ended ? 'Replay' : 'Play',active ? 'pause' : 'play');
    play.disabled = !!video.error || !video.getAttribute('src');
    updateTime();
    pictureState();
    fullscreenState();
    updateAudio();
    reveal();
  }
  function onStatus() {
    const info = status.textContent.trim();
    status.classList.toggle('cs-quiet',['','Playing','Paused','Playback finished.'].includes(info));
    if (info && !status.classList.contains('cs-quiet')) reveal();
    play.disabled = !!video.error || !video.getAttribute('src');
  }
  new MutationObserver(onStatus).observe(status,{childList:true,subtree:true,characterData:true});
  // Loading/permission errors in the transport stay visible even without media metadata.
  for (const type of ['playing','pause','ended','loadedmetadata','durationchange','loadeddata','resize','error','loadstart','emptied']) {
    video.addEventListener(type,()=>{
      if (type === 'loadstart' || type === 'emptied') { scrubbing = false; lastTouch = null; }
      syncState();
    });
  }
  video.addEventListener('timeupdate',updateTime);
  video.addEventListener('ratechange',updateTime);
  video.addEventListener('volumechange',updateAudio);
  shell.addEventListener('pointermove',e=>{ if (e.pointerType !== 'touch') reveal(); });
  stage.addEventListener('pointermove',e=>{ if (e.target === stage && e.pointerType === 'mouse') reveal(); });
  shell.addEventListener('pointerdown',e=>{ held = true; if (e.pointerType !== 'touch') reveal(); });
  for (const event of ['pointerup','pointercancel']) window.addEventListener(event,()=>{
    if (held) { held = false; if (!shell.classList.contains('cs-idle')) reveal(); }
  });
  // The dialog itself may take focus on the first touch while the chrome
  // is hidden. Let the actual tap reveal it; keyboard controls still do.
  stage.addEventListener('focusin',e=>{ if (e.target !== stage) reveal(); });
  stage.addEventListener('keydown',event=>{
    reveal();
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.target.closest('input,select,textarea,[contenteditable]')) return;
    if (event.key.toLowerCase() === 'f' && !full.hidden) { event.preventDefault(); fullscreen(); }
  });
  shell.addEventListener('click',event=>{
    if (event.target.closest(interactive)) { lastTouch=null; reveal(); return; }
    if (openPanel()) { closePanels(); reveal(); return; }
    if (event.pointerType !== 'touch' && !matchMedia('(pointer:coarse)').matches) {
      togglePlayback(); reveal(); return;
    }
    const edge = event.clientX / Math.max(1,shell.clientWidth);
    const side = edge < .33 ? backward : edge > .67 ? forward : null;
    const now = performance.now();
    if (side && side === lastTouch?.side && now - lastTouch.at < 350 && canSeek()) {
      side.click();
      message(side.title);
      reveal();
      lastTouch = null;
      return;
    }
    lastTouch = {side,at:now};
    if (shell.classList.contains('cs-idle')) reveal();
    else hide();
  });
  player.addEventListener('dblclick',event=>{
    if (!matchMedia('(pointer:coarse)').matches && !full.hidden) {
      event.preventDefault(); fullscreen();
    }
  });
  const reset = () => {
    clearTimeout(hideTimer);
    clearTimeout(toastTimer);
    note.textContent = '';
    held = scrubbing = false;
    lastTouch = null;
    closePanels();
    resetFit();
    if (!stage.open && document.fullscreenElement === shell) document.exitFullscreen().catch(()=>{});
    if (!stage.open && document.pictureInPictureElement === video) document.exitPictureInPicture().catch(()=>{});
    syncState();
  };
  new MutationObserver(reset).observe(stage,{attributes:true,attributeFilter:['open']});
  stage.classList.add('cs-mounted');
  video.controls = false;
  reset();
  onStatus();
  return true;
}

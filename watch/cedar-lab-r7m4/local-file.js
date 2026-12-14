import { chooseStart } from './player.js?v=10';
import { cardProgress } from './title-details.js?v=9';
// Keep the user's file in the browser, separate from the remote demo player.
export const LOCAL_VIDEO_ACCEPT = '.mp4,.m4v,.mov,.webm,video/mp4,video/x-m4v,video/quicktime,video/webm';
const invalidFile = 'Choose an MP4, MOV or WebM video from this device.';
const unsupported = 'This browser can’t decode the video. Try an MP4 with H.264 video and AAC audio.';
const unreadable = 'Couldn’t read this video. Make sure it’s available on this device and select it again.';

async function containerType(file) {
  if (!(file instanceof File) || file.size < 8) return null;
  const ext = /\.(mp4|m4v|mov|webm)$/i.exec(file.name)?.[1].toLowerCase();
  if (!ext) return null;

  // The picker filter is advisory. Reject renamed playlists and documents
  // before handing anything to a browser with native HLS support.
  const header = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  if (ext === 'webm') {
    return new DataView(header.buffer).getUint32(0) === 0x1a45dfa3 ? 'video/webm' : null;
  }
  const box = String.fromCharCode(...header.subarray(4));
  if (!['ftyp', 'moov', 'mdat', 'wide', 'free', 'skip', 'pnot'].includes(box)) return null;
  return ext === 'mov' ? 'video/quicktime' : 'video/mp4';
}

export function createLocalFilePlayer(video, status, {history, resumeBehavior} = {}) {
  let current = null;
  let destroyed = false;

  function checkpoint(session) {
    if (!history || current !== session || !session.started || !session.url ||
        video.src !== session.url || video.error || video.seeking || video.readyState < 1) return;
    history.checkpoint(session.file,video);
  }

  function stop() {
    const session = current;
    if (!session) return;
    checkpoint(session);
    current = null;
    session.events.abort();
    status.textContent = '';
    if (!session.url) return;
    if (video.src === session.url) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    URL.revokeObjectURL(session.url);
  }

  async function play(file, {restart = false, chosen = false} = {}) {
    if (destroyed) return false;
    stop();
    const session = current = { file, events: new AbortController(), url: null, started:false };
    const show = message => {
      if (current === session && status.textContent !== message) status.textContent = message;
    };
    const fail = message => {
      if (current === session) {
        stop();
        history?.forget(file);
        status.textContent = message;
      }
      return false;
    };
    show('Opening local video…');
    try {
      const type = await containerType(file);
      if (current !== session) return false;
      if (!type) return fail(invalidFile);

      // A correctly typed, zero-copy Blob avoids relying on OS MIME guesses.
      session.url = URL.createObjectURL(file.slice(0, file.size, type));
      const listen = (name, fn) => video.addEventListener(name, fn, { signal: session.events.signal });
      let from = restart ? 0 : history?.position(file);
      if (from > 0 && !chosen) {
        from = await chooseStart(from, resumeBehavior?.(), session.events.signal);
        if (current !== session) return false;
        if (from === null) { video.closest('dialog')?.close(); return false; }
      }
      if (from > 0) listen('loadedmetadata', () => {
        if (current === session && video.src === session.url && Number.isFinite(video.duration) &&
            from < video.duration - 1) video.currentTime = from;
      });
      listen('loadeddata', () => {
        if (video.readyState >= 2 && !video.videoWidth && !video.videoHeight) fail(unsupported);
      });
      listen('playing', () => {
        if (current === session && !video.paused && video.src === session.url) {
          session.started = true;
          show('Playing');
        }
      });
      listen('waiting', () => { if (!video.paused) show('Loading video…'); });
      listen('pause', () => { if (video.paused && !video.ended) show('Paused'); });
      listen('ended', () => {
        if (video.ended) { checkpoint(session); show('Playback finished.'); }
      });
      listen('error', () => {
        if (video.error) fail(video.error.code === 2 ? unreadable : unsupported);
      });
      video.src = session.url;
      await video.play();
      return current === session;
    } catch (error) {
      if (current !== session) return false;
      if (session.url && ['NotAllowedError', 'AbortError'].includes(error?.name)) {
        show('Press Play to start.');
        return false;
      }
      return fail(error?.name === 'NotSupportedError' ? unsupported : unreadable);
    }
  }

  function destroy() {
    destroyed = true;
    stop();
  }

  return { play, stop, destroy, get active() { return current !== null; } };
}

// Hold a maximum of six unfinished File objects for this page alone. The key
// is the exact selection, never a filename, size, timestamp or content hash.
export function createLocalHistory() {
  const entries = new Map();
  let next = 0;
  return {
    list: () => [...entries.values()].reverse(),
    position: file => entries.get(file)?.at || 0,
    forget: file => entries.delete(file),
    clear: () => entries.clear(),
    checkpoint(file,{currentTime,duration,videoWidth,videoHeight,ended}) {
      if (!(file instanceof File)) return;
      if (ended) { entries.delete(file); return; }
      if (!Number.isFinite(currentTime) || currentTime < 0 || !Number.isFinite(duration) ||
          duration <= 0 || !Number.isSafeInteger(videoWidth) || !Number.isSafeInteger(videoHeight) ||
          videoWidth < 1 || videoHeight < 1) return;
      const id = entries.get(file)?.id;
      entries.delete(file);
      if (currentTime < 1 || currentTime >= duration - 1) return;
      entries.set(file,Object.freeze({id:id ?? String(++next),file,at:currentTime,duration,
        dimensions:videoWidth+'×'+videoHeight}));
      if (entries.size > 6) entries.delete(entries.keys().next().value);
    },
  };
}

function localTitle(file) {
  const base = file.name.split(/[\\/]/).pop().replace(/\.(mp4|mov|m4v|webm)$/i,'')
    .replace(/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g,'').trim();
  return Array.from(base).slice(0,90).join('') || 'Local video';
}
function stamp(seconds) {
  const whole = Math.floor(seconds), hours = Math.floor(whole / 3600);
  const minutes = String(Math.floor(whole / 60) % 60);
  return (hours ? hours + ':' + minutes.padStart(2,'0') : minutes) + ':' + String(whole % 60).padStart(2,'0');
}

export function mountLocalHistory({history,play,showProgress,refresh}) {
  const node = (tag,text,style) => {
    const n = document.createElement(tag);
    if (text) n.textContent = text;
    if (style) n.className = style;
    return n;
  };
  const $ = selector => document.querySelector(selector);
  const choose = $('#open-local-video');
  const home = $('#continue-shelf .rail');
  const root = node('section');
  root.hidden = true;
  root.id = 'local-history';
  const title = node('h3','Continue Watching');
  title.id = 'local-history-heading';
  root.setAttribute('aria-labelledby',title.id);
  const list = node('ul');
  const note = node('p','Up to six videos stay in this tab. Choose them again after reloading or disconnecting.');
  const clear = node('button','Clear Local List');
  clear.type = 'button';
  clear.id = 'clear-local-history';
  root.append(title,note,list,clear);
  $('.local-library-card').after(root);
  $('#local-video-note').textContent = 'MP4, WebM or MOV. Files stay on this device.';
  let previous;
  function button(action,item,label,style) {
    const b = node('button',label,style);
    b.type = 'button';
    b.dataset.localAction = action;
    b.dataset.localId = item.id;
    return b;
  }
  function caption(item) {
    return 'Video ' + item.id + ' · ' + item.dimensions +
      (showProgress() ? ' · ' + stamp(item.at) + ' / ' + stamp(item.duration) : '');
  }
  function indicator(item) {
    const progress = node('progress',null,'td-track');
    progress.max = item.duration;
    progress.value = item.at;
    progress.setAttribute('aria-hidden','true');
    return progress;
  }
  function drawLibrary() {
    const items = history.list();
    root.hidden = !items.length;
    list.replaceChildren(...items.map(item => {
      const row = node('li');
      const name = localTitle(item.file);
      const resume = button('resume',item,null,'local-play');
      resume.append(node('span',name,'local-name'),node('span',caption(item),'local-meta'));
      const action = node('span','▶ Resume','local-action');
      resume.append(action);
      const label = ' video ' + item.id + ': ' + name;
      resume.setAttribute('aria-label','Resume' + label + (showProgress() ? ' at ' + stamp(item.at) : ''));
      const restart = button('restart',item,'Start Over');
      restart.setAttribute('aria-label','Start over,' + label);
      const remove = button('remove',item,'Remove');
      remove.setAttribute('aria-label','Remove from this list,' + label);
      row.append(resume,restart,remove);
      return row;
    }));
  }
  function drawHome() {
    for (const tile of home.querySelectorAll('[data-local-action]')) tile.remove();
    const items = history.list();
    if (!items.length) return;
    $('#continue-shelf').hidden = false;
    $('#clear-progress').hidden = true;
    for (const item of items) {
      const tile = button('resume',item,null,'tile');
      const graphic = node('span',null,'thumb');
      const label = node('span','Local video ' + item.id,'shared-no-poster');
      label.setAttribute('aria-hidden','true');
      graphic.append(label);
      if (showProgress()) {
        const bar=indicator(item);
        graphic.append(bar);
        cardProgress(graphic,bar);
      }
      const title = localTitle(item.file);
      tile.append(graphic,node('span',title,'tile-title'),node('span',caption(item),'tile-meta'));
      tile.setAttribute('aria-label','Resume local video ' + item.id + ': ' + title +
        (showProgress() ? ' at ' + stamp(item.at) : ''));
      home.append(tile);
    }
  }
  function handle(event) {
    const b = event.target.closest('button[data-local-action]');
    if (!b || document.querySelector('dialog[open]')) return;
    const items = history.list();
    const index = items.findIndex(item => item.id === b.dataset.localId);
    const item = items[index];
    if (!item) return;
    const action = b.dataset.localAction;
    if (action === 'remove') {
      history.forget(item.file);
      drawLibrary();
      refresh();
      const buttons = list.querySelectorAll('[data-local-action="remove"]');
      (buttons[index] || buttons[index-1] || choose).focus({preventScroll:true});
    } else if (['resume','restart'].includes(action)) {
      previous = {id:item.id,fromHome:home.contains(b)};
      play(item.file,action === 'restart',action === 'resume' && !home.contains(b));
    }
  }
  home.addEventListener('click',handle);
  list.addEventListener('click',handle);
  function reset() {
    previous = null;
    history.clear();
    drawLibrary();
    drawHome();
  }
  clear.addEventListener('click',()=>{
    reset();
    refresh();
    choose.focus({preventScroll:true});
  });
  return {
    drawLibrary,drawHome,reset,
    closed() {
      drawLibrary();
      refresh();
      if (previous && !document.querySelector('dialog[open]')) {
        const parent = previous.fromHome ? home : list;
        const target = [...parent.querySelectorAll('[data-local-action="resume"]')]
          .find(item => item.dataset.localId === previous.id);
        (target || parent.querySelector('button') ||
          (previous.fromHome ? $('.nav-item[data-view=home]') : choose))?.focus({preventScroll:true});
      }
      previous = null;
    },
  };
}

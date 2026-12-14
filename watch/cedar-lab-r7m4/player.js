// Same public Big Buck Bunny stream used in the Cedar review playlist.
// On the isolated private host, only a currently authorized same-origin path may play.
export const DEMO_URL = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';


let hlsLibrary;
function loadHls() {
  if (!hlsLibrary) {
    hlsLibrary = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL('./vendor/hls.light.min.js', import.meta.url).href;
      script.integrity = 'sha384-/BeMujhYypqhHfF/9NoUd/mu4azOqthJxhAorPzxz/v+J/NBslwnsuXAKDjKNGMv';
      script.crossOrigin = 'anonymous';
      script.onload = () => window.Hls?.version === '1.7.5' ? resolve(window.Hls) : reject();
      script.onerror = () => { script.remove(); reject(); };
      document.head.append(script);
    }).catch(() => {
      hlsLibrary = null;
      throw new Error('Player unavailable');
    });
  }
  return hlsLibrary;
}

// Applies the Resume Playback preference to a saved position. Resolves the start
// time, or null when the viewer cancels or the session ends first.
export function chooseStart(at, behavior, signal) {
  if (!(at > 0) || (behavior !== 'ask' && behavior !== 'startOver')) return Promise.resolve(at);
  if (behavior === 'startOver') return Promise.resolve(0);
  const node = (tag, text) => Object.assign(document.createElement(tag), {textContent: text ?? ''});
  const box = node('dialog'), heading = node('h2', 'Resume Playback?');
  const s = Math.floor(at), pad = value => String(value).padStart(2, '0');
  const clock = s < 3600 ? `${Math.floor(s / 60)}:${pad(s % 60)}` :
    `${Math.floor(s / 3600)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
  box.className = 'cs-resume';
  heading.id = 'cs-resume-title';
  box.setAttribute('aria-labelledby', heading.id);
  box.append(heading, node('p', `You left off at ${clock}.`));
  return new Promise(resolve => {
    const done = value => {
      signal.removeEventListener('abort', aborted);
      box.close();
      box.remove();
      resolve(value);
    };
    const aborted = () => done(null);
    for (const [label, value] of [['Resume', at], ['Start from Beginning', 0], ['Cancel', null]]) {
      const button = node('button', label);
      button.type = 'button';
      // Resolving inside the click keeps the user gesture that autoplay needs.
      button.addEventListener('click', () => done(value));
      box.append(button);
    }
    box.addEventListener('cancel', event => { event.preventDefault(); done(null); });
    signal.addEventListener('abort', aborted);
    document.body.append(box);
    box.showModal();
  });
}

export function createPlayer(video, status, {canPlayShared, onAccessEnded, resumeBehavior}={}) {
  video.controls = true;
  video.playsInline = true;
  video.preload = 'none';
  video.crossOrigin = 'anonymous';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  let current = null;
  let destroyed = false;
  const prompt=document.createElement('button');
  prompt.type='button';prompt.className='cs-play-gate';prompt.hidden=true;
  prompt.textContent='Tap to Play';
  video.parentElement.append(prompt);

  function stop() {
    const session = current;
    current = null;
    prompt.hidden=true;
    if (session) {
      session.events.abort();
      if(session.isTie){
        video.disableRemotePlayback=session.previousRemotePlayback;
        video.crossOrigin='anonymous';
        video.preload='none';
      }
      video.pause();
      session.hls?.destroy();
      video.removeAttribute('src');
      video.load();
    }
    status.textContent = '';
  }

  async function play(url = DEMO_URL, { startAt = 0, saved = false, direct = false } = {}) {
    if (destroyed) return false;
    stop();
    const shared = url!==DEMO_URL&&typeof canPlayShared === 'function';
    const route = /^\/v1\/web\/(?:ties\/)?media\/[\w-]{1,80}\/(?:movie\.mp4|index\.m3u8)$/;
    if (shared ? (!(direct ? /^https:\/\//.test(url) : route.test(url)) || !canPlayShared(url)) : url !== DEMO_URL) {
      status.textContent = shared ? 'This browser does not have access to that title.' :
        'Only the Cedar demo stream is available in this preview.';
      return false;
    }
    const session = current = { events: new AbortController() };
    session.isTie=direct||url.startsWith('/v1/web/ties/');
    if(session.isTie){
      session.previousRemotePlayback=video.disableRemotePlayback;
      video.preload='metadata';
      video.setAttribute('playsinline','');
    }
    let start = Number.isFinite(startAt) ? Math.max(0, startAt) : 0;
    const show = text => {
      if (current === session && status.textContent !== text) status.textContent = text;
    };
    const listen = (name, handler) => video.addEventListener(name, handler, {
      signal: session.events.signal
    });
    const fail = text => {
      if (current !== session) return;
      stop();
      status.textContent = text;
    };
    function requireTap(){
      if(current!==session||!session.isTie)return;
      prompt.hidden=false;show('Tap Play to start on this device.');
      prompt.onclick=()=>{video.play().then(()=>{prompt.hidden=true;}).catch(error=>{
        if(error?.name==='NotAllowedError')requireTap();
        else show('This stream couldn’t start. Close the player and choose another source.');
      });};
    }
    const playbackError = 'This video couldn’t play. Check your connection and try again.';
    const unsupported = 'HLS playback is unavailable. Try Safari, Chrome or Edge.';
    show('Loading video…');
    listen('playing', () => { if (!video.paused) {prompt.hidden=true;show('Playing');} });
    listen('waiting', () => { if (!video.paused) show('Buffering…'); });
    listen('pause', () => { if (video.paused && !video.ended) show('Paused'); });
    listen('ended', () => show('Playback finished.'));
    listen('error', () => { if (video.error) fail(playbackError); });

    try {
      if (saved) {
        const chosen = await chooseStart(start, resumeBehavior?.(), session.events.signal);
        if (current !== session) return false;
        if (chosen === null) { video.closest('dialog')?.close(); return false; }
        start = chosen;
      }
      // Safari uses AVFoundation. Prefer MSE on Chromium, which can claim
      // native HLS support even when the platform decoder cannot render it.
      const privateHls=url.startsWith('/v1/web/ties/')&&url.endsWith('/index.m3u8');
      const scriptedPrivateHls=privateHls&&!!(window.ManagedMediaSource||window.MediaSource);
      if(scriptedPrivateHls){
        session.privateHls=true;
        video.disableRemotePlayback=true;
      }
      const native = video.canPlayType('application/vnd.apple.mpegurl');
      if(direct && /\.m3u8$/i.test(url) && !native){fail(unsupported);return false;}
      if (direct || (shared && url.endsWith('/movie.mp4')) ||
          (native && !scriptedPrivateHls && (!window.MediaSource || navigator.vendor === 'Apple Computer, Inc.'))) {
        if (start > 0) {
          listen('loadedmetadata', () => {
            if (Number.isFinite(video.duration) && start < video.duration) video.currentTime = start;
          });
        }
        if(session.isTie)video.crossOrigin=direct?'anonymous':'use-credentials';
        video.src = url;
      } else {
        const Hls = await loadHls();
        if (current !== session || (shared && !canPlayShared(url))) return false;
        if (!Hls.isSupported()) {
          if (!native) { fail(unsupported); return false; }
          if(session.isTie)video.crossOrigin='use-credentials';
          video.src = url;
        } else {
          const hls = session.hls = new Hls({
            startPosition: start,
            capLevelToPlayerSize: true,
            backBufferLength: 30,
            debug: false,
            ...(shared ? {
              enableWorker: false,
              xhrSetup: (xhr, target) => {
                const path = new URL(target, location.origin);
                const base = url.slice(0,url.lastIndexOf('/')+1);
                if (!canPlayShared(url) || path.origin !== location.origin || path.search || path.hash ||
                    path.username || path.password || !path.pathname.startsWith(base) ||
                    !/^(?:index\.m3u8|part[0-9]+\.ts)$/.test(path.pathname.slice(base.length)))
                  throw new Error('Invalid media route');
                if(session.isTie)xhr.withCredentials=true;
              }
            } : {})
          });
          hls.on(Hls.Events.ERROR, (_, data) => {
            if (data.fatal) {
              if(scriptedPrivateHls&&native&&!session.nativeRetry&&
                 data.response?.code!==401&&data.response?.code!==403&&canPlayShared(url)){
                session.nativeRetry=true;session.hls=null;hls.destroy();
                video.disableRemotePlayback=session.previousRemotePlayback;
                video.crossOrigin='use-credentials';
                video.src=url;video.play().catch(error=>{if(error?.name==='NotAllowedError')requireTap();});
                return;
              }
              fail(playbackError);
              if (shared && data.response?.code === 401) onAccessEnded?.();
            }
          });
          hls.attachMedia(video);
          hls.loadSource(url);
        }
      }
      await video.play();
      return current === session;
    } catch (error) {
      if (error?.name === 'NotAllowedError') {show('Press Play to start.');requireTap();}
      else if (error?.name !== 'AbortError') fail(playbackError);
      return false;
    }
  }

  function destroy() {
    destroyed = true;
    stop();
  }

  return { play, stop, destroy };
}

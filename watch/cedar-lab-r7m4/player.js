// Same public Big Buck Bunny stream used in the Cedar review playlist.
// This preview never accepts private sources, credentials or query parameters.
export const DEMO_URL = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
export const FIXTURE_URL = new URL('../pairing-test-k4m8/cedar-test-film.mp4?v=1', import.meta.url).href;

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

export function createPlayer(video, status, {isFixtureApproved=()=>false}={}) {
  video.controls = true;
  video.playsInline = true;
  video.preload = 'none';
  video.crossOrigin = 'anonymous';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  let current = null;
  let destroyed = false;

  function stop() {
    const session = current;
    current = null;
    if (session) {
      session.events.abort();
      video.pause();
      session.hls?.destroy();
      video.removeAttribute('src');
      video.load();
    }
    status.textContent = '';
  }

  async function play(url = DEMO_URL, { startAt = 0 } = {}) {
    if (destroyed) return false;
    stop();
    const approvedFixture = url === FIXTURE_URL && isFixtureApproved();
    if (url !== DEMO_URL && !approvedFixture) {
      status.textContent = 'Only the Cedar demo stream is available in this preview.';
      return false;
    }
    const session = current = { events: new AbortController() };
    const start = Number.isFinite(startAt) ? Math.max(0, startAt) : 0;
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
    const playbackError = 'This video couldn’t play. Check your connection and try again.';
    const unsupported = 'HLS playback is unavailable. Try Safari, Chrome or Edge.';
    show('Loading video…');
    listen('playing', () => { if (!video.paused) show('Playing'); });
    listen('waiting', () => { if (!video.paused) show('Buffering…'); });
    listen('pause', () => { if (video.paused && !video.ended) show('Paused'); });
    listen('ended', () => show('Playback finished.'));
    listen('error', () => { if (video.error) fail(playbackError); });

    try {
      // Safari uses AVFoundation. Prefer MSE on Chromium, which can claim
      // native HLS support even when the platform decoder cannot render it.
      const native = video.canPlayType('application/vnd.apple.mpegurl');
      if (approvedFixture) {
        video.src = url;
      } else if (native && (!window.MediaSource || navigator.vendor === 'Apple Computer, Inc.')) {
        if (start > 0) {
          listen('loadedmetadata', () => {
            if (Number.isFinite(video.duration) && start < video.duration) video.currentTime = start;
          });
        }
        video.src = url;
      } else {
        const Hls = await loadHls();
        if (current !== session) return false;
        if (!Hls.isSupported()) {
          if (!native) { fail(unsupported); return false; }
          video.src = url;
        } else {
          const hls = session.hls = new Hls({
            startPosition: start,
            capLevelToPlayerSize: true,
            backBufferLength: 30,
            debug: false
          });
          hls.on(Hls.Events.ERROR, (_, data) => {
            if (data.fatal) fail(playbackError);
          });
          hls.attachMedia(video);
          hls.loadSource(url);
        }
      }
      await video.play();
      return current === session;
    } catch (error) {
      if (error?.name === 'NotAllowedError') show('Press Play to start.');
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

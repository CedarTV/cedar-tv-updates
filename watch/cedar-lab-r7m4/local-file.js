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

export function createLocalFilePlayer(video, status) {
  let current = null;
  let destroyed = false;

  function stop() {
    const session = current;
    if (!session) return;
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

  async function play(file) {
    if (destroyed) return false;
    stop();
    const session = current = { events: new AbortController(), url: null };
    const show = message => {
      if (current === session && status.textContent !== message) status.textContent = message;
    };
    const fail = message => {
      if (current === session) {
        stop();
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
      listen('loadeddata', () => {
        if (video.readyState >= 2 && !video.videoWidth && !video.videoHeight) fail(unsupported);
      });
      listen('playing', () => { if (!video.paused) show('Playing'); });
      listen('waiting', () => { if (!video.paused) show('Loading video…'); });
      listen('pause', () => { if (video.paused && !video.ended) show('Paused'); });
      listen('ended', () => { if (video.ended) show('Playback finished.'); });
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

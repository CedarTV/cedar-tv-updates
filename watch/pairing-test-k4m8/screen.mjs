import {createPairingFixture} from './pairing-fixture.mjs?v=1';

const fixture = createPairingFixture();
const get = id => document.getElementById(id);
const primary = get('primary'), secondary = get('secondary');
const video = get('video'), codeInput = get('code-input');
const media = './cedar-test-film.mp4?v=1';
const panels = {
  setup: ['Set up the test device', 'Not paired', 'Start by reviewing what the test device will be allowed to share.', 'Review Test Device', 'reviewSetup'],
  'setup-review': ['Review Device Enrollment', 'Not paired', 'Approve this simulated device for the test title. The browser will still need its own approval.', 'Approve Test Device', 'enroll', 'Back', 'back'],
  enrolled: ['Pair this browser', 'Test device ready', 'Request a one-time code, then use it to review the browser’s access.', 'Get Pairing Code', 'pair'],
  code: ['Pairing code', 'Waiting for review', 'Enter the displayed code below to review it as the test device.', 'Review Browser Access', 'review', 'Cancel', 'back'],
  review: ['Approve this browser?', 'Waiting for approval', 'Check the title and permission before confirming. This browser will get 15 minutes of test playback.', 'Approve Browser', 'approve', 'Cancel', 'back'],
  ready: ['Cedar test film', 'Approved', 'Play the generated test clip, or revoke access to see what the browser does.', 'Play', 'play', 'Revoke Access', 'revoke'],
  playing: ['Cedar test film', 'Approved', 'Use Revoke Access to stop and clear playback.', 'Stop Playback', 'stop', 'Revoke Access', 'revoke'],
  revoked: ['Access revoked', 'Not paired', 'Playback has stopped and the player is cleared. Pair again to repeat the test.', 'Pair Again', 'pair'],
  'code-expired': ['Code expired', 'Not paired', 'The test code expired before approval. Request a new one.', 'Get a New Code', 'pair'],
  ended: ['Test session expired', 'Not paired', 'Playback has stopped. Pair again for another session.', 'Pair Again', 'pair'],
};

let shown;
function showError(message = '') {
  get('error').textContent = message;
  get('error').hidden = !message;
}
function clearPlayer() {
  video.pause();
  if (video.hasAttribute('src')) {
    video.removeAttribute('src');
    video.load();
  }
}
function render(focus = false) {
  const {stage, code, until} = fixture.state();
  const expires = get('time');
  expires.hidden = until === null;
  if (until !== null) {
    const s = Math.max(0, Math.ceil((until - Date.now()) / 1_000));
    const label = stage === 'code' || stage === 'review' ? 'Code expires in ' : 'Access ends in ';
    expires.textContent = label + Math.floor(s/60) + ':' + String(s%60).padStart(2,'0');
  } else expires.textContent = '';
  if (stage === shown) return;
  shown = stage;
  showError();
  const [title,status,description,go,event,back,other] = panels[stage];
  get('panel-title').textContent = title;
  get('status').textContent = status;
  get('description').textContent = description;
  get('scope').hidden = !['setup-review','review','ready'].includes(stage);
  get('code-wrap').hidden = stage !== 'code' && stage !== 'review';
  get('pair-code').textContent = code ?? '';
  get('code-label').hidden = stage !== 'code';
  codeInput.value = '';
  video.hidden = stage !== 'playing';
  if (video.hidden) clearPlayer();
  primary.textContent = go;
  primary.dataset.event = event;
  secondary.hidden = !other;
  secondary.textContent = back ?? '';
  secondary.dataset.event = other ?? '';
  const step = ['setup','setup-review'].includes(stage) ? '1' : ['ready','playing','revoked','ended'].includes(stage) ? '3' : '2';
  for (const item of document.querySelectorAll('[data-step]')) {
    if (item.dataset.step === step) item.setAttribute('aria-current','step');
    else item.removeAttribute('aria-current');
  }
  if (focus) (stage === 'code' ? codeInput : get('panel-title')).focus({preventScroll:true});
}
function act(event) {
  if (!fixture.send(event,codeInput.value.trim())) {
    render();
    if (event === 'review' && fixture.state().stage === 'code') showError('Enter the six digits shown above.');
    return;
  }
  render(true);
  if (event === 'play') {
    video.src = media;
    video.play().catch(() => {
      if (fixture.state().stage === 'playing') showError('Press play in the video controls to start the clip.');
    });
  }
}
primary.addEventListener('click', () => act(primary.dataset.event));
secondary.addEventListener('click', () => act(secondary.dataset.event));
get('reset').addEventListener('click', () => act('reset'));
codeInput.addEventListener('keydown', e => {if (e.key === 'Enter') act('review');});
video.addEventListener('error', () => {
  if (fixture.state().stage === 'playing') showError('The test video didn’t load. Stop playback and try again.');
});
window.addEventListener('pagehide', () => {fixture.send('reset');render();});
window.addEventListener('pageshow', () => render());
document.addEventListener('visibilitychange', () => render());
setInterval(render,250);
render();

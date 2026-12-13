// No household access or native pairing. This plugs the fixture into Cedar's
// actual preview navigation, Library and player, rather than a separate site.
import {createPairingFixture} from '../pairing-test-k4m8/pairing-fixture.mjs?v=1';

const copy = {
  setup:['Browser Playback Review','Review what the simulated test device can share.', 'Review Test Device','reviewSetup'],
  'setup-review':['Review Device Enrollment','Approve the test device for this one generated title. Browser access is a separate decision.', 'Approve Test Device','enroll','Cancel','back'],
  enrolled:['Pair This Browser','Request a code, then review the browser from the simulated Cedar device.', 'Get Pairing Code','pair'],
  code:['Pairing Code','Enter the code shown above to review this browser.', 'Review Browser Access','review','Cancel','back'],
  review:['Approve This Browser?','Approve playback for this one title. The test session expires after 15 minutes.', 'Approve Browser','approve','Cancel','back'],
  ready:['Browser Approved','Cedar Test Film is now available under Shared With This Browser in Library.', 'Open Library','library','Revoke Test Access','revoke'],
  playing:['Browser Approved','The Cedar player is using the single approved test title.', 'Open Library','library','Revoke Test Access','revoke'],
  revoked:['Access Revoked','Playback stopped and the title was removed from your Library.', 'Pair Again','pair'],
  'code-expired':['Code Expired','Request a new code to continue.', 'Get a New Code','pair'],
  ended:['Access Expired','Playback stopped and the test title was removed.', 'Pair Again','pair'],
};

export function mountDemoPairing(container, {onChange=()=>{}, onLibrary=()=>{}}={}) {
  const fixture = createPairingFixture();
  const dialog = container.closest('dialog');
  const heading = dialog?.querySelector('#pair-title');
  const message = document.createElement('p');
  message.className = 'pair-copy';
  const notice = document.createElement('p');
  notice.className = 'pair-notice';
  notice.textContent = 'Test media only. This simulates the device and never connects to Cedar Home or asks for a password.';
  const scope = document.createElement('dl');
  scope.className = 'pair-scope';
  for (const [term, value] of [['Profile','Test viewer'], ['Title','Cedar Test Film'], ['Permission','Playback only']]) {
    const row = document.createElement('div');
    const dt = document.createElement('dt'); dt.textContent = term;
    const dd = document.createElement('dd'); dd.textContent = value;
    row.append(dt,dd); scope.append(row);
  }
  const code = document.createElement('code');
  code.className = 'pair-code';
  const label = document.createElement('label');
  label.className = 'pair-input';
  const input = document.createElement('input');
  input.inputMode = 'numeric'; input.maxLength = 6; input.autocomplete = 'off';
  label.append('Enter the six-digit code',input);
  const countdown = document.createElement('p');
  countdown.className = 'pair-notice';
  const error = document.createElement('p');
  error.setAttribute('role','alert');
  error.className = 'pair-error';
  const actions = document.createElement('div');
  actions.className = 'pair-actions';
  const primary = document.createElement('button'); primary.type = 'button'; primary.className = 'primary';
  const secondary = document.createElement('button'); secondary.type = 'button'; secondary.className = 'secondary';
  actions.append(primary,secondary);
  container.replaceChildren(notice,message,scope,code,label,countdown,error,actions);
  let latest;
  function render() {
    const state = fixture.state(), {stage,code: digits,until} = state;
    countdown.hidden = until === null;
    if (until !== null) {
      const s = Math.max(0, Math.ceil((until - Date.now())/1000));
      const value = (digits ? 'Code expires in ' : 'Access ends in ') + Math.floor(s/60) + ':' + String(s%60).padStart(2,'0');
      if (countdown.textContent !== value) countdown.textContent = value;
    } else countdown.textContent = '';
    if (latest === stage) return;
    latest = stage;
    const [title,detail,go,event,back,other] = copy[stage];
    if (heading) heading.textContent = title;
    message.textContent = detail;
    scope.hidden = !['setup-review','review','ready','playing'].includes(stage);
    code.hidden = digits === null;
    code.textContent = digits ?? '';
    label.hidden = stage !== 'code';
    input.value = '';
    error.textContent = '';
    error.hidden = true;
    primary.textContent = go;
    primary.dataset.action = event;
    secondary.hidden = !other;
    secondary.textContent = back ?? '';
    secondary.dataset.action = other ?? '';
    onChange(state);
  }
  function act(event) {
    if (event === 'library') {
      if (fixture.state().playable) onLibrary();
      return;
    }
    if (!fixture.send(event,input.value.trim()) && event === 'review') {
      render();
      if (fixture.state().stage === 'code') {
        error.hidden = false;
        error.textContent = 'Enter the six digits shown above.';
      }
      return;
    }
    render();
    if (!label.hidden) input.focus({preventScroll:true});
    else if (dialog?.open) primary.focus({preventScroll:true});
  }
  primary.addEventListener('click',()=>act(primary.dataset.action));
  secondary.addEventListener('click',()=>act(secondary.dataset.action));
  input.addEventListener('keydown',event=>{if(event.key==='Enter') act('review');});
  const clock = setInterval(render,250);
  render();
  return {
    state:fixture.state,
    play() {const allowed=fixture.send('play');render();return allowed;},
    stop() {fixture.send('stop');render();},
    revoke() {fixture.send('revoke');render();},
    reset() {fixture.send('reset');render();},
    refresh:render,
    destroy() {clearInterval(clock);fixture.send('reset');container.replaceChildren();},
  };
}

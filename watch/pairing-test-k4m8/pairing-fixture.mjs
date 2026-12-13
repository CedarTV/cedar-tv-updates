// In-page testing fixture only. There is no native or production authority,
// network session, storage, or real provider behind this state machine.
export function createPairingFixture({
  now = Date.now,
  makeCode = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 1_000_000).padStart(6,'0'),
} = {}) {
  let stage = 'setup', code = null, until = null;
  function expire() {
    if (until !== null && now() >= until) {
      stage = ['code','review'].includes(stage) ? 'code-expired' : 'ended';
      until = code = null;
    }
  }
  function send(event, value) {
    expire();
    if (event === 'reset') {
      stage = 'setup'; until = code = null;
      return true;
    }
    switch (stage + ':' + event) {
      case 'setup:reviewSetup': stage = 'setup-review'; break;
      case 'setup-review:back': stage = 'setup'; break;
      case 'setup-review:enroll': stage = 'enrolled'; break;
      case 'enrolled:pair':
      case 'code-expired:pair':
      case 'ended:pair':
      case 'revoked:pair':
        code = makeCode();
        if (typeof code !== 'string' || !/^[0-9]{6}$/.test(code)) throw new Error('Invalid test code');
        stage = 'code'; until = now() + 180_000; break;
      case 'code:review':
        if (value !== code) return false;
        stage = 'review'; break;
      case 'code:back':
      case 'review:back':
        stage = 'enrolled'; until = code = null; break;
      case 'review:approve':
        stage = 'ready'; code = null; until = now() + 900_000; break;
      case 'ready:play': stage = 'playing'; break;
      case 'playing:stop': stage = 'ready'; break;
      case 'ready:revoke':
      case 'playing:revoke':
        stage = 'revoked'; until = code = null; break;
      default: return false;
    }
    return true;
  }
  return Object.freeze({
    send,
    state() {expire();return Object.freeze({stage,code,until,playable:stage === 'ready' || stage === 'playing'});},
  });
}

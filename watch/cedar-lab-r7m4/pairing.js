// This walkthrough has no access to a Cedar Home or a real pairing code.
export function mountDemoPairing(container) {
  const doc = container.ownerDocument;
  const explanation = doc.createElement('p');
  explanation.textContent = 'Pairing requires approval from the Cedar Home owner. This demo only simulates that step. It won’t connect to your Home or add a device.';
  const status = doc.createElement('p');
  status.className = 'status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const actions = doc.createElement('div');
  actions.className = 'actions';
  const button = doc.createElement('button');
  button.type = 'button';
  button.className = 'primary demo-pairing-action';
  actions.append(button);
  let approved = false;

  function render() {
    status.textContent = approved
      ? 'Demo approved · Sample library only. Reload to reset.'
      : 'Demo browser · Not connected';
    button.textContent = approved ? 'Disconnect demo' : 'Approve demo browser';
  }
  function toggle() {
    approved = !approved;
    render();
  }

  render();
  button.addEventListener('click', toggle);
  container.replaceChildren(explanation, status, actions);

  return () => {
    button.removeEventListener('click', toggle);
    approved = false;
    if (actions.parentNode === container) container.replaceChildren();
  };
}

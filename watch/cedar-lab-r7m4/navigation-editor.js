// Settings editor for the browser-only navigation order. Every control is a native button or
// checkbox, so Tab, Space and Enter work without drag. Move buttons keep focus on the moved row.
import { NAV_DESTINATIONS, NAV_REQUIRED, moveNavigationItem, setNavigationVisible } from './navigation-layout.js';

const titles = new Map(NAV_DESTINATIONS.map(({ id, title }) => [id, title]));

export function mountNavigationEditor(panel, store, { onChange } = {}) {
  const doc = panel.ownerDocument;
  const list = doc.createElement('ol');
  list.className = 'pref-nav-list';
  list.setAttribute('aria-label', 'Navigation destinations in order');
  const status = doc.createElement('p');
  status.className = 'pref-status';
  status.setAttribute('role', 'status');
  const note = doc.createElement('p');
  note.className = 'pref-nav-note';
  note.textContent = 'Saved in this browser only. Settings stays in the sidebar footer and profile button. Home and Search always stay shown.';
  const restore = doc.createElement('button');
  restore.type = 'button';
  restore.className = 'pref-action';
  restore.textContent = 'Restore Default Navigation';
  restore.addEventListener('click', () => commit(store.reset(), 'Default navigation restored.', null));
  panel.append(list, note, status, restore);

  function commit(saved, message, focus) {
    if (!saved) status.textContent = 'This browser couldn’t save navigation changes. The order applies until you reload.';
    else status.textContent = message;
    render(focus);
    onChange?.(store.get());
  }

  function render(focus) {
    const layout = store.get();
    list.replaceChildren();
    layout.items.forEach((item, index) => {
      const li = doc.createElement('li');
      li.className = 'pref-nav-row';
      const name = doc.createElement('span');
      name.className = 'pref-nav-name';
      name.textContent = titles.get(item.id);
      const toggle = doc.createElement('label');
      toggle.className = 'pref-nav-toggle';
      const input = doc.createElement('input');
      input.type = 'checkbox';
      input.setAttribute('role', 'switch');
      input.checked = item.visible;
      input.disabled = NAV_REQUIRED.includes(item.id);
      input.dataset.navFocus = `${item.id}:toggle`;
      input.addEventListener('change', () => commit(
        store.set(setNavigationVisible(layout, item.id, input.checked)),
        `${titles.get(item.id)} ${input.checked ? 'shown' : 'hidden'} in navigation.`, { id: item.id, action: 'toggle' }));
      toggle.append(input, doc.createTextNode(input.disabled ? ' Always shown' : ` Show ${titles.get(item.id)}`));
      const actions = doc.createElement('span');
      actions.className = 'pref-nav-actions';
      const up = moveButton(item, index, -1, 'Move up', layout);
      const down = moveButton(item, index, 1, 'Move down', layout);
      actions.append(up, down);
      li.append(name, toggle, actions);
      list.append(li);
    });
    if (!focus) return;
    // Keep focus on the same control; if it reached an edge, use the row's other enabled control.
    const row = [...list.querySelectorAll(`[data-nav-focus^="${focus.id}:"]`)];
    const target = row.find((el) => el.dataset.navFocus === `${focus.id}:${focus.action}` && !el.disabled)
      ?? row.find((el) => !el.disabled && el.dataset.navFocus !== `${focus.id}:toggle`) ?? list.querySelector('button, input');
    target?.focus();
  }

  function moveButton(item, index, delta, label, layout) {
    const button = doc.createElement('button');
    button.type = 'button';
    button.className = 'pref-action';
    button.textContent = delta < 0 ? '↑' : '↓';
    button.title = `${label} ${titles.get(item.id)}`;
    button.setAttribute('aria-label', `${label} ${titles.get(item.id)}, position ${index + 1} of ${layout.items.length}`);
    button.disabled = index + delta < 0 || index + delta >= layout.items.length;
    button.dataset.navFocus = `${item.id}:${delta < 0 ? 'up' : 'down'}`;
    button.addEventListener('click', () => {
      const next = moveNavigationItem(layout, item.id, delta);
      const position = next.items.findIndex((entry) => entry.id === item.id) + 1;
      commit(store.set(next), `${titles.get(item.id)} moved to position ${position} of ${layout.items.length}.`,
        { id: item.id, action: delta < 0 ? 'up' : 'down' });
    });
    return button;
  }

  render(null);
  return { refresh: () => render(null) };
}

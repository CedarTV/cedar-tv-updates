// This preview has a single licensed movie. Clips are offsets into that movie,
// not separate sources. Keep the exact resume time for playback, not the label.
const runtime = 634.634;
const clock = seconds => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');

export function detailPosition(clips, seconds, showProgress = true) {
  const at = Number.isFinite(seconds) && seconds >= 1 && seconds < runtime ? seconds : 0;
  const visible = showProgress && at > 0;
  return {
    at,
    action: !at ? 'Play' : visible ? 'Resume · ' + clock(at) : 'Resume',
    remaining: visible ? clock(runtime - at) + ' left' : '',
    chapter: visible ? clips.findLastIndex(clip => clip.at <= at) : -1,
  };
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function button(className, label, action) {
  const node = element('button', className, label);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function symbol(text) {
  const mark = element('span', 'td-symbol', text);
  mark.setAttribute('aria-hidden', 'true');
  return mark;
}

function artwork(name) {
  const image = element('img');
  image.alt = '';
  image.loading = 'lazy';
  image.src = './art/' + name + '.webp';
  image.width = 640;
  image.height = 360;
  image.decoding = 'async';
  return image;
}

function link(text, href) {
  const anchor = element('a', '', text);
  anchor.href = href;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  return anchor;
}

function credits() {
  const section = element('section', 'td-about');
  const list = element('dl', 'td-credits');
  for (const [role, name] of [
    ['Director', 'Sacha Goedegebure'], ['Art director', 'Andy Goralczyk'],
    ['Music and sound', 'Jan Morgenstern'], ['Producer', 'Ton Roosendaal'],
  ]) {
    const row = element('div');
    row.append(element('dt', '', role), element('dd', '', name));
    list.append(row);
  }
  const attribution = element('footer', 'td-attribution');
  attribution.append(link('Big Buck Bunny', 'https://peach.blender.org/about/'),
    ' © 2008 Blender Foundation · ', link('CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/'),
    '. Still frames cropped for Cedar.');
  const header = element('div', 'td-header');
  header.append(element('h3', '', 'About'), link('Full credits ↗', 'https://peach.blender.org/the-team/'));
  section.append(header, list, attribution);
  return section;
}

export function mountTitleDetails(dialog, {
  clips, getResume, isSaved, onToggle, onPlay, showProgress = () => true,
}) {
  const film = clips[0];
  let position;
  let fromPlayer = null;
  let origin = null;

  function launch(at, target) {
    // Preserve the user's place on the sheet without holding a media URL.
    // onPlay must run on this click, not after an animation (Safari autoplay).
    fromPlayer = { target, top: dialog.scrollTop, left: rail.scrollLeft };
    dialog.close();
    onPlay(at);
  }

  dialog.classList.add('title-details');
  const back = button('icon-button td-back', '', () => dialog.close());
  back.setAttribute('aria-label', 'Back');
  back.append(symbol(''));
  const bar = element('div', 'td-bar');
  const compact = element('div', 'td-compact');
  const quickPlay = button('primary', '', () => launch(position.at, quickPlay));
  compact.append(element('strong', '', film.title), quickPlay);
  compact.hidden = true;
  bar.append(back, compact);

  const hero = element('header', 'td-hero');
  const image = artwork(film.art);
  const title = element('h2', '', film.title);
  title.id = 'about-title';
  const copy = element('div', 'td-copy');
  const meta = element('div', 'meta');
  for (const fact of ['2008', 'Animated short', clock(runtime), 'HD']) meta.append(element('span', '', fact));
  const synopsis = element('p', 'td-synopsis',
    'Three forest bullies spoil a gentle rabbit’s morning. This time, he has a plan to get even.');
  copy.append(title, meta, synopsis);
  hero.append(image, copy);

  const controls = element('div', 'td-actions');
  const play = button('primary td-play', '', () => launch(position.at, play));
  const restart = button('secondary td-restart', 'Start Over', () => launch(0, restart));
  const save = button('secondary td-save', '', () => updateSaved(onToggle()));
  save.setAttribute('aria-label', 'My List: ' + film.title);
  function updateSaved(saved) {
    save.setAttribute('aria-pressed', String(saved));
    save.replaceChildren(symbol(saved ? '✓' : '+'), saved ? 'In My List' : 'My List');
  }
  controls.append(play, restart, save);
  const progress = element('div', 'td-progress');
  const track = element('progress');
  track.max = runtime;
  track.setAttribute('aria-label', 'Playback progress');
  const remaining = element('span');
  progress.append(track, remaining);

  const chapters = element('section', 'td-chapters');
  const heading = element('h3', '', 'Chapters');
  heading.id = 'td-chapters-title';
  chapters.setAttribute('aria-labelledby', heading.id);
  const rail = element('div', 'td-rail');
  const buttons = clips.map(clip => {
    const name = clip.at === 0 ? 'Opening' : clip.title;
    const chapter = button('td-chapter', '', () => launch(clip.at, chapter));
    chapter.dataset.detailsChapter = String(clip.at);
    chapter.setAttribute('aria-label', 'Play ' + name + ' at ' + clock(clip.at));
    const frame = element('span', 'thumb');
    frame.append(artwork(clip.art), element('span', 'td-stamp', clock(clip.at)));
    chapter.append(frame, element('span', 'td-name', name));
    return chapter;
  });
  rail.append(...buttons);
  rail.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const current = buttons.indexOf(event.target);
    const next = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: buttons.length - 1 }[event.key];
    if (current < 0 || next == null) return;
    event.preventDefault();
    buttons[next]?.focus();
  });
  chapters.append(heading, rail);
  dialog.replaceChildren(bar, hero, controls, progress, chapters, credits());

  function updateCompactBar() {
    compact.hidden = controls.getBoundingClientRect().bottom > bar.getBoundingClientRect().bottom;
  }
  dialog.addEventListener('scroll', updateCompactBar, { passive: true });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Backspace' && !event.defaultPrevented) {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    if (dialog.open || fromPlayer || document.querySelector('dialog[open]')) return;
    // Removing this film from My List can replace the originating tile.
    const target = origin?.isConnected ? origin : document.querySelector('.view:not([hidden]) [data-about]');
    target?.focus({ preventScroll: true });
    origin = null;
  });

  function present(savedView) {
    position = detailPosition(clips, getResume(), showProgress());
    updateSaved(isSaved());
    play.replaceChildren(symbol('▶︎'), position.action);
    quickPlay.textContent = position.at ? 'Resume' : 'Play';
    restart.hidden = !position.at;
    progress.hidden = !position.remaining;
    track.value = position.remaining ? position.at : 0;
    remaining.textContent = position.remaining;
    buttons.forEach((chapter, i) => {
      if (i === position.chapter) chapter.setAttribute('aria-current', 'true');
      else chapter.removeAttribute('aria-current');
    });
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = savedView?.top ?? 0;
    rail.scrollLeft = savedView?.left ?? 0;
    const target = savedView?.target;
    // Reopen right at the selected chapter on phones, including after a rotation.
    const selected = buttons.includes(target) ? target : buttons[position.chapter];
    if (selected) {
      const card = selected.getBoundingClientRect();
      const shelf = rail.getBoundingClientRect();
      if (card.left < shelf.left || card.right > shelf.right) {
        rail.scrollLeft += card.left - shelf.left - (shelf.width - card.width) / 2;
      }
    }
    updateCompactBar();
    (target?.getClientRects().length ? target : play).focus({ preventScroll: true });
  }
  return {
    open() {
      if (dialog.open) return;
      origin = document.activeElement;
      fromPlayer = null;
      present(null);
    },
    close() { dialog.close(); },
    returnFromPlayer() {
      const savedView = fromPlayer;
      fromPlayer = null;
      if (savedView && !document.querySelector('dialog[open]')) present(savedView);
    },
  };
}

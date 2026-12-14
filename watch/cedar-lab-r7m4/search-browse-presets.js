// Detached UI helper for idle Search Browse/Explore preset poster tiles (Genres & Decades).
// Mirrors native Apps/Shared/SearchGenreGrid.swift + SearchGenre.swift + BranchGroupPreset.decades.

export const SEARCH_GENRES = [
  { id: 'action', title: 'Action', genreID: 28, supportsTV: true, palette: ['#6b2d2d', '#3a1a1a', '#160d0d'], art: 'genres/action.jpg' },
  { id: 'adventure', title: 'Adventure', genreID: 12, supportsTV: true, palette: ['#2d5a4c', '#1a3830', '#0d1a16'], art: 'genres/adventure.jpg' },
  { id: 'animation', title: 'Animation', genreID: 16, supportsTV: true, palette: ['#5d3a7a', '#352048', '#170f21'], art: 'genres/animation.jpg' },
  { id: 'comedy', title: 'Comedy', genreID: 35, supportsTV: true, palette: ['#7a5c2d', '#48351a', '#21180d'], art: 'genres/comedy.jpg' },
  { id: 'crime', title: 'Crime', genreID: 80, supportsTV: true, palette: ['#3b4754', '#212830', '#0e1216'], art: 'genres/crime.jpg' },
  { id: 'documentary', title: 'Documentary', genreID: 99, supportsTV: true, palette: ['#2f5a6b', '#1b3540', '#0d181e'], art: 'genres/documentary.jpg' },
  { id: 'drama', title: 'Drama', genreID: 18, supportsTV: true, palette: ['#486886', '#27384b', '#131921'], art: 'genres/drama.jpg' },
  { id: 'family', title: 'Family', genreID: 10751, supportsTV: true, palette: ['#3a6b52', '#203e2f', '#0f1d16'], art: 'genres/family.jpg' },
  { id: 'fantasy', title: 'Fantasy', genreID: 14, supportsTV: true, palette: ['#4b3a7a', '#2b2048', '#130f21'], art: 'genres/fantasy.jpg' },
  { id: 'horror', title: 'Horror', genreID: 27, supportsTV: true, palette: ['#591f27', '#331217', '#16080a'], art: 'genres/horror.jpg' },
  { id: 'mystery', title: 'Mystery', genreID: 9648, supportsTV: true, palette: ['#364156', '#1e2533', '#0d1018'], art: 'genres/mystery.jpg' },
  { id: 'romance', title: 'Romance', genreID: 10749, supportsTV: true, palette: ['#78344e', '#451d2d', '#1f0d14'], art: 'genres/romance.jpg' },
  { id: 'science-fiction', title: 'Sci-Fi', genreID: 878, supportsTV: true, palette: ['#245b78', '#143547', '#0a1821'], art: 'genres/science-fiction.jpg' },
  { id: 'thriller', title: 'Thriller', genreID: 53, supportsTV: true, palette: ['#4a3b52', '#2a2130', '#130f16'], art: 'genres/thriller.jpg' },
  { id: 'war', title: 'War', genreID: 10752, supportsTV: true, palette: ['#59503b', '#332e22', '#17150f'], art: 'genres/war.jpg' },
  { id: 'western', title: 'Western', genreID: 37, supportsTV: true, palette: ['#73482d', '#42291a', '#1e130c'], art: 'genres/western.jpg' },
];

export const SEARCH_DECADES = Array.from({ length: 11 }, (_, index) => {
  const year = 2020 - index * 10;
  const title = `${year}s`;
  return {
    id: `decade-${year}`,
    year,
    title,
    releaseDateStart: `${year}-01-01`,
    releaseDateEnd: `${year + 9}-12-31`,
    palette: ['#486886', '#27384b', '#131921'],
    art: true,
  };
});

export function renderSearchBrowsePresets(container, { artBasePath = '/v1/web/ties/browse-art/', onSelectPreset } = {}) {
  if (!container) return;
  container.innerHTML = '';

  const root = document.createElement('div');
  root.className = 'sbp-root';

  const buildSection = (headingText, items, kind) => {
    const section = document.createElement('section');
    section.className = 'sbp-section';

    const heading = document.createElement('h2');
    heading.className = 'sbp-heading';
    heading.textContent = headingText;
    section.appendChild(heading);

    const grid = document.createElement('div');
    grid.className = 'sbp-grid';

    for (const item of items) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sbp-tile';
      btn.dataset.tone = String(items.indexOf(item) % 6);
      btn.setAttribute('aria-label', item.title);
      btn.dataset.presetKind = kind;
      btn.dataset.presetId = item.id;

      if (item.art) {
        const img = document.createElement('img');
        img.className = 'sbp-tile-bg';
        img.alt = '';
        const src = artBasePath+kind+'/'+item.id;
        img.loading='lazy'; img.decoding='async';
        img.sizes='auto, (max-width: 760px) 48vw, 290px';
        img.srcset=src+'/small 300w, '+src+' 780w';
        img.src=src;
        img.addEventListener('error',()=>{
          if(img.currentSrc.endsWith('/small')&&img.hasAttribute('srcset')){
            img.removeAttribute('srcset');img.removeAttribute('sizes');img.src=src;
          }else img.hidden=true;
        });
        btn.appendChild(img);
      }

      const scrim = document.createElement('span');
      scrim.className = 'sbp-tile-scrim';
      scrim.setAttribute('aria-hidden', 'true');

      const title = document.createElement('span');
      title.className = 'sbp-tile-title';
      title.textContent = item.title;

      btn.append(scrim, title);
      btn.addEventListener('click', () => {
        onSelectPreset?.({
          kind,
          item,
          trigger:btn,
          filter: kind === 'genre'
            ? { genreID: item.genreID, contentType: item.supportsTV ? 'both' : 'movies' }
            : { contentType: 'both', releaseDateStart: item.releaseDateStart, releaseDateEnd: item.releaseDateEnd },
        });
      });
      grid.appendChild(btn);
    }

    section.appendChild(grid);
    return section;
  };

  root.appendChild(buildSection('Browse by Genre', SEARCH_GENRES, 'genre'));
  root.appendChild(buildSection('Browse by Decade', SEARCH_DECADES, 'decade'));
  container.appendChild(root);
}

/**
 * BRAINROT ME — Shared Navigation, Reusable Renderers & Lightbox
 */
(function () {
  const esc = (raw) =>
    String(raw ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const isLiveHttpsUrl = (url) => typeof url === 'string' && /^https:\/\/.+/i.test(url.trim());

  const studio = window.BRAINROT_STUDIO || {
    name: 'BRAINROT ME',
    email: 'brainrotme79@gmail.com',
    year: new Date().getFullYear(),
  };
  const games = Array.isArray(window.BRAINROT_GAMES) ? window.BRAINROT_GAMES : [];
  const comingSoonSlots = Number(window.BRAINROT_COMING_SOON_SLOTS) || 0;

  function renderGameCard(game) {
    const isAvail = game.status === 'available';
    const badgeClass = isAvail ? 'status-badge status-available' : 'status-badge status-soon';
    const badgeText = isAvail ? 'Available' : 'Coming Soon';
    return `
      <article class="card game-card">
        <div class="game-card-media">
          <img src="${esc(game.cover)}" alt="${esc(game.coverAlt || game.name)}" loading="lazy" />
        </div>
        <div class="game-card-body">
          <div class="game-card-top">
            <h3>${esc(game.name)}</h3>
            <span class="${badgeClass}">${badgeText}</span>
          </div>
          <p>${esc(game.shortDescription)}</p>
          <div class="game-card-actions">
            <a class="btn btn-primary btn-sm" href="${esc(game.pageUrl)}">View Game</a>
            ${
              isLiveHttpsUrl(game.playUrl)
                ? `<a class="btn btn-secondary btn-sm" href="${esc(game.playUrl)}" target="_blank" rel="noopener noreferrer">Play Online</a>`
                : ''
            }
          </div>
        </div>
      </article>
    `;
  }

  function renderComingSoonCard(index) {
    return `
      <article class="card coming-card" aria-label="Future game slot coming soon">
        <div class="coming-placeholder" aria-hidden="true">
          <span>+</span>
        </div>
        <div class="game-card-body">
          <div class="game-card-top">
            <h3>Future Release ${index + 1}</h3>
            <span class="status-badge status-soon">Coming Soon</span>
          </div>
          <p>Reserved slot for an upcoming BRAINROT ME release. Details will be posted here when ready.</p>
          <span class="coming-note">In development</span>
        </div>
      </article>
    `;
  }

  function renderDownloadAction(dl, variant = 'primary') {
    if (isLiveHttpsUrl(dl.url)) {
      return `
        <a
          class="btn btn-${variant} btn-block"
          href="${esc(dl.url)}"
          target="_blank"
          rel="noopener noreferrer"
        >${esc(dl.label)}</a>
      `;
    }
    return `
      <button class="btn btn-disabled btn-block" type="button" disabled aria-disabled="true">
        ${esc(dl.label)} — Coming Soon
      </button>
    `;
  }

  function renderDownloadCard(dl, idx) {
    const live = isLiveHttpsUrl(dl.url);
    return `
      <article class="card dl-card">
        <div class="dl-head">
          <span class="card-tag">${esc(dl.platform)} · ${esc(dl.type)}</span>
          <span class="status-badge ${live ? 'status-available' : 'status-soon'}">${live ? 'Ready' : 'Downloads coming soon'}</span>
        </div>
        <h3>${esc(dl.platform)} — ${esc(dl.type)}</h3>
        <p class="dl-meta">
          <code>${esc(dl.filename)}</code> · ${esc(dl.version)} · ${esc(dl.size)}
        </p>
        <p>${esc(dl.notes)}</p>
        ${renderDownloadAction(dl, idx === 2 ? 'secondary' : 'primary')}
      </article>
    `;
  }

  // Mobile navigation toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }

  // Populate dynamic containers when present on the page
  const featuredEl = document.getElementById('featuredGamesGrid');
  if (featuredEl) {
    const featured = games.filter((g) => g.featured);
    featuredEl.innerHTML = featured.map(renderGameCard).join('');
  }

  const comingEl = document.getElementById('comingSoonGrid');
  if (comingEl) {
    const comingGames = games.filter((g) => g.status === 'coming_soon');
    const slotsHtml = Array.from({ length: comingSoonSlots }, (_, i) => renderComingSoonCard(i)).join('');
    comingEl.innerHTML = comingGames.map(renderGameCard).join('') + slotsHtml;
  }

  const catalogEl = document.getElementById('gamesCatalogGrid');
  if (catalogEl) {
    const renderCatalog = (filter) => {
      const parts = [];
      if (filter === 'all' || filter === 'available') {
        parts.push(...games.filter((g) => g.status === 'available').map(renderGameCard));
      }
      if (filter === 'all' || filter === 'coming_soon') {
        parts.push(...games.filter((g) => g.status === 'coming_soon').map(renderGameCard));
        parts.push(...Array.from({ length: comingSoonSlots }, (_, i) => renderComingSoonCard(i)));
      }
      catalogEl.innerHTML = parts.length
        ? parts.join('')
        : '<p class="muted">No games match this filter right now.</p>';
    };
    renderCatalog('all');
    document.querySelectorAll('[data-game-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-game-filter]').forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        renderCatalog(btn.dataset.gameFilter);
      });
    });
  }

  const mochimoraDlEl = document.getElementById('mochimoraDownloadsGrid');
  if (mochimoraDlEl) {
    const mochi = games.find((g) => g.id === 'mochimora');
    if (mochi && Array.isArray(mochi.downloads)) {
      mochimoraDlEl.innerHTML = mochi.downloads.map(renderDownloadCard).join('');
    }
  }

  const mochimoraHeroDlEl = document.getElementById('mochimoraHeroDownloads');
  if (mochimoraHeroDlEl) {
    const mochi = games.find((g) => g.id === 'mochimora');
    if (mochi && Array.isArray(mochi.downloads)) {
      const anyLive = mochi.downloads.some((d) => isLiveHttpsUrl(d.url));
      const btns = mochi.downloads
        .map((dl) =>
          isLiveHttpsUrl(dl.url)
            ? `<a class="btn btn-secondary" href="${esc(dl.url)}" target="_blank" rel="noopener noreferrer">${esc(dl.label)}</a>`
            : `<button class="btn btn-disabled" type="button" disabled aria-disabled="true">${esc(dl.label)}</button>`
        )
        .join('');
      const note = anyLive
        ? ''
        : '<p class="dl-soon-note">Downloads coming soon — Android APK and Windows EXE links will activate here once uploaded. Play Online is live right now.</p>';
      mochimoraHeroDlEl.innerHTML = `<div class="hero-dl-row">${btns}</div>${note}`;
    }
  }

  const allDownloadsEl = document.getElementById('allDownloadsContainer');
  if (allDownloadsEl) {
    allDownloadsEl.innerHTML = games
      .filter((g) => Array.isArray(g.downloads) && g.downloads.length > 0)
      .map((game) => {
        const anyLive = game.downloads.some((d) => isLiveHttpsUrl(d.url));
        return `
          <section class="download-group" aria-labelledby="dl-${esc(game.id)}">
            <div class="dl-group-head">
              <div class="dl-group-title">
                <img src="${esc(game.emblem)}" alt="${esc(game.name)} emblem" class="dl-emblem" />
                <div>
                  <h2 id="dl-${esc(game.id)}">${esc(game.name)}</h2>
                  <p class="muted small">Release ${esc(game.version || '')} · ${anyLive ? 'Downloads available' : 'Downloads coming soon — Play Online is live'}</p>
                </div>
              </div>
              ${
                isLiveHttpsUrl(game.playUrl)
                  ? `<a class="btn btn-primary btn-sm" href="${esc(game.playUrl)}" target="_blank" rel="noopener noreferrer">Play Online</a>`
                  : ''
              }
            </div>
            <div class="downloads-grid">
              ${game.downloads.map(renderDownloadCard).join('')}
            </div>
          </section>
        `;
      })
      .join('');
  }

  // Copy email helper (contact page)
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(studio.email).then(() => {
          const prev = copyEmailBtn.textContent;
          copyEmailBtn.textContent = 'Copied!';
          setTimeout(() => { copyEmailBtn.textContent = prev; }, 2000);
        }).catch(() => {});
      }
    });
  }

  // Update dynamic copyright year
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(studio.year);
  });

  // Screenshot lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  if (lightbox && lightboxImg && lightboxCaption) {
    const closeLightbox = () => {
      lightbox.hidden = true;
      lightboxImg.src = '';
    };
    document.querySelectorAll('.shot-card').forEach((card) => {
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      const open = () => {
        lightboxImg.src = card.dataset.src;
        lightboxImg.alt = card.dataset.caption || '';
        lightboxCaption.textContent = card.dataset.caption || '';
        lightbox.hidden = false;
        document.getElementById('lightboxClose')?.focus();
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
    document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
  }
})();

/* ==========================================================================
   PHASE Academy — Interactive Application Logic
   Vanilla ES6, zero external dependencies, GitHub Pages ready
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.PHASE_DATA;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     SVG Icon Library (for data-rendered cards)
     ------------------------------------------------------------------------ */
  const ICONS = {
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    clipboard: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="m9 14 2 2 4-4"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    microscope: '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    chemistry: '<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
    physics: '<circle cx="12" cy="12" r="1.7"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/>',
    biology: '<path d="M2 15c6.667-6 13.333 0 20-6"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/><path d="m17 6-2.5-2.5"/><path d="m14 8-1-1"/><path d="m7 18 2.5 2.5"/><path d="m3.5 14.5.5.5"/><path d="m20 9 .5.5"/><path d="m6.5 12.5 1 1"/><path d="m16.5 10.5 1 1"/><path d="m10 16 1.5 1.5"/>',
    english: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    mathematics: '<line x1="4" y1="12" x2="20" y2="12"/><line x1="12" y1="4" x2="12" y2="20"/><path d="m17 5 3 3-3 3"/><path d="M5 19c3-1 5-4 7-7s4-6 7-7"/><path d="M4 7h4"/><path d="M6 5v4"/>',
    computer: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><polyline points="8 9 6 11 8 13"/><polyline points="16 9 18 11 16 13"/><line x1="13" y1="8" x2="11" y2="14"/>',
    entrance: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  /* ------------------------------------------------------------------------
     1. Render Dynamic Sections from Verified Data
     ------------------------------------------------------------------------ */
  function renderProgrammes() {
    const grid = document.getElementById('programmes-grid');
    if (!grid) return;

    grid.innerHTML = DATA.programmes
      .map((p) => {
        const mediaHtml = p.image
          ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}" loading="lazy" />
             <div class="programme-card__overlay"></div>`
          : `<svg class="programme-card__motif" viewBox="0 0 24 24" aria-hidden="true">${ICONS[p.motif] || ICONS.chemistry}</svg>`;

        const mediaClass = p.image
          ? 'programme-card__media'
          : 'programme-card__media programme-card__media--graphic';

        const objs = p.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join('');

        return `
          <article class="programme-card reveal">
            <div class="${mediaClass}">
              ${mediaHtml}
              <span class="programme-card__badge">${escapeHtml(p.badge)}</span>
            </div>
            <div class="programme-card__body">
              <h3 class="programme-card__title">${escapeHtml(p.name)}</h3>
              <p class="programme-card__desc">${escapeHtml(p.description)}</p>
              <ul class="programme-card__objectives">${objs}</ul>
              <div class="programme-card__footer">
                <div class="programme-card__faculty">
                  <span>${escapeHtml(p.facultyLabel)}</span>
                  <strong>${escapeHtml(p.faculty)}</strong>
                </div>
                <button
                  type="button"
                  class="programme-card__enquire-link js-open-enquiry"
                  data-programme="${escapeHtml(p.name)}"
                >
                  <span>Enquire</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </button>
              </div>
            </div>
          </article>`;
      })
      .join('');
  }

  function renderFeatures() {
    const grid = document.getElementById('features-grid');
    if (!grid) return;

    grid.innerHTML = DATA.features
      .map(
        (f) => `
          <article class="feature-card reveal">
            <div class="feature-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">${ICONS[f.icon] || ICONS.award}</svg>
            </div>
            <h3>${escapeHtml(f.title)}</h3>
            <p>${escapeHtml(f.text)}</p>
          </article>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header, Mobile Menu & Active Scrollspy
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const toggle = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = Array.from(document.querySelectorAll('.nav__link[data-section]'));
    const sections = navLinks
      .map((l) => document.getElementById(l.dataset.section))
      .filter(Boolean);

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function setMenuOpen(open) {
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', String(!open));
    }

    toggle.addEventListener('click', () => {
      setMenuOpen(!mobileMenu.classList.contains('is-open'));
    });

    mobileMenu.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    // Active section highlight via IntersectionObserver
    if ('IntersectionObserver' in window) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.section === id);
            });
          });
        },
        { rootMargin: '-38% 0px -54% 0px', threshold: 0 }
      );
      sections.forEach((s) => spy.observe(s));
    }
  }

  /* ------------------------------------------------------------------------
     3. Hero Slideshow (Autoplay + Arrows + Dots + Swipe + Keyboard)
     ------------------------------------------------------------------------ */
  function initHeroSlideshow() {
    const slides = Array.from(document.querySelectorAll('#hero-slides .hero__slide'));
    const dotsWrap = document.getElementById('hero-dots');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    const captionEl = document.getElementById('hero-caption');
    const heroEl = document.getElementById('home');
    if (!slides.length || !dotsWrap) return;

    let current = 0;
    let timer = null;
    const INTERVAL = 6000;

    dotsWrap.innerHTML = slides
      .map(
        (_, i) =>
          `<button type="button" class="hero__dot${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" aria-label="Show slide ${i + 1}" data-index="${i}"></button>`
      )
      .join('');
    const dots = Array.from(dotsWrap.querySelectorAll('.hero__dot'));

    function goTo(idx) {
      current = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('is-active', i === current));
      dots.forEach((d, i) => {
        const active = i === current;
        d.classList.toggle('is-active', active);
        d.setAttribute('aria-selected', String(active));
      });
      if (captionEl && DATA.heroCaptions[current]) {
        captionEl.textContent = DATA.heroCaptions[current];
      }
    }

    function startAuto() {
      if (prefersReducedMotion) return;
      stopAuto();
      timer = setInterval(() => goTo(current + 1), INTERVAL);
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    prevBtn.addEventListener('click', () => {
      goTo(current - 1);
      startAuto();
    });
    nextBtn.addEventListener('click', () => {
      goTo(current + 1);
      startAuto();
    });
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        goTo(Number(dot.dataset.index));
        startAuto();
      });
    });

    heroEl.addEventListener('mouseenter', stopAuto);
    heroEl.addEventListener('mouseleave', startAuto);

    // Touch swipe support
    let startX = 0;
    heroEl.addEventListener(
      'touchstart',
      (e) => {
        startX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    heroEl.addEventListener(
      'touchend',
      (e) => {
        const dx = e.changedTouches[0].screenX - startX;
        if (Math.abs(dx) > 48) {
          goTo(dx < 0 ? current + 1 : current - 1);
          startAuto();
        }
      },
      { passive: true }
    );

    startAuto();
  }

  /* ------------------------------------------------------------------------
     4. Floating Enquiry Widget (Dynamic Programme Message)
     ------------------------------------------------------------------------ */
  function initEnquiryWidget() {
    const widget = document.getElementById('enquiry-widget');
    const toggle = document.getElementById('enquiry-toggle');
    const panel = document.getElementById('enquiry-panel');
    const waLink = document.getElementById('enquiry-whatsapp-link');
    const waAmeerLink = document.getElementById('enquiry-whatsapp-ameer-link');
    const mailLink = document.getElementById('enquiry-email-link');
    const chip = document.getElementById('enquiry-programme-chip');
    const chipText = document.getElementById('enquiry-programme-name');
    const chipClear = document.getElementById('enquiry-programme-clear');

    let selectedProgramme = '';

    function updateLinks() {
      const msg = selectedProgramme
        ? `Hello, I would like to know more about the ${selectedProgramme} programme and admission process at PHASE Academy.`
        : DATA.contact.defaultMessage;

      const subject = selectedProgramme
        ? `Admission Enquiry – ${selectedProgramme} | PHASE Academy`
        : DATA.contact.emailSubjectDefault;

      waLink.href = `https://wa.me/${DATA.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      if (waAmeerLink) {
        waAmeerLink.href = `https://wa.me/916282584271?text=${encodeURIComponent(msg)}`;
      }
      mailLink.href = `mailto:${DATA.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;

      if (selectedProgramme) {
        chipText.textContent = `Enquiring about: ${selectedProgramme}`;
        chip.hidden = false;
      } else {
        chip.hidden = true;
      }
    }

    function setOpen(open, programme) {
      if (typeof programme === 'string') {
        selectedProgramme = programme;
        updateLinks();
      }
      widget.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      panel.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute(
        'aria-label',
        open ? 'Close enquiry options' : 'Enquire Now — open contact options'
      );
      if (open) {
        setTimeout(() => waLink.focus(), 60);
      }
    }

    toggle.addEventListener('click', () => {
      setOpen(!widget.classList.contains('is-open'));
    });

    chipClear.addEventListener('click', () => {
      selectedProgramme = '';
      updateLinks();
    });

    // Delegate click for any .js-open-enquiry button (header, hero, programme cards, banner)
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('.js-open-enquiry');
      if (trigger) {
        e.preventDefault();
        const prog = trigger.dataset.programme || '';
        setOpen(true, prog);
        return;
      }
      if (widget.classList.contains('is-open') && !widget.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && widget.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    updateLinks();
  }

  /* ------------------------------------------------------------------------
     5. Programme & Classroom Video Showcase (Smart Auto-Play & Sequential)
     ------------------------------------------------------------------------ */
  function initVideoShowcase() {
    const section = document.getElementById('videos');
    const stage = document.getElementById('cinema-stage');
    const video = document.getElementById('showcase-video');
    const ambient = document.getElementById('cinema-ambient');
    const playlistEl = document.getElementById('video-playlist');
    const filterTabs = Array.from(document.querySelectorAll('#video-filters .filter-tab'));

    const badgeEl = document.getElementById('video-category-badge');
    const counterEl = document.getElementById('video-counter');
    const titleEl = document.getElementById('video-title');
    const descEl = document.getElementById('video-desc');
    const timeEl = document.getElementById('video-time');
    const progressEl = document.getElementById('video-progress');
    const playToggle = document.getElementById('video-play-toggle');
    const playOverlay = document.getElementById('video-play-overlay');
    const muteToggle = document.getElementById('video-mute-toggle');
    const prevBtn = document.getElementById('video-prev');
    const nextBtn = document.getElementById('video-next');
    const fsBtn = document.getElementById('video-fullscreen');

    if (!section || !video || !playlistEl) return;

    let filtered = DATA.videos.slice();
    let currentIndex = 0;
    let isSectionVisible = false;
    let userPaused = false;
    let loadedSrc = '';

    function renderPlaylist() {
      playlistEl.innerHTML = filtered
        .map(
          (v, idx) => `
            <button type="button" class="playlist-item${idx === currentIndex ? ' is-active' : ''}" data-idx="${idx}" role="listitem">
              <span class="playlist-item__thumb">
                <img src="${escapeHtml(v.poster)}" alt="${escapeHtml(v.title)}" loading="lazy" />
              </span>
              <span class="playlist-item__meta">
                <span class="playlist-item__cat">${escapeHtml(v.categoryLabel)}</span>
                <span class="playlist-item__title">${escapeHtml(v.title)}</span>
                <span class="playlist-item__dur">${escapeHtml(v.duration)}</span>
              </span>
            </button>`
        )
        .join('');

      playlistEl.querySelectorAll('.playlist-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          userPaused = false;
          loadVideo(Number(btn.dataset.idx), true);
        });
      });
    }

    function updatePlayingUI(isPlaying) {
      playToggle.classList.toggle('is-paused', !isPlaying);
      playToggle.setAttribute('aria-label', isPlaying ? 'Pause video' : 'Play video');
      playOverlay.hidden = isPlaying;
    }

    function attemptPlay() {
      const p = video.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          updatePlayingUI(true);
        }).catch(() => {
          // Autoplay blocked by browser — show fallback play button cleanly
          updatePlayingUI(false);
        });
      }
    }

    function loadVideo(idx, shouldPlay) {
      if (!filtered.length) return;
      currentIndex = (idx + filtered.length) % filtered.length;
      const item = filtered[currentIndex];

      badgeEl.textContent = item.categoryLabel;
      counterEl.textContent = `${currentIndex + 1} / ${filtered.length}`;
      titleEl.textContent = item.title;
      descEl.textContent = item.description;
      video.poster = item.poster;
      ambient.style.backgroundImage = `url('${item.poster}')`;
      progressEl.value = 0;
      timeEl.textContent = `0:00 / ${item.duration}`;

      if (loadedSrc !== item.src) {
        loadedSrc = item.src;
        video.src = item.src;
        video.load();
      }

      playlistEl.querySelectorAll('.playlist-item').forEach((el, i) => {
        el.classList.toggle('is-active', i === currentIndex);
        if (i === currentIndex && isSectionVisible) {
          const itemTop = el.offsetTop - playlistEl.offsetTop;
          const itemBottom = itemTop + el.offsetHeight;
          const viewTop = playlistEl.scrollTop;
          const viewBottom = viewTop + playlistEl.clientHeight;
          if (itemTop < viewTop) {
            playlistEl.scrollTo({ top: itemTop, behavior: 'smooth' });
          } else if (itemBottom > viewBottom) {
            playlistEl.scrollTo({ top: itemBottom - playlistEl.clientHeight, behavior: 'smooth' });
          }
        }
      });

      if (shouldPlay) {
        attemptPlay();
      } else {
        video.pause();
        updatePlayingUI(false);
      }
    }

    // Sequential autoplay loop
    video.addEventListener('ended', () => {
      userPaused = false;
      loadVideo(currentIndex + 1, isSectionVisible);
    });

    video.addEventListener('play', () => updatePlayingUI(true));
    video.addEventListener('pause', () => updatePlayingUI(false));

    video.addEventListener('timeupdate', () => {
      if (!video.duration) return;
      progressEl.value = (video.currentTime / video.duration) * 100;
      timeEl.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
    });

    progressEl.addEventListener('input', () => {
      if (!video.duration) return;
      video.currentTime = (Number(progressEl.value) / 100) * video.duration;
    });

    function togglePlay() {
      if (video.paused) {
        userPaused = false;
        attemptPlay();
      } else {
        userPaused = true;
        video.pause();
      }
    }

    playToggle.addEventListener('click', togglePlay);
    playOverlay.addEventListener('click', () => {
      userPaused = false;
      attemptPlay();
    });
    video.addEventListener('click', togglePlay);

    muteToggle.addEventListener('click', () => {
      video.muted = !video.muted;
      muteToggle.classList.toggle('is-unmuted', !video.muted);
      muteToggle.setAttribute('aria-label', video.muted ? 'Unmute video' : 'Mute video');
    });

    prevBtn.addEventListener('click', () => {
      userPaused = false;
      loadVideo(currentIndex - 1, true);
    });

    nextBtn.addEventListener('click', () => {
      userPaused = false;
      loadVideo(currentIndex + 1, true);
    });

    fsBtn.addEventListener('click', () => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else if (stage.requestFullscreen) {
        stage.requestFullscreen().catch(() => {});
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    });

    // Category Filtering
    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = tab.dataset.filter;
        filterTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        filtered =
          cat === 'all' ? DATA.videos.slice() : DATA.videos.filter((v) => v.category === cat);
        currentIndex = 0;
        userPaused = false;
        renderPlaylist();
        loadVideo(0, isSectionVisible);
      });
    });

    // Auto-play when section visible, pause when scrolled away
    renderPlaylist();
    loadVideo(0, false);

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isSectionVisible = entry.isIntersecting;
            if (isSectionVisible) {
              if (!userPaused) attemptPlay();
            } else {
              video.pause();
            }
          });
        },
        { threshold: 0.3 }
      );
      obs.observe(section);
    }
  }

  /* ------------------------------------------------------------------------
     6. Academy Photo Gallery + Full-Screen Lightbox (with Swipe)
     ------------------------------------------------------------------------ */
  function initGalleryAndLightbox() {
    const grid = document.getElementById('gallery-grid');
    const filterTabs = Array.from(document.querySelectorAll('#gallery-filters .filter-tab'));
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbTitle = document.getElementById('lightbox-title');
    const lbCounter = document.getElementById('lightbox-counter');
    const lbClose = document.getElementById('lightbox-close');
    const lbBackdrop = document.getElementById('lightbox-backdrop');
    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');

    if (!grid || !lightbox) return;

    let filtered = DATA.gallery.slice();
    let lbIndex = 0;
    let lbMode = 'gallery'; // 'gallery' or 'single'

    function renderGallery() {
      grid.innerHTML = filtered
        .map(
          (item, i) => `
            <button type="button" class="gallery-item${item.wide ? ' gallery-item__wide' : ''}" data-idx="${i}" aria-label="View ${escapeHtml(item.title)}">
              <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy" />
              <span class="gallery-item__caption">
                <span class="gallery-item__cat">${escapeHtml(item.categoryLabel)}</span>
                <span class="gallery-item__title">${escapeHtml(item.title)}</span>
              </span>
            </button>`
        )
        .join('');

      grid.querySelectorAll('.gallery-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          openLightbox(Number(btn.dataset.idx));
        });
      });
    }

    function openLightbox(idx) {
      lbMode = 'gallery';
      lbIndex = (idx + filtered.length) % filtered.length;
      const item = filtered[lbIndex];
      lbImg.src = item.src;
      lbImg.alt = item.title;
      lbTitle.textContent = `${item.categoryLabel} — ${item.title}`;
      lbCounter.textContent = `${lbIndex + 1} / ${filtered.length}`;
      lbPrev.hidden = false;
      lbNext.hidden = false;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lbClose.focus();
    }

    function openSinglePoster(src, title) {
      lbMode = 'single';
      lbImg.src = src;
      lbImg.alt = title;
      lbTitle.textContent = title;
      lbCounter.textContent = '';
      lbPrev.hidden = true;
      lbNext.hidden = true;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lbClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    function stepLightbox(dir) {
      if (lbMode !== 'gallery') return;
      openLightbox(lbIndex + dir);
    }

    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = tab.dataset.filter;
        filterTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        filtered =
          cat === 'all' ? DATA.gallery.slice() : DATA.gallery.filter((g) => g.category === cat);
        renderGallery();
      });
    });

    document.querySelectorAll('.js-view-poster').forEach((btn) => {
      btn.addEventListener('click', () => {
        openSinglePoster(btn.dataset.poster, btn.dataset.title || 'Official Academy Poster');
      });
    });

    lbClose.addEventListener('click', closeLightbox);
    lbBackdrop.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', () => stepLightbox(-1));
    lbNext.addEventListener('click', () => stepLightbox(1));

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });

    // Touch swipe inside lightbox
    let touchX = 0;
    lightbox.addEventListener(
      'touchstart',
      (e) => {
        touchX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      'touchend',
      (e) => {
        const dx = e.changedTouches[0].screenX - touchX;
        if (Math.abs(dx) > 48 && lbMode === 'gallery') {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    renderGallery();
  }

  /* ------------------------------------------------------------------------
     7. Campus Map Switcher (Kallara & Kilimanoor)
     ------------------------------------------------------------------------ */
  function initCampusMap() {
    const tabs = Array.from(document.querySelectorAll('.map-tab'));
    const iframe = document.getElementById('campus-map-iframe');
    const note = document.getElementById('map-note');
    const dirBtn = document.getElementById('directions-btn');
    if (!tabs.length || !iframe) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const campus = DATA.campuses[tab.dataset.campus];
        if (!campus) return;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        iframe.src = campus.embed;
        iframe.title = `PHASE Academy ${campus.name} Location Map`;
        if (note) note.textContent = campus.note;
        if (dirBtn) dirBtn.href = campus.directions;
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Scroll-Triggered Reveal Animations & Misc
     ------------------------------------------------------------------------ */
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => obs.observe(el));
  }

  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    renderProgrammes();
    renderFeatures();
    initNavigation();
    initHeroSlideshow();
    initEnquiryWidget();
    initVideoShowcase();
    initGalleryAndLightbox();
    initCampusMap();
    initReveal();
    initBackToTop();
  });
})();

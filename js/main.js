/**
 * Main Client Scripts — Contemporary Product Studio
 * Navigation management, smooth interactions, active section tracking, and accessible utilities.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initActiveNavObserver();
  initCopyEmail();
  initSmoothScroll();
  initVideoFeatures();
  initWorkHoverReel();
  initHeaderScrollHide();
  initFooterUtkarshScroll();
});

/**
 * Mobile Navigation Drawer Toggle & Accessibility
 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (!toggleBtn || !navMenu) return;

  function toggleMenu(isOpen) {
    const nextState = isOpen !== undefined ? isOpen : !navMenu.classList.contains('is-open');
    navMenu.classList.toggle('is-open', nextState);
    toggleBtn.setAttribute('aria-expanded', String(nextState));
    document.body.classList.toggle('nav-locked', nextState);
    
    // Toggle icon between hamburger and close (cross/dash)
    const icon = toggleBtn.querySelector('.nav-toggle-icon');
    if (icon) {
      if (nextState) {
        icon.innerHTML = '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>';
      } else {
        icon.innerHTML = '<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>';
      }
    }
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('is-open') && !navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
      toggleMenu(false);
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
      toggleMenu(false);
      toggleBtn.focus();
    }
  });

  // Close when a nav item link is clicked
  navMenu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 860) {
        toggleMenu(false);
      }
    });
  });
}

/**
 * Active Section Navigation Tracker using IntersectionObserver
 */
function initActiveNavObserver() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  function updateActiveNav() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const headerOffset = 140;

    // If near the top in hero section, no section nav link should be active
    const firstSection = sections[0];
    if (firstSection && scrollY + headerOffset < firstSection.offsetTop) {
      navLinks.forEach((link) => {
        link.classList.remove('is-active');
        link.removeAttribute('aria-current');
      });
      return;
    }

    let currentSectionId = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - headerOffset;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    // Handle bottom of page
    if ((window.innerHeight + scrollY) >= document.documentElement.scrollHeight - 50) {
      const lastSection = sections[sections.length - 1];
      if (lastSection) {
        currentSectionId = lastSection.getAttribute('id');
      }
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (currentSectionId && href === `#${currentSectionId}`) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'location');
      } else {
        link.classList.remove('is-active');
        link.removeAttribute('aria-current');
      }
    });
  }

  // Listen to scroll & resize, with initial run
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  window.addEventListener('resize', updateActiveNav, { passive: true });
  updateActiveNav();
}

/**
 * Interactive Copy Email Utility with Visual Confirmation
 */
function initCopyEmail() {
  const copyButtons = document.querySelectorAll('[data-copy-email]');
  if (!copyButtons.length) return;

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-copy-email') || 'hello@productdesigner.com';
      const labelEl = btn.querySelector('.copy-label') || btn;
      const originalText = labelEl.textContent;

      try {
        await navigator.clipboard.writeText(email);
        labelEl.textContent = 'Copied to clipboard!';
        btn.classList.add('is-copied');

        setTimeout(() => {
          labelEl.textContent = originalText;
          btn.classList.remove('is-copied');
        }, 2200);
      } catch (err) {
        // Fallback to mailto
        window.location.href = `mailto:${email}`;
      }
    });
  });
}

/**
 * Header Offset Compensation for Smooth Scrolling
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Update URL hash without jump
        history.pushState(null, '', targetId);
      }
    });
  });
}


/**
 * Video Hover Cursor Button & YouTube Modal Overlay
 */
function initVideoFeatures() {
  const videoContainers = document.querySelectorAll('.hero-editorial-media, .about-approach-media');
  if (!videoContainers.length) return;

  const YOUTUBE_VIDEO_ID = '389II8T7sEg';

  // 1. Create floating pill cursor for desktop
  let pill = document.querySelector('.video-cursor-pill');
  if (!pill) {
    pill = document.createElement('div');
    pill.className = 'video-cursor-pill';
    pill.textContent = 'Watch Video';
    document.body.appendChild(pill);
  }

  // 2. Create modal overlay if not present
  let backdrop = document.querySelector('.video-modal-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'video-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Video Player');
    backdrop.innerHTML = [
      '<div class="video-modal-container">',
      '  <button class="video-modal-close" type="button" aria-label="Close video">',
      '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
      '      <line x1="18" y1="6" x2="6" y2="18"></line>',
      '      <line x1="6" y1="6" x2="18" y2="18"></line>',
      '    </svg>',
      '  </button>',
      '  <div class="video-modal-iframe-wrap"></div>',
      '</div>'
    ].join('\n');
    document.body.appendChild(backdrop);
  }

  const iframeWrap = backdrop.querySelector('.video-modal-iframe-wrap');
  const closeBtn = backdrop.querySelector('.video-modal-close');

  function openModal() {
    iframeWrap.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + YOUTUBE_VIDEO_ID + '?autoplay=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (pill) pill.classList.remove('is-active');
  }

  function closeModal() {
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(function() {
      iframeWrap.innerHTML = '';
    }, 250);
  }

  closeBtn.addEventListener('click', closeModal);

  backdrop.addEventListener('click', function(e) {
    if (e.target === backdrop) {
      closeModal();
    }
  });

  window.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      closeModal();
    }
  });

  // 3. Attach click and cursor events to video containers
  const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1025px)').matches;

  videoContainers.forEach(function(container) {
    container.style.cursor = 'pointer';

    container.addEventListener('click', function(e) {
      e.preventDefault();
      openModal();
    });

    if (isDesktopPointer && pill) {
      container.addEventListener('mouseenter', function(e) {
        if (!backdrop.classList.contains('is-open')) {
          pill.style.transform = 'translate3d(' + e.clientX + 'px, ' + e.clientY + 'px, 0) translate(-50%, -50%)';
          pill.classList.add('is-active');
        }
      });

      container.addEventListener('mousemove', function(e) {
        if (!backdrop.classList.contains('is-open')) {
          pill.style.transform = 'translate3d(' + e.clientX + 'px, ' + e.clientY + 'px, 0) translate(-50%, -50%)';
          if (!pill.classList.contains('is-active')) {
            pill.classList.add('is-active');
          }
        }
      });

      container.addEventListener('mouseleave', function() {
        pill.classList.remove('is-active');
      });
    }
  });

  if (isDesktopPointer && pill) {
    // Hide pill immediately when scrolling
    window.addEventListener('scroll', function() {
      if (pill.classList.contains('is-active')) {
        pill.classList.remove('is-active');
      }
    }, { passive: true });
  }
}


/**
 * 5. Seamless Client-Side Page Transition (Dennis Snellenberg Style)
 * Keeps the curved dark curtain alive across page swaps via fetch() + pushState()
 * so there is zero browser tear-down, flash, or stutter.
 */
(function initPageTransitions() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  let isTransitioning = false;

  function getPageLabel(url, linkEl) {
    const path = url.pathname.toLowerCase();
    if (path.endsWith('/') || path.endsWith('/index.html')) return 'Home';
    if (path.endsWith('/about.html')) return 'About';
    if (path.includes('beresheet-dead-sea')) return 'Beresheet Dead Sea';
    if (path.includes('yarden-jewelry')) return 'Yarden Jewelry';
    if (path.includes('razorpay-corporate-card')) return 'Razorpay Corporate Card';
    if (path.includes('pola-vida')) return 'Pola Vida';
    const text = linkEl ? linkEl.textContent.trim() : '';
    return text || 'Portfolio';
  }

  function createCurtain() {
    let curtain = document.querySelector('.page-transition-curtain');
    if (curtain) return curtain;

    curtain = document.createElement('div');
    curtain.className = 'page-transition-curtain';
    curtain.setAttribute('aria-hidden', 'true');
    curtain.innerHTML =
      '<div class="pt-curve-wrap top"><div class="pt-curve"></div></div>' +
      '<div class="pt-label"><span class="pt-text"></span></div>' +
      '<div class="pt-curve-wrap bottom"><div class="pt-curve"></div></div>';
    document.body.appendChild(curtain);
    return curtain;
  }

  function syncStylesheets(newDoc, targetUrl) {
    const coreNames = ['tokens.css', 'reset.css', 'components.css'];
    const existingLinks = Array.from(document.head.querySelectorAll('link[rel="stylesheet"]'));
    const newLinks = Array.from(newDoc.head.querySelectorAll('link[rel="stylesheet"]'));

    const desiredHrefs = new Set();
    const loadPromises = [];

    newLinks.forEach(function (link) {
      const rawHref = link.getAttribute('href');
      if (!rawHref) return;
      const absHref = new URL(rawHref, targetUrl.href).href;
      if (absHref.includes('fonts.googleapis.com')) return;
      desiredHrefs.add(absHref);

      const alreadyLoaded = existingLinks.some(function (el) {
        return el.href === absHref;
      });
      if (!alreadyLoaded) {
        const newLink = document.createElement('link');
        newLink.rel = 'stylesheet';
        newLink.href = absHref;
        loadPromises.push(new Promise(function (resolve) {
          newLink.onload = resolve;
          newLink.onerror = resolve;
          setTimeout(resolve, 3000);
        }));
        document.head.appendChild(newLink);
      }
    });

    return Promise.all(loadPromises).then(function () {
      existingLinks.forEach(function (el) {
        if (!el.href || el.href.includes('fonts.googleapis.com')) return;
        const isCore = coreNames.some(function (name) {
          return el.href.includes(name);
        });
        if (!isCore && !desiredHrefs.has(el.href)) {
          el.remove();
        }
      });
    });
  }

  function runPageScripts(newDoc, targetUrl) {
    const scripts = Array.from(newDoc.querySelectorAll('script[src]'));
    scripts.forEach(function (s) {
      const rawSrc = s.getAttribute('src');
      if (!rawSrc || rawSrc.includes('main.js') || rawSrc.includes('gtm.js')) return;
      const absSrc = new URL(rawSrc, targetUrl.href).href;
      const scriptEl = document.createElement('script');
      scriptEl.src = absSrc;
      document.body.appendChild(scriptEl);
    });
  }

  function reinitPageFeatures() {
    if (typeof initMobileNav === 'function') initMobileNav();
    if (typeof initActiveNavObserver === 'function') initActiveNavObserver();
    if (typeof initCopyEmail === 'function') initCopyEmail();
    if (typeof initSmoothScroll === 'function') initSmoothScroll();
    if (typeof initVideoFeatures === 'function') initVideoFeatures();
    if (typeof initWorkHoverReel === 'function') initWorkHoverReel();
    if (typeof initHeaderScrollHide === 'function') initHeaderScrollHide();
    if (typeof initFooterUtkarshScroll === 'function') initFooterUtkarshScroll();
  }

  function navigateWithCurtain(targetUrl, label, pushHistory) {
    if (isTransitioning) return;
    isTransitioning = true;

    const curtain = createCurtain();
    const labelEl = curtain.querySelector('.pt-label');
    const textEl = curtain.querySelector('.pt-text');
    textEl.textContent = label;

    curtain.classList.remove('is-holding', 'is-exiting');
    labelEl.classList.remove('is-visible', 'is-fading');
    curtain.getBoundingClientRect();

    // 1. Slide curtain up from bottom
    curtain.classList.add('is-entering');

    const labelTimer = setTimeout(function () {
      labelEl.classList.add('is-visible');
    }, 260);

    // 2. Fetch target HTML in parallel with curtain entry
    const fetchPromise = fetch(targetUrl.href)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      });

    const minWaitPromise = new Promise(function (resolve) {
      setTimeout(resolve, 620);
    });

    Promise.all([fetchPromise, minWaitPromise])
      .then(function (results) {
        const html = results[0];
        const newDoc = new DOMParser().parseFromString(html, 'text/html');

        if (pushHistory) {
          history.pushState({ url: targetUrl.href, label: label }, '', targetUrl.href);
        }

        document.title = newDoc.title;

        return syncStylesheets(newDoc, targetUrl).then(function () {
          // Swap header, main, and footer
          const oldHeader = document.querySelector('header.site-header');
          const newHeader = newDoc.querySelector('header.site-header');
          if (oldHeader && newHeader) {
            oldHeader.replaceWith(newHeader);
          }

          const oldMain = document.querySelector('main');
          const newMain = newDoc.querySelector('main');
          if (oldMain && newMain) {
            oldMain.replaceWith(newMain);
          }

          const oldFooter = document.querySelector('footer');
          const newFooter = newDoc.querySelector('footer');
          if (oldFooter && newFooter) {
            oldFooter.replaceWith(newFooter);
          }

          // Instant scroll behind the curtain (override html { scroll-behavior: smooth })
          const htmlEl = document.documentElement;
          const prevScrollBehavior = htmlEl.style.scrollBehavior;
          htmlEl.style.scrollBehavior = 'auto';

          if (targetUrl.hash) {
            const hashTarget = document.querySelector(targetUrl.hash);
            if (hashTarget) {
              hashTarget.scrollIntoView({ behavior: 'instant' });
            } else {
              window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            }
          } else {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          }

          // Flush layout so instant scroll completes while hidden behind the curtain
          htmlEl.offsetHeight;
          htmlEl.style.scrollBehavior = prevScrollBehavior;

          reinitPageFeatures();
          runPageScripts(newDoc, targetUrl);

          // Offset incoming content for smooth settle
          document.documentElement.classList.add('pt-incoming');
          curtain.getBoundingClientRect();

          // 3. Fade out label and lift curtain off the top
          const isMobile = window.innerWidth <= 768;
          const breathDelay = isMobile ? 120 : 0;
          const exitDuration = isMobile ? 960 : 680;

          setTimeout(function () {
            requestAnimationFrame(function () {
              requestAnimationFrame(function () {
                labelEl.classList.remove('is-visible');
                labelEl.classList.add('is-fading');
                curtain.classList.remove('is-entering');
                curtain.classList.add('is-exiting');
                document.documentElement.classList.add('pt-incoming-active');

                setTimeout(function () {
                  curtain.remove();
                  document.documentElement.classList.remove('pt-incoming', 'pt-incoming-active');
                  isTransitioning = false;
                }, exitDuration);
              });
            });
          }, breathDelay);
        });
      })
      .catch(function () {
        clearTimeout(labelTimer);
        window.location.href = targetUrl.href;
      });
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }

    const link = e.target.closest('a[href]');
    if (!link) return;

    const rawHref = link.getAttribute('href');
    if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:') || rawHref.startsWith('javascript:')) {
      return;
    }
    if (link.target === '_blank' || link.hasAttribute('download')) {
      return;
    }

    let targetUrl;
    try {
      targetUrl = new URL(link.href, window.location.href);
    } catch (err) {
      return;
    }

    if (targetUrl.origin !== window.location.origin) return;
    if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) {
      return;
    }

    e.preventDefault();
    const label = getPageLabel(targetUrl, link);
    navigateWithCurtain(targetUrl, label, true);
  });

  window.addEventListener('popstate', function () {
    const targetUrl = new URL(window.location.href);
    const label = getPageLabel(targetUrl, null);
    navigateWithCurtain(targetUrl, label, false);
  });
})();


/**
 * 6. Dennis Snellenberg Style Work Hover Reel & 3-Speed Lerp Cursor
 */
function initWorkHoverReel() {
  if (window._dsWorkReelAbort) {
    window._dsWorkReelAbort.abort();
    window._dsWorkReelAbort = null;
  }

  const list = document.querySelector('.ds-work-list');
  const root = document.querySelector('.ds-float-cursor-root');
  if (!list || !root) return;

  const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1025px)').matches;
  if (!isDesktopPointer) return;

  const preview = root.querySelector('.ds-float-preview');
  const reel = root.querySelector('.ds-float-reel');
  const btn = root.querySelector('.ds-float-btn');
  const label = root.querySelector('.ds-float-btn-label');
  const rows = Array.from(list.querySelectorAll('.ds-work-row'));

  if (!preview || !reel || !btn || !label || !rows.length) return;

  const controller = new AbortController();
  const signal = controller.signal;
  window._dsWorkReelAbort = controller;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let px = targetX, py = targetY;
  let bx = targetX, by = targetY;
  let lx = targetX, ly = targetY;
  let rafId = null;
  let isActive = false;

  function applyTransforms() {
    preview.style.transform = 'translate3d(' + px.toFixed(2) + 'px, ' + py.toFixed(2) + 'px, 0) translate(-50%, -52%)';
    btn.style.transform = 'translate3d(' + bx.toFixed(2) + 'px, ' + by.toFixed(2) + 'px, 0) translate(-50%, -52%)';
    label.style.transform = 'translate3d(' + lx.toFixed(2) + 'px, ' + ly.toFixed(2) + 'px, 0) translate(-50%, -52%)';
  }

  function tick() {
    px += (targetX - px) / 12;
    py += (targetY - py) / 12;
    bx += (targetX - bx) / 7;
    by += (targetY - by) / 7;
    lx += (targetX - lx) / 5.5;
    ly += (targetY - ly) / 5.5;

    applyTransforms();

    const dist = Math.abs(targetX - px) + Math.abs(targetY - py);
    if (isActive || dist > 0.25) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function startTicker() {
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }

  list.addEventListener('mouseenter', function (e) {
    targetX = e.clientX;
    targetY = e.clientY;
    if (!isActive) {
      px = bx = lx = targetX;
      py = by = ly = targetY;
      applyTransforms();
    }
    isActive = true;
    root.classList.add('is-active');
    startTicker();
  }, { signal: signal });

  list.addEventListener('mouseleave', function () {
    isActive = false;
    root.classList.remove('is-active');
  }, { signal: signal });

  window.addEventListener('mousemove', function (e) {
    targetX = e.clientX;
    targetY = e.clientY;
    if (isActive) {
      startTicker();
    }
  }, { passive: true, signal: signal });

  const totalSlides = rows.length;
  rows.forEach(function (row) {
    row.addEventListener('mouseenter', function () {
      const idx = parseInt(row.getAttribute('data-work-index') || '0', 10);
      const pct = -(idx * (100 / totalSlides));
      reel.style.transform = 'translate3d(0, ' + pct + '%, 0)';
    }, { signal: signal });

    row.addEventListener('click', function () {
      isActive = false;
      root.classList.remove('is-active');
    }, { signal: signal });
  });

  window.addEventListener('scroll', function () {
    if (!isActive) return;
    const rect = list.getBoundingClientRect();
    if (targetY < rect.top || targetY > rect.bottom || targetX < rect.left || targetX > rect.right) {
      isActive = false;
      root.classList.remove('is-active');
    }
  }, { passive: true, signal: signal });

  signal.addEventListener('abort', function () {
    if (rafId) cancelAnimationFrame(rafId);
  });
}


/**
 * 7. Smart Hide-on-Scroll-Down / Show-on-Scroll-Up Header
 */
function initHeaderScrollHide() {
  if (window._headerScrollAbort) {
    window._headerScrollAbort.abort();
    window._headerScrollAbort = null;
  }

  const header = document.querySelector('.site-header');
  if (!header) return;

  const controller = new AbortController();
  window._headerScrollAbort = controller;

  let lastScrollY = window.scrollY || 0;
  let ticking = false;

  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      const currentY = window.scrollY || 0;
      const navLocked = document.body.classList.contains('nav-locked');

      if (navLocked || currentY <= 80) {
        header.classList.remove('is-hidden');
      } else if (currentY > lastScrollY + 6) {
        header.classList.add('is-hidden');
      } else if (currentY < lastScrollY - 6) {
        header.classList.remove('is-hidden');
      }

      lastScrollY = currentY;
      ticking = false;
    });
  }, { passive: true, signal: controller.signal });
}


/**
 * 8. Scroll-Linked Rise Animation for Footer "UTKARSH" Wordmark
 */
function initFooterUtkarshScroll() {
  if (window._footerUtkarshAbort) {
    window._footerUtkarshAbort.abort();
    window._footerUtkarshAbort = null;
  }

  const footer = document.querySelector('.site-footer');
  const wordmark = document.querySelector('.footer-giant-utkarsh');
  if (!footer || !wordmark) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    wordmark.style.transform = 'translate3d(-50%, 0%, 0)';
    return;
  }

  const controller = new AbortController();
  window._footerUtkarshAbort = controller;

  let ticking = false;
  function update() {
    ticking = false;
    const rect = footer.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    // Start rising once the cityscape enters view and continue smoothly all the way to the bottom
    const raw = (vh - rect.top - vh * 0.18) / Math.max(1, vh * 0.82);
    const p = Math.max(0, Math.min(1, raw));
    const maxTravel = window.innerWidth <= 640 ? 320 : (window.innerWidth <= 1024 ? 260 : 240);
    const offsetY = (1 - p) * maxTravel;
    wordmark.style.transform = 'translate3d(-50%, ' + offsetY.toFixed(2) + '%, 0)';
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  update();
  window.addEventListener('scroll', onScroll, { passive: true, signal: controller.signal });
  window.addEventListener('resize', onScroll, { passive: true, signal: controller.signal });
}

/* ================================================
   BEE HIVE DESIGN STUDIO – New Design JS v2.0
   Vanilla JS – No jQuery dependency
   ================================================ */

(function () {
  'use strict';

  /* ── PRELOADER ─────────────────────────────── */
  const preloader = document.getElementById('nd-preloader');

  window.addEventListener('load', function () {
    if (preloader) {
      setTimeout(function () { preloader.classList.add('loaded'); }, 1700);
    }
  });

  /* ── HEADER SCROLL ─────────────────────────── */
  const header    = document.getElementById('nd-header');
  const backTop   = document.getElementById('nd-back-top');

  function onScroll() {
    const y = window.scrollY;
    if (header && !header.classList.contains('solid')) {
      header.classList.toggle('scrolled', y > 50);
    }
    if (backTop) {
      backTop.classList.toggle('visible', y > 400);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  if (backTop) {
    backTop.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── MOBILE MENU ───────────────────────────── */
  const menuBtn   = document.getElementById('nd-menu-btn');
  const mobileNav = document.getElementById('nd-mobile-nav');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      const isOpen = mobileNav.classList.contains('open');
      menuBtn.classList.toggle('open', !isOpen);
      mobileNav.classList.toggle('open', !isOpen);
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuBtn.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── HERO SLIDER ───────────────────────────── */
  const heroSlides  = document.querySelectorAll('.nd-hero-slide');
  const heroDots    = document.querySelectorAll('.nd-hero-dot');
  let heroIndex     = 0;
  let heroTimer;

  function goToHeroSlide(i) {
    heroSlides[heroIndex].classList.remove('active');
    if (heroDots[heroIndex]) heroDots[heroIndex].classList.remove('active');
    heroIndex = (i + heroSlides.length) % heroSlides.length;
    heroSlides[heroIndex].classList.add('active');
    if (heroDots[heroIndex]) heroDots[heroIndex].classList.add('active');
  }

  function startHero() {
    heroTimer = setInterval(function () { goToHeroSlide(heroIndex + 1); }, 6500);
  }

  if (heroSlides.length > 1) {
    startHero();
    heroDots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        clearInterval(heroTimer);
        goToHeroSlide(i);
        startHero();
      });
    });
  }

  /* ── STAT COUNTERS ─────────────────────────── */
  function animateCount(el, target, duration) {
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * ease);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ── INTERSECTION OBSERVER ─────────────────── */
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      // Reveal animation
      if (
        entry.target.classList.contains('nd-reveal') ||
        entry.target.classList.contains('nd-reveal-left') ||
        entry.target.classList.contains('nd-reveal-right')
      ) {
        entry.target.classList.add('nd-visible');
        revealObserver.unobserve(entry.target);
      }

      // Counter
      if (entry.target.classList.contains('nd-stat-num')) {
        const target = parseInt(entry.target.dataset.target, 10);
        animateCount(entry.target, target, 1600);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  document.querySelectorAll('.nd-reveal, .nd-reveal-left, .nd-reveal-right, .nd-stat-num').forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ── TESTIMONIAL SLIDER ────────────────────── */
  const testSlides  = document.querySelectorAll('.nd-testimonial-slide');
  const testDots    = document.querySelectorAll('.nd-testimonial-dot');
  const testPrev    = document.querySelector('.nd-testimonial-btn.prev');
  const testNext    = document.querySelector('.nd-testimonial-btn.next');
  let testIdx       = 0;

  function goToTestimonial(i) {
    testSlides[testIdx].classList.remove('active');
    if (testDots[testIdx]) testDots[testIdx].classList.remove('active');
    testIdx = (i + testSlides.length) % testSlides.length;
    testSlides[testIdx].classList.add('active');
    if (testDots[testIdx]) testDots[testIdx].classList.add('active');
  }

  if (testSlides.length > 0) {
    if (testPrev) testPrev.addEventListener('click', function () { goToTestimonial(testIdx - 1); });
    if (testNext) testNext.addEventListener('click', function () { goToTestimonial(testIdx + 1); });
    testDots.forEach(function (dot, i) { dot.addEventListener('click', function () { goToTestimonial(i); }); });
    setInterval(function () { goToTestimonial(testIdx + 1); }, 7000);
  }

  /* ── GALLERY MODAL ─────────────────────────── */
  const galleryModal = document.getElementById('nd-gallery-modal');
  const modalImg     = document.getElementById('nd-modal-img');
  const modalCounter = document.querySelector('.nd-modal-counter');
  const modalClose   = document.querySelector('.nd-modal-close');
  const modalPrev    = document.querySelector('.nd-modal-nav.prev');
  const modalNext    = document.querySelector('.nd-modal-nav.next');

  let galleryImages  = [];
  let galleryIdx     = 0;

  function openModal(images, index) {
    galleryImages = images;
    galleryIdx    = index;
    showModalImg();
    if (galleryModal) { galleryModal.classList.add('open'); document.body.style.overflow = 'hidden'; }
  }

  function closeModal() {
    if (galleryModal) { galleryModal.classList.remove('open'); document.body.style.overflow = ''; }
  }

  function showModalImg() {
    if (modalImg) modalImg.src = galleryImages[galleryIdx];
    if (modalCounter) modalCounter.textContent = (galleryIdx + 1) + ' / ' + galleryImages.length;
  }

  function prevImg() { galleryIdx = (galleryIdx - 1 + galleryImages.length) % galleryImages.length; showModalImg(); }
  function nextImg() { galleryIdx = (galleryIdx + 1) % galleryImages.length; showModalImg(); }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalPrev)  modalPrev.addEventListener('click', prevImg);
  if (modalNext)  modalNext.addEventListener('click', nextImg);

  if (galleryModal) {
    galleryModal.addEventListener('click', function (e) { if (e.target === galleryModal) closeModal(); });
  }

  document.addEventListener('keydown', function (e) {
    if (!galleryModal || !galleryModal.classList.contains('open')) return;
    if (e.key === 'ArrowLeft')  prevImg();
    if (e.key === 'ArrowRight') nextImg();
    if (e.key === 'Escape')     closeModal();
  });

  function initGallery() {
    const items = document.querySelectorAll('.nd-gallery-item');
    if (!items.length) return;

    const images = Array.from(items).map(function (item) {
      return item.dataset.src || (item.querySelector('img') ? item.querySelector('img').src : '');
    }).filter(Boolean);

    items.forEach(function (item, i) {
      item.addEventListener('click', function () { openModal(images, i); });
    });
  }

  initGallery();

  /* Backward-compat shim for legacy onclick="openImgModal(...)" */
  window.openImgModal = function (src) {
    const items  = document.querySelectorAll('.nd-gallery-item');
    const images = items.length
      ? Array.from(items).map(function (i) { return i.dataset.src || (i.querySelector('img') ? i.querySelector('img').src : ''); }).filter(Boolean)
      : [src];
    const idx = images.indexOf(src);
    openModal(images, idx >= 0 ? idx : 0);
  };

  /* ── SMOOTH SCROLL FOR ANCHOR LINKS ─────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = 80;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      }
    });
  });

  /* ── ACTIVE NAV LINK ────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nd-main-nav a[href^="#"]');

  if (sections.length && navLinks.length) {
    window.addEventListener('scroll', function () {
      let current = '';
      sections.forEach(function (s) { if (window.scrollY >= s.offsetTop - 110) current = s.id; });
      navLinks.forEach(function (l) { l.classList.toggle('nd-active', l.getAttribute('href') === '#' + current); });
    }, { passive: true });
  }

  /* ── RADIO CARD SELECTION (Renovation Form) ─── */
  document.querySelectorAll('.nd-radio-card').forEach(function (card) {
    const radio = card.querySelector('input[type="radio"]');
    if (!radio) return;

    card.addEventListener('click', function () {
      const name = radio.name;
      document.querySelectorAll('.nd-radio-card').forEach(function (c) {
        const r = c.querySelector('input[type="radio"]');
        if (r && r.name === name) c.classList.remove('selected');
      });
      card.classList.add('selected');
      radio.checked = true;
    });
  });

  /* ── DUPLEX TICKER (ensure seamless loop) ────── */
  const ticker = document.querySelector('.nd-ticker');
  if (ticker) {
    const items  = ticker.children;
    const count  = items.length;
    // Clone all items for seamless loop
    for (let i = 0; i < count; i++) {
      ticker.appendChild(items[i].cloneNode(true));
    }
  }

})();

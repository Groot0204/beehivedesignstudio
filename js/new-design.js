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

  /* ── BLUR-UP PLACEHOLDER OBSERVER ─────────── */
  function initBlurUp() {
    const images = document.querySelectorAll('img.nd-blur-up');
    images.forEach(function (img) {
      if (img.complete && img.naturalWidth > 0) {
        img.classList.add('loaded');
      } else {
        img.addEventListener('load', function () {
          img.classList.add('loaded');
        }, { once: true });
        img.addEventListener('error', function () {
          img.classList.add('loaded');
        }, { once: true });
      }
    });
  }

  initBlurUp();

  /* ── INSTANT RENOVATION COST CALCULATOR ───── */
  function initEstimatorCalculator() {
    const calcRoot = document.getElementById('nd-renovation-calculator');
    if (!calcRoot) return;

    // Rates config per sqft in INR
    const RATES = {
      'Residential': {
        essential: { min: 1400, max: 1800, name: 'Essential Elegance', rateLabel: '₹1,400 – ₹1,800 / sqft' },
        premium:   { min: 2100, max: 2800, name: 'Signature Luxury',   rateLabel: '₹2,100 – ₹2,800 / sqft' },
        luxury:    { min: 3400, max: 4800, name: 'Bespoke Masterpiece', rateLabel: '₹3,400 – ₹4,800 / sqft' }
      },
      'Office & Corporate': {
        essential: { min: 1500, max: 1900, name: 'Modern Functional', rateLabel: '₹1,500 – ₹1,900 / sqft' },
        premium:   { min: 2300, max: 3000, name: 'Executive Corporate', rateLabel: '₹2,300 – ₹3,000 / sqft' },
        luxury:    { min: 3600, max: 4900, name: 'Flagship Headquarters', rateLabel: '₹3,600 – ₹4,900 / sqft' }
      },
      'Restaurant & Cafe': {
        essential: { min: 1700, max: 2100, name: 'Boutique Minimal', rateLabel: '₹1,700 – ₹2,100 / sqft' },
        premium:   { min: 2500, max: 3300, name: 'Experiential Dining', rateLabel: '₹2,500 – ₹3,300 / sqft' },
        luxury:    { min: 3800, max: 5200, name: 'Ultra-Luxury Hospitality', rateLabel: '₹3,800 – ₹5,200 / sqft' }
      },
      'Retail & Healthcare': {
        essential: { min: 1600, max: 2000, name: 'Clinical Elegance', rateLabel: '₹1,600 – ₹2,000 / sqft' },
        premium:   { min: 2400, max: 3100, name: 'High-Street Luxury', rateLabel: '₹2,400 – ₹3,100 / sqft' },
        luxury:    { min: 3600, max: 4800, name: 'Flagship Experience', rateLabel: '₹3,600 – ₹4,800 / sqft' }
      },
      '3D Visualisation': {
        essential: { min: 250, max: 350, name: 'Standard Renders', rateLabel: '₹250 – ₹350 / sqft' },
        premium:   { min: 450, max: 650, name: 'Photorealistic VR', rateLabel: '₹450 – ₹650 / sqft' },
        luxury:    { min: 800, max: 1200, name: 'Cinematic 3D Animation', rateLabel: '₹800 – ₹1,200 / sqft' }
      }
    };

    const SCOPE_WEIGHTS = {
      woodwork:   0.35,
      civil:      0.15,
      ceiling:    0.15,
      flooring:   0.15,
      bath:       0.10,
      automation: 0.05,
      styling:    0.05
    };

    let propertyType   = 'Residential';
    let area           = 1200;
    let tier           = 'premium';
    const selectedScopes = new Set(['woodwork', 'civil', 'ceiling', 'flooring', 'bath', 'automation', 'styling']);

    const rangeSlider = document.getElementById('nd-calc-range');
    const numInput    = document.getElementById('nd-calc-num');
    const displayVal  = document.getElementById('nd-slider-display-val');
    const presetBtns  = document.querySelectorAll('.nd-preset-btn');
    const propCards   = document.querySelectorAll('.nd-radio-card');
    const tierCards   = document.querySelectorAll('.nd-tier-card');
    const scopeCards  = document.querySelectorAll('.nd-scope-card');

    const hudRange    = document.getElementById('nd-hud-range');
    const hudExact    = document.getElementById('nd-hud-exact');
    const hudRate     = document.getElementById('nd-hud-rate');
    const hudDuration = document.getElementById('nd-hud-duration');
    const barWoodwork = document.querySelector('.nd-bar-woodwork');
    const barCivil    = document.querySelector('.nd-bar-civil');
    const barCeiling  = document.querySelector('.nd-bar-ceiling');
    const barFinishes = document.querySelector('.nd-bar-finishes');
    const whatsappBtn = document.getElementById('nd-calc-whatsapp-btn');

    const hiddenEstimate = document.getElementById('calc-hidden-estimate');
    const hiddenTier     = document.getElementById('calc-hidden-tier');
    const hiddenScopes   = document.getElementById('calc-hidden-scopes');
    const hiddenDuration = document.getElementById('calc-hidden-duration');

    function formatLakhs(num) {
      if (num >= 10000000) {
        return '₹' + (num / 10000000).toFixed(2) + ' Cr';
      }
      if (num >= 100000) {
        return '₹' + (num / 100000).toFixed(1) + ' Lakhs';
      }
      return '₹' + num.toLocaleString('en-IN');
    }

    function calculate() {
      const typeRates = RATES[propertyType] || RATES['Residential'];
      const tierRate  = typeRates[tier] || typeRates['premium'];

      let scopeMultiplier = 0;
      selectedScopes.forEach(function (s) {
        scopeMultiplier += (SCOPE_WEIGHTS[s] || 0);
      });
      scopeMultiplier = Math.max(0.30, scopeMultiplier);

      const minCost = Math.round(area * tierRate.min * scopeMultiplier);
      const maxCost = Math.round(area * tierRate.max * scopeMultiplier);
      const avgRate = Math.round(((minCost + maxCost) / 2) / area);

      let duration = '60 – 75 Working Days';
      if (area < 800)       duration = '45 – 60 Working Days';
      else if (area < 1500) duration = '60 – 75 Working Days';
      else if (area < 2500) duration = '75 – 90 Working Days';
      else                  duration = '90 – 120 Working Days';

      if (hudRange) {
        hudRange.textContent = formatLakhs(minCost) + ' – ' + formatLakhs(maxCost);
      }
      if (hudExact) {
        hudExact.textContent = 'Approx. ₹' + minCost.toLocaleString('en-IN') + ' to ₹' + maxCost.toLocaleString('en-IN');
      }
      if (hudRate) {
        hudRate.textContent = '₹' + avgRate.toLocaleString('en-IN') + ' / sqft';
      }
      if (hudDuration) {
        hudDuration.textContent = duration;
      }

      const woodworkPct = selectedScopes.has('woodwork') ? 40 : 0;
      const civilPct    = selectedScopes.has('civil') || selectedScopes.has('flooring') ? 25 : 0;
      const ceilingPct  = selectedScopes.has('ceiling') || selectedScopes.has('automation') ? 18 : 0;
      const finishesPct = selectedScopes.has('styling') || selectedScopes.has('bath') ? 17 : 0;
      const totalPct    = Math.max(1, woodworkPct + civilPct + ceilingPct + finishesPct);

      if (barWoodwork) barWoodwork.style.width = ((woodworkPct / totalPct) * 100) + '%';
      if (barCivil)    barCivil.style.width    = ((civilPct / totalPct) * 100) + '%';
      if (barCeiling)  barCeiling.style.width  = ((ceilingPct / totalPct) * 100) + '%';
      if (barFinishes) barFinishes.style.width = ((finishesPct / totalPct) * 100) + '%';

      if (whatsappBtn) {
        const scopesList = Array.from(selectedScopes).join(', ');
        const waMsg = encodeURIComponent(
          'Hi Bee Hive Design Studio! I just used your Instant Renovation Cost Estimator for my ' + propertyType +
          ' space (' + area + ' sqft, ' + tierRate.name + ' tier).\n' +
          'Estimated Investment: ' + formatLakhs(minCost) + ' – ' + formatLakhs(maxCost) +
          '\nSelected Scope: ' + scopesList +
          '\nTimeline: ' + duration +
          '\nI would like to schedule a site consultation.'
        );
        whatsappBtn.href = 'https://wa.me/9102249691149?text=' + waMsg;
      }

      if (hiddenEstimate) hiddenEstimate.value = formatLakhs(minCost) + ' – ' + formatLakhs(maxCost);
      if (hiddenTier)     hiddenTier.value     = tierRate.name;
      if (hiddenScopes)   hiddenScopes.value   = Array.from(selectedScopes).join(', ');
      if (hiddenDuration) hiddenDuration.value = duration;
    }

    function setArea(val) {
      area = Math.max(100, Math.min(10000, parseInt(val, 10) || 1200));
      if (rangeSlider) rangeSlider.value = area;
      if (numInput)    numInput.value    = area;
      if (displayVal)  displayVal.textContent = area.toLocaleString('en-IN');
      presetBtns.forEach(function (btn) {
        btn.classList.toggle('active', parseInt(btn.dataset.area, 10) === area);
      });
      calculate();
    }

    if (rangeSlider) {
      rangeSlider.addEventListener('input', function () { setArea(this.value); });
    }
    if (numInput) {
      numInput.addEventListener('input', function () { setArea(this.value); });
    }
    presetBtns.forEach(function (btn) {
      btn.addEventListener('click', function () { setArea(this.dataset.area); });
    });

    propCards.forEach(function (card) {
      const radio = card.querySelector('input[type="radio"]');
      card.addEventListener('click', function () {
        if (radio) propertyType = radio.value;
        updateTierCards();
        calculate();
      });
    });

    function updateTierCards() {
      const typeRates = RATES[propertyType] || RATES['Residential'];
      tierCards.forEach(function (card) {
        const t = card.dataset.tier;
        const rateInfo = typeRates[t];
        if (rateInfo) {
          const rateEl = card.querySelector('.nd-tier-rate');
          if (rateEl) rateEl.textContent = rateInfo.rateLabel;
        }
      });
    }

    tierCards.forEach(function (card) {
      card.addEventListener('click', function () {
        tierCards.forEach(function (c) { c.classList.remove('selected'); });
        card.classList.add('selected');
        tier = card.dataset.tier || 'premium';
        calculate();
      });
    });

    scopeCards.forEach(function (card) {
      card.addEventListener('click', function () {
        const s = card.dataset.scope;
        if (!s) return;
        if (selectedScopes.has(s)) {
          if (selectedScopes.size > 1) {
            selectedScopes.delete(s);
            card.classList.remove('selected');
          }
        } else {
          selectedScopes.add(s);
          card.classList.add('selected');
        }
        calculate();
      });
    });

    updateTierCards();
    setArea(1200);
  }

  initEstimatorCalculator();

})();

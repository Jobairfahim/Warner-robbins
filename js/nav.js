/* nav.js — injects shared nav + footer, handles mobile menu & FAQ toggles */
(function () {
  /* ─── NAV HTML ─── */
  const navHTML = `
  <nav class="navbar" role="navigation" aria-label="Main navigation">
    <div class="container nav-inner">
      <a href="../index.html" class="nav-logo" aria-label="Warner Robins Locksmith Home">
        <img src="../assets/images/logo.webp" alt="Warner Robins Locksmith Logo" style="height: 48px; width: auto; max-width: 100%;">
      </a>
      <ul class="nav-links" role="list">
        <li><a href="../index.html">Home</a></li>
        <li class="dropdown">
          <button aria-haspopup="true" aria-expanded="false">
            Services <span class="chevron" aria-hidden="true">▾</span>
          </button>
          <ul class="dropdown-menu" role="list">
            <li><a href="automotive.html">Automotive Locksmith</a></li>
            <li><a href="residential.html">Residential Locksmith</a></li>
            <li><a href="commercial.html">Commercial Locksmith</a></li>
            <li><a href="emergency.html">Emergency Locksmith</a></li>
          </ul>
        </li>
        <li><a href="about.html">About</a></li>
        <li><a href="faq.html">FAQ</a></li>
        <li><a href="reviews.html">Reviews</a></li>
        <li><a href="contact.html">Contact Us</a></li>
      </ul>
      <div class="nav-cta">
        <a href="tel:4786548408" class="nav-phone">📞 (478) 654-8408</a>
      </div>
      <button class="hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
  <div class="mobile-nav" id="mobile-nav" role="dialog" aria-label="Mobile menu">
    <a href="../index.html">Home</a>
    <button class="m-services-toggle" aria-expanded="false">Services ▾</button>
    <div class="m-sub" role="list">
      <a href="automotive.html">Automotive Locksmith</a>
      <a href="residential.html">Residential Locksmith</a>
      <a href="commercial.html">Commercial Locksmith</a>
      <a href="emergency.html">Emergency Locksmith</a>
    </div>
    <a href="about.html">About</a>
    <a href="faq.html">FAQ</a>
    <a href="reviews.html">Reviews</a>
    <a href="contact.html">Contact Us</a>
    <hr>
    <a href="tel:4786548408" class="nav-phone">📞 (478) 654-8408 — Call Now</a>
  </div>`;

  /* ─── FOOTER HTML ─── */
  const footerHTML = `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <img src="../assets/images/logo.webp" alt="Warner Robins Locksmith Logo" style="height: 56px; width: auto; max-width: 100%; margin-bottom: 12px; filter: brightness(0) invert(1);">
          <p>Mobile locksmith service throughout Warner Robins and nearby areas. Automotive, residential, commercial, and emergency lock problems handled directly at your location.</p>
        </div>
        <div class="footer-col">
          <h5>Services</h5>
          <ul>
            <li><a href="automotive.html">Automotive Locksmith</a></li>
            <li><a href="residential.html">Residential Locksmith</a></li>
            <li><a href="commercial.html">Commercial Locksmith</a></li>
            <li><a href="emergency.html">Emergency Locksmith</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Contact</h5>
          <div class="footer-contact-item"><span class="ico">📞</span><span><a href="tel:4786548408">(478) 654-8408</a></span></div>
          <div class="footer-contact-item"><span class="ico">📍</span><span>2203 Watson Blvd, Unit F<br>Warner Robins, GA 31093</span></div>
          <div class="footer-contact-item"><span class="ico">🌐</span><span><a href="https://warnerrobinslocksmiths.com" target="_blank" rel="noopener">warnerrobinslocksmiths.com</a></span></div>
          <br>
          <h5>Areas Served</h5>
          <ul>
            <li><a href="#">Warner Robins</a></li>
            <li><a href="#">Perry &amp; Byron</a></li>
            <li><a href="#">Centerville &amp; Bonaire</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2025 Warner Robins Locksmith. All rights reserved.</span>
        <span>Licensed Mobile Locksmith · Warner Robins, GA</span>
      </div>
    </div>
  </footer>`;

  /* ─── INJECT ─── */
  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  /* ─── FLOATING CALL BUTTON ─── */
  document.body.insertAdjacentHTML('beforeend', `
    <a href="tel:4786548408" class="float-call" aria-label="Call Warner Robins Locksmith now">
      <span class="float-call__icon" aria-hidden="true">📞</span>
      <span class="float-call__text">Call Now</span>
    </a>
  `);

  /* ─── ACTIVE LINK ─── */
  const path = location.pathname.split('/').pop();
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    if (a.getAttribute('href') === path || (path === '' && a.getAttribute('href') === '../index.html')) {
      a.classList.add('active');
    }
  });

  /* ─── HAMBURGER ─── */
  const ham = document.querySelector('.hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  ham.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    ham.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  /* ─── MOBILE SERVICES TOGGLE ─── */
  const mServicesBtn = document.querySelector('.m-services-toggle');
  const mSub = document.querySelector('.m-sub');
  if (mServicesBtn) {
    mServicesBtn.addEventListener('click', () => {
      const open = mSub.classList.toggle('open');
      mServicesBtn.setAttribute('aria-expanded', open);
    });
  }

  /* ─── SCROLL REVEAL ─── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ─── DROPDOWN ARIA ─── */
  document.querySelectorAll('.dropdown > button').forEach(btn => {
    btn.addEventListener('mouseenter', () => btn.setAttribute('aria-expanded', 'true'));
    btn.closest('.dropdown').addEventListener('mouseleave', () => btn.setAttribute('aria-expanded', 'false'));
  });
})();
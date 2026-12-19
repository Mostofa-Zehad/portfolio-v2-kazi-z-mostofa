/* ============================================================
   portfolio.js — Kazi Zehad Mostofa Portfolio
   Minimal vanilla JS: fade-in, nav highlighting, mobile menu
   ============================================================ */

(function () {
  'use strict';

  /* ── 1. Scroll-based fade-in via IntersectionObserver ─── */
  const fadeEls = document.querySelectorAll('.fade-in');

  if (fadeEls.length > 0) {
    const fadeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    fadeEls.forEach(function (el) {
      fadeObserver.observe(el);
    });
  }

  /* ── 2. Navbar active section highlighting ─────────────── */
  /* Scroll-position based (not IntersectionObserver threshold-based):
     sections here can be very tall (e.g. Research), so a percentage
     threshold of the section's own height is unreliable. Instead, track
     which section's top has most recently crossed a fixed line near the
     top of the viewport. */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#navbar .nav-links a, #nav-mobile a');

  if (sections.length > 0 && navLinks.length > 0) {
    var sectionList = Array.prototype.slice.call(sections);
    var activeLine = 140; // px from top of viewport

    function setActiveLink(id) {
      navLinks.forEach(function (link) {
        var href = link.getAttribute('href');
        var isMatch = href === '#' + id || href.indexOf('#' + id) === href.length - ('#' + id).length;
        link.classList.toggle('active', isMatch);
      });
    }

    function updateActiveSection() {
      var current = sectionList[0];
      for (var i = 0; i < sectionList.length; i++) {
        if (sectionList[i].getBoundingClientRect().top <= activeLine) {
          current = sectionList[i];
        } else {
          break;
        }
      }
      setActiveLink(current.getAttribute('id'));
    }

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          updateActiveSection();
          ticking = false;
        });
        ticking = true;
      }
    });

    updateActiveSection();
  }

  /* ── 3. Mobile nav toggle ──────────────────────────────── */
  var hamburger = document.getElementById('nav-hamburger');
  var mobileNav = document.getElementById('nav-mobile');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close mobile nav when a link is clicked
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

})();

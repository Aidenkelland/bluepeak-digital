/* ==========================================================================
   BluePeak Digital — Site script
   1. Settings            2. Safe storage       3. Theme
   4. Mobile nav          5. Scroll UI          6. Reveal
   7. Filters             8. FAQ accordion      9. Cookie consent + analytics
   10. Contact form       11. Footer year
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Settings ---------- */
  // Google Analytics 4 measurement ID. Leave empty until you have one
  // (looks like "G-XXXXXXXXXX"). Analytics only ever loads after a visitor
  // clicks "Accept analytics" in the cookie banner.
  var GA_MEASUREMENT_ID = '';
  var CONSENT_KEY = 'bp-consent';
  var CONSENT_VERSION = 1;
  var THEME_KEY = 'bp-theme';

  document.documentElement.classList.remove('no-js');

  /* ---------- 2. Safe storage (some browsers block it) ---------- */
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
    remove: function (k) { try { window.localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  };

  /* ---------- 3. Theme (applied early to avoid a flash) ---------- */
  var root = document.documentElement;
  var savedTheme = store.get(THEME_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    root.setAttribute('data-theme', 'light');
  }

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var themeToggle = document.getElementById('themeToggle');
    function syncThemeLabel() {
      if (!themeToggle) return;
      var isLight = root.getAttribute('data-theme') === 'light';
      themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
      themeToggle.setAttribute('aria-pressed', String(isLight));
    }
    if (themeToggle) {
      syncThemeLabel();
      themeToggle.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        store.set(THEME_KEY, next);
        syncThemeLabel();
      });
    }

    /* ---------- 4. Mobile nav ---------- */
    var header = document.getElementById('siteHeader');
    var navToggle = document.getElementById('navToggle');
    var mainNav = document.getElementById('mainNav');

    function closeNav(returnFocus) {
      if (!header || !header.classList.contains('nav-open')) return;
      header.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
      if (returnFocus) navToggle.focus();
    }

    if (header && navToggle && mainNav) {
      navToggle.addEventListener('click', function () {
        var isOpen = header.classList.toggle('nav-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
        navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        if (isOpen) {
          var first = mainNav.querySelector('a');
          if (first) first.focus();
        }
      });
      mainNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { closeNav(false); });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeNav(true);
        // Keep keyboard focus inside the open mobile menu
        if (e.key === 'Tab' && header.classList.contains('nav-open')) {
          var items = [navToggle].concat(Array.prototype.slice.call(mainNav.querySelectorAll('a')));
          var firstEl = items[0], lastEl = items[items.length - 1];
          if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
          else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
        }
      });
      document.addEventListener('click', function (e) {
        if (header.classList.contains('nav-open') && !header.contains(e.target)) closeNav(false);
      });
    }

    /* ---------- 5. Scroll UI ---------- */
    var backToTop = document.getElementById('backToTop');
    var whatsappFloat = document.getElementById('whatsappFloat');
    function onScroll() {
      var y = window.scrollY;
      if (header && !header.classList.contains('is-solid')) header.classList.toggle('is-scrolled', y > 40);
      if (backToTop) backToTop.classList.toggle('is-visible', y > 700);
      if (whatsappFloat) whatsappFloat.classList.toggle('is-visible', y > 200);
    }
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        var target = document.getElementById('main');
        if (target) target.focus({ preventScroll: true });
      });
    }

    /* ---------- 6. Reveal on scroll ---------- */
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* ---------- 7. Filters (demos page) ---------- */
    document.querySelectorAll('[data-filter-group]').forEach(function (group) {
      var tabs = group.querySelectorAll('.filter-tab');
      var target = document.getElementById(group.getAttribute('data-filter-group'));
      var status = document.getElementById(group.getAttribute('data-filter-status'));
      if (!target) return;
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          tabs.forEach(function (t) { t.setAttribute('aria-pressed', 'false'); });
          tab.setAttribute('aria-pressed', 'true');
          var filter = tab.getAttribute('data-filter');
          var shown = 0;
          target.querySelectorAll('[data-category]').forEach(function (card) {
            var match = filter === 'all' || card.getAttribute('data-category').split(' ').indexOf(filter) !== -1;
            card.hidden = !match;
            if (match) shown++;
          });
          if (status) status.textContent = 'Showing ' + shown + (shown === 1 ? ' demo' : ' demos');
        });
      });
    });

    /* ---------- 8. FAQ accordion ---------- */
    document.querySelectorAll('.accordion-trigger').forEach(function (trigger) {
      var panel = document.getElementById(trigger.getAttribute('aria-controls'));
      if (!panel) return;
      trigger.addEventListener('click', function () {
        var isOpen = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!isOpen));
        panel.hidden = isOpen;
      });
    });

    /* ---------- 9. Cookie consent + analytics ---------- */
    function readConsent() {
      var raw = store.get(CONSENT_KEY);
      if (!raw) return null;
      try {
        var c = JSON.parse(raw);
        return c && c.v === CONSENT_VERSION ? c : null;
      } catch (e) { return null; }
    }
    function saveConsent(analytics) {
      store.set(CONSENT_KEY, JSON.stringify({ v: CONSENT_VERSION, analytics: !!analytics, date: new Date().toISOString().slice(0, 10) }));
    }

    var analyticsLoaded = false;
    function loadAnalytics() {
      if (analyticsLoaded || !GA_MEASUREMENT_ID) return;
      analyticsLoaded = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
      document.head.appendChild(s);
    }
    function clearAnalyticsCookies() {
      document.cookie.split(';').forEach(function (c) {
        var name = c.split('=')[0].trim();
        if (/^_ga/.test(name) || name === '_gid') {
          var host = location.hostname.replace(/^www\./, '');
          ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
            document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
          });
        }
      });
    }
    function track(eventName, params) {
      if (analyticsLoaded && typeof window.gtag === 'function') window.gtag('event', eventName, params || {});
    }
    window.bpTrack = track;

    var banner = document.getElementById('cookieBanner');
    function updateBannerSpace() {
      if (!banner) return;
      if (!banner.hidden) {
        document.body.classList.add('has-cookie-banner');
        document.body.style.setProperty('--banner-h', (banner.offsetHeight + 28) + 'px');
      } else {
        document.body.classList.remove('has-cookie-banner');
      }
    }
    function showBanner() {
      if (!banner) return;
      banner.hidden = false;
      updateBannerSpace();
    }
    function hideBanner() {
      if (!banner) return;
      banner.hidden = true;
      updateBannerSpace();
    }
    function applyChoice(analytics, fromBanner) {
      saveConsent(analytics);
      if (analytics) loadAnalytics();
      else clearAnalyticsCookies();
      hideBanner();
      syncSettingsPage();
      if (fromBanner) {
        var main = document.getElementById('main');
        if (main && document.activeElement && banner && banner.contains(document.activeElement)) main.focus({ preventScroll: true });
      }
    }

    var consent = readConsent();
    if (consent) {
      if (consent.analytics) loadAnalytics();
    } else {
      showBanner();
    }
    window.addEventListener('resize', updateBannerSpace);

    document.querySelectorAll('[data-consent="accept"]').forEach(function (b) { b.addEventListener('click', function () { applyChoice(true, true); }); });
    document.querySelectorAll('[data-consent="reject"]').forEach(function (b) { b.addEventListener('click', function () { applyChoice(false, true); }); });
    document.querySelectorAll('[data-consent="open"]').forEach(function (b) {
      b.addEventListener('click', function () {
        showBanner();
        var first = banner && banner.querySelector('button');
        if (first) first.focus();
      });
    });

    // Cookie settings page controls
    var analyticsToggle = document.getElementById('analyticsToggle');
    var saveSettings = document.getElementById('saveCookieSettings');
    var cookieStatus = document.getElementById('cookieStatus');
    function syncSettingsPage() {
      if (!analyticsToggle) return;
      var c = readConsent();
      analyticsToggle.checked = !!(c && c.analytics);
      if (cookieStatus) {
        cookieStatus.textContent = c
          ? 'Your current choice: analytics ' + (c.analytics ? 'allowed' : 'not allowed') + ' (saved ' + c.date + ').'
          : 'You have not made a choice yet. Analytics stays off until you allow it.';
      }
    }
    if (analyticsToggle && saveSettings) {
      syncSettingsPage();
      saveSettings.addEventListener('click', function () {
        applyChoice(analyticsToggle.checked, false);
        if (cookieStatus) cookieStatus.textContent = 'Saved. Analytics is now ' + (analyticsToggle.checked ? 'allowed' : 'off') + '.';
      });
    }

    // Count WhatsApp clicks (only recorded if analytics was allowed)
    document.querySelectorAll('a[href^="https://api.whatsapp.com/send"]').forEach(function (a) {
      a.addEventListener('click', function () {
        track('whatsapp_click', { link_location: a.getAttribute('data-track') || 'page' });
      });
    });

    // Count call clicks (only recorded if analytics was allowed)
    document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
      a.addEventListener('click', function () {
        track('call_click', { link_location: a.getAttribute('data-track') || 'page' });
      });
    });

    /* ---------- 10. Contact form ---------- */
    var form = document.getElementById('ctaForm');
    if (form) {
      var note = document.getElementById('formNote');
      var submitBtn = form.querySelector('button[type="submit"]');
      var submitText = submitBtn.textContent;
      var serviceSelect = document.getElementById('ctaService');

      // Buttons elsewhere can preselect the service before jumping to the form
      document.querySelectorAll('[data-service]').forEach(function (link) {
        link.addEventListener('click', function () {
          if (serviceSelect) serviceSelect.value = link.getAttribute('data-service');
        });
      });

      var rules = [
        { id: 'ctaName', msg: 'Please enter your name.' },
        { id: 'ctaContact', msg: 'Please enter a WhatsApp number or email address so we can reply.', check: function (v) {
          var digits = v.replace(/[^\d]/g, '');
          return /\S+@\S+\.\S+/.test(v) || digits.length >= 9;
        } },
        { id: 'ctaService', msg: 'Please choose what you need help with.' },
        { id: 'ctaConsent', msg: 'Please tick this box so we may use your details to reply to you.', checkbox: true }
      ];

      function setError(field, msg) {
        var err = document.getElementById(field.id + 'Error');
        if (msg) {
          field.setAttribute('aria-invalid', 'true');
          if (err) err.textContent = msg;
        } else {
          field.removeAttribute('aria-invalid');
          if (err) err.textContent = '';
        }
      }

      function validate() {
        var firstBad = null;
        rules.forEach(function (r) {
          var field = document.getElementById(r.id);
          if (!field) return;
          var ok;
          if (r.checkbox) ok = field.checked;
          else {
            var v = field.value.trim();
            ok = v !== '' && (!r.check || r.check(v));
          }
          setError(field, ok ? '' : r.msg);
          if (!ok && !firstBad) firstBad = field;
        });
        return firstBad;
      }

      rules.forEach(function (r) {
        var field = document.getElementById(r.id);
        if (!field) return;
        field.addEventListener(r.checkbox || field.tagName === 'SELECT' ? 'change' : 'blur', function () {
          if (field.getAttribute('aria-invalid') === 'true') validate();
        });
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        note.classList.remove('is-error');
        note.textContent = '';

        var bad = validate();
        if (bad) {
          note.classList.add('is-error');
          note.textContent = 'Please fix the highlighted fields above.';
          bad.focus();
          return;
        }

        var name = document.getElementById('ctaName').value.trim();
        var firstName = name.split(' ')[0];
        var honeypot = form.querySelector('[name="_gotcha"]').value;
        if (honeypot) {
          note.textContent = 'Thanks, ' + firstName + '. We will reply within 1 business day.';
          form.reset();
          return;
        }

        var data = new FormData(form);
        var contact = document.getElementById('ctaContact').value.trim();
        if (/\S+@\S+\.\S+/.test(contact)) data.append('_replyto', contact);
        data.append('consent_given_at', new Date().toISOString());

        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        fetch(form.action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } })
          .then(function (res) {
            if (!res.ok) throw new Error('Form submission failed');
            note.textContent = 'Thanks, ' + firstName + '. We have your message and will reply within 1 business day.';
            form.reset();
            track('generate_lead', { form: 'contact' });
          })
          .catch(function () {
            note.classList.add('is-error');
            note.textContent = 'Sorry, that did not send. Please WhatsApp us on 066 566 7254 or email hello@bluepeakdigitalhq.com.';
          })
          .then(function () {
            submitBtn.disabled = false;
            submitBtn.textContent = submitText;
          });
      });
    }

    /* ---------- 11. Footer year ---------- */
    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  });
})();

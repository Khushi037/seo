/* ShieldWise Core Interactive Scripts (Navigation & Newsletter Demo) */
(function () {
  'use strict';

  var navToggle = document.getElementById('nav-toggle');
  var primaryNav = document.getElementById('primary-nav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      primaryNav.classList.toggle('is-open', !expanded);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        navToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('is-open');
        navToggle.focus();
      }
    });

    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth < 900 && primaryNav.classList.contains('is-open')) {
          navToggle.setAttribute('aria-expanded', 'false');
          primaryNav.classList.remove('is-open');
        }
      });
    });
  }

  document.querySelectorAll('[data-newsletter-form]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var status = form.querySelector('[data-newsletter-status]');
      if (!input || !status) return;

      var email = input.value.trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      status.classList.remove('hidden', 'is-success', 'is-error');
      if (!valid) {
        input.setAttribute('aria-invalid', 'true');
        status.classList.add('is-error');
        status.textContent = 'Please enter a valid email address.';
        input.focus();
        return;
      }

      input.setAttribute('aria-invalid', 'false');
      status.classList.add('is-success');
      status.textContent =
        'Validation passed for ' +
        email +
        '. Static demo mode: connect a mailing provider (such as Buttondown, Mailchimp, or Netlify Forms) to store subscribers.';
      input.value = '';
    });
  });
})();

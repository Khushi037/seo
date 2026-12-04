/* ShieldWise Accessible Contact Form Validation (Static Site Notice) */
(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return;

  var statusBox = document.getElementById('contact-status');

  function setError(fieldId, message) {
    var field = document.getElementById(fieldId);
    var err = document.getElementById(fieldId + '-error');
    if (field) {
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    if (err) {
      err.textContent = message || '';
    }
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var nameEl = document.getElementById('contact-name');
    var emailEl = document.getElementById('contact-email');
    var topicEl = document.getElementById('contact-topic');
    var messageEl = document.getElementById('contact-message');
    var consentEl = document.getElementById('contact-consent');

    var hasError = false;
    var firstInvalid = null;

    if (!nameEl.value.trim() || nameEl.value.trim().length < 2) {
      setError('contact-name', 'Please enter your full name (at least 2 characters).');
      hasError = true;
      firstInvalid = firstInvalid || nameEl;
    } else {
      setError('contact-name', '');
    }

    var emailVal = emailEl.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setError('contact-email', 'Please enter a valid email address.');
      hasError = true;
      firstInvalid = firstInvalid || emailEl;
    } else {
      setError('contact-email', '');
    }

    if (!topicEl.value) {
      setError('contact-topic', 'Please select a topic.');
      hasError = true;
      firstInvalid = firstInvalid || topicEl;
    } else {
      setError('contact-topic', '');
    }

    if (!messageEl.value.trim() || messageEl.value.trim().length < 15) {
      setError('contact-message', 'Please write a message of at least 15 characters.');
      hasError = true;
      firstInvalid = firstInvalid || messageEl;
    } else {
      setError('contact-message', '');
    }

    if (!consentEl.checked) {
      setError('contact-consent', 'Please acknowledge the Privacy Policy before submitting.');
      hasError = true;
      firstInvalid = firstInvalid || consentEl;
    } else {
      setError('contact-consent', '');
    }

    statusBox.classList.remove('hidden', 'is-success', 'is-error');
    if (hasError) {
      statusBox.classList.add('is-error');
      statusBox.textContent = 'Please correct the highlighted fields before submitting.';
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    statusBox.classList.add('is-success');
    statusBox.textContent =
      'Thank you, ' +
      nameEl.value.trim() +
      '. All fields are valid! Note: Because ShieldWise is a static HTML site, connect a backend endpoint or form service (such as Formspree, Netlify Forms, or Web3Forms) to send messages live.';
    form.reset();
  });
})();

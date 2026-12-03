// Signup form for the Versalo landing page.
// Plain JavaScript in its own file: the page's Content-Security-Policy allows
// scripts from 'self' only, so no inline script is needed.
(function () {
  'use strict';

  // Something@domain.tld: no spaces, one @, domain labels separated by single
  // dots (no "a@b..com", no trailing dot), top-level part at least 2 characters.
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;

  var form = document.getElementById('signup-form');
  var success = document.getElementById('signup-success');
  if (!form || !success) return;

  var nameInput = form.elements.namedItem('name');
  var emailInput = form.elements.namedItem('email');
  var submitted = false;

  function validateName(value) {
    if (value.trim() === '') return 'Please enter your name.';
    return '';
  }

  function validateEmail(value) {
    var email = value.trim();
    if (email === '') return 'Please enter your email.';
    if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
      return 'Please enter a valid email, like name@example.com.';
    }
    return '';
  }

  // Shows or clears the message next to the field. textContent only:
  // nothing the visitor types is ever written into the page as HTML.
  function showError(input, message) {
    var errorEl = document.getElementById(input.id + '-error');
    if (errorEl) errorEl.textContent = message;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
    return message === '';
  }

  function checkField(input) {
    var message = input === nameInput ? validateName(input.value) : validateEmail(input.value);
    return showError(input, message);
  }

  // Once a field shows an error, re-check it as the visitor types.
  [nameInput, emailInput].forEach(function (input) {
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') checkField(input);
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (submitted) return;

    var nameOk = checkField(nameInput);
    var emailOk = checkField(emailInput);
    if (!nameOk || !emailOk) {
      (nameOk ? emailInput : nameInput).focus();
      return;
    }

    submitted = true;
    form.hidden = true;
    success.hidden = false;
    success.focus();

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({event: "generate_lead", plan: "starter"});
  });

  // The button ships disabled so the form cannot be sent without this script.
  var submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = false;
})();

/* Nexa Apparel Company — site interactions */
(function () {
  'use strict';

  // Mobile menu toggle
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && !e.target.parentElement.classList.contains('hascaret')) {
        menu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Scroll reveal (progressive enhancement — content is never left hidden)
  var reveals = [].slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); }
      });
    }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
    // Safety net: reveal anything already on-screen (covers observer races / very tall viewports)
    var revealInView = function () {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      reveals.forEach(function (el) { if (el.getBoundingClientRect().top < vh) el.classList.add('in'); });
    };
    revealInView();
    window.addEventListener('load', revealInView);
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // Quote form — validates and opens a pre-filled email (no backend required).
  // To use a real form service, set data-endpoint on the form (e.g. Formspree URL).
  var form = document.getElementById('quoteForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var endpoint = form.getAttribute('data-endpoint');
      var status = document.getElementById('formStatus');
      var data = new FormData(form);

      if (endpoint && endpoint.indexOf('http') === 0) {
        fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
          .then(function (r) {
            if (r.ok) { form.reset(); if (status) status.textContent = 'Thank you — your request has been sent. We’ll reply within one business day.'; }
            else { throw new Error('bad'); }
          })
          .catch(function () { if (status) status.textContent = 'Something went wrong. Please email info@nexaapparel.ca directly.'; });
        return;
      }

      // Fallback: compose a mailto with the submitted details.
      var get = function (n) { return (data.get(n) || '').toString(); };
      var body =
        'Company: ' + get('company') + '\n' +
        'Contact name: ' + get('name') + '\n' +
        'Email: ' + get('email') + '\n' +
        'Phone: ' + get('phone') + '\n' +
        'Sector: ' + get('sector') + '\n' +
        'Approx. headcount: ' + get('headcount') + '\n' +
        'Interested in: ' + get('interest') + '\n' +
        'Timeline: ' + get('timeline') + '\n\n' +
        'Details:\n' + get('message') + '\n';
      var href = 'mailto:info@nexaapparel.ca'
        + '?subject=' + encodeURIComponent('Quote request — ' + (get('company') || 'New enquiry'))
        + '&body=' + encodeURIComponent(body);
      window.location.href = href;
      if (status) status.textContent = 'Opening your email app with the details pre-filled… if nothing happens, email info@nexaapparel.ca.';
    });
  }
})();

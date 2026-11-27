/* © Copyright 2026 Olivier Planson. All rights reserved. Reproduction prohibited. Made with IBM Bob. */
/* lang-toggle.js — bascule EN / FR de la documentation des labs.
   Le contenu HTML d'origine est en français ; chaque élément traduisible porte
   l'attribut data-en (contenu anglais). Le français d'origine est mémorisé dans
   data-fr au premier passage. À charger en fin de <body>. */
(function () {
  'use strict';

  var LANG_KEY = 'preferred-lang';   // clé partagée avec le site du cours
  var SLIDE_KEY = 'slide-lang';      // clé partagée avec les slides

  function read(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function write(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* stockage indisponible */ }
  }
  function valid(l) { return l === 'en' || l === 'fr'; }

  var current = read(LANG_KEY);
  if (!valid(current)) { current = read(SLIDE_KEY); }
  if (!valid(current)) { current = 'fr'; }

  function swap(lang) {
    var els = document.querySelectorAll('[data-en]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.tagName.toLowerCase() === 'title') { continue; }
      if (!el.hasAttribute('data-fr')) { el.setAttribute('data-fr', el.innerHTML); }
      el.innerHTML = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-fr');
    }
    var title = document.querySelector('title');
    if (title && title.hasAttribute('data-en')) {
      if (!title.hasAttribute('data-fr')) { title.setAttribute('data-fr', title.textContent); }
      document.title = lang === 'en' ? title.getAttribute('data-en') : title.getAttribute('data-fr');
    }
    var labelled = document.querySelectorAll('[data-aria-label-en]');
    for (var j = 0; j < labelled.length; j++) {
      var l = labelled[j];
      if (!l.hasAttribute('data-aria-label-fr')) { l.setAttribute('data-aria-label-fr', l.getAttribute('aria-label') || ''); }
      l.setAttribute('aria-label', l.getAttribute('data-aria-label-' + lang));
    }
  }

  function applyLang(lang) {
    current = lang;
    write(LANG_KEY, lang);
    write(SLIDE_KEY, lang);
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
    swap(lang);
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute('data-set-lang') === lang;
      buttons[i].classList.toggle('active', on);
      buttons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  var buttons = document.querySelectorAll('[data-set-lang]');
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function (ev) {
      applyLang(ev.currentTarget.getAttribute('data-set-lang'));
    });
  }
  applyLang(current);
}());

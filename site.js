(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- theme toggle ---- */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  var theme = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  root.setAttribute('data-theme', theme);

  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      theme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', theme);
      try { localStorage.setItem('theme', theme); } catch (e) {}
    });
  }

  /* ---- typewriter (index hero tagline) ---- */
  var tw = document.querySelector('.typewriter');
  if (tw && !reduced) {
    tw.classList.add('typewriter--caret');
    var text = tw.textContent;
    tw.textContent = '';
    var i = 0;
    var tick = function () {
      if (i <= text.length) {
        tw.textContent = text.slice(0, i);
        i++;
        setTimeout(tick, 35);
      }
    };
    setTimeout(tick, 300);
  }

  /* ---- scroll reveal ---- */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && !reduced && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('reveal--visible'); });
  }

  /* ---- staggered card entrance on index ---- */
  var cards = document.querySelectorAll('.cards .card');
  if (cards.length && !reduced) {
    cards.forEach(function (card, i) {
      card.style.transitionDelay = (i % 8) * 40 + 'ms';
    });
  }

  /* ---- copy-to-clipboard with feedback ---- */
  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        return true;
      } catch (e) {}
    }
    try {
      var ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      var value = btn.dataset.copy;
      var hint = document.getElementById(btn.dataset.copyHint || 'discord-hint');
      if (!hint) return;

      var copyHint = hint.querySelector('.copy-hint');
      if (!copyHint) return;

      var ok = await copyText(value);
      var original = copyHint.textContent;

      if (ok) {
        copyHint.textContent = ' (copied!)';
        copyHint.classList.add('copy-hint--ok');
        setTimeout(function () {
          copyHint.textContent = original;
          copyHint.classList.remove('copy-hint--ok');
        }, 1500);
      } else {
        copyHint.textContent = ' (copy failed)';
        copyHint.classList.add('copy-hint--err');
        setTimeout(function () {
          copyHint.textContent = original;
          copyHint.classList.remove('copy-hint--err');
        }, 1800);
      }
    });
  });
})();
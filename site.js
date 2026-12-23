(function () {
  'use strict';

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
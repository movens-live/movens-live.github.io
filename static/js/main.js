/* Movens-Live project page: video chapter seeking and the BibTeX copy button. */
(function () {
  'use strict';

  /* Video chapters: a click seeks the video and plays it; the current chapter is highlighted. */
  var video = document.getElementById('demo-video');
  var chapters = Array.prototype.slice.call(document.querySelectorAll('.chapter[data-time]'));

  if (video && chapters.length) {
    var starts = chapters.map(function (c) { return parseFloat(c.getAttribute('data-time')); });

    var markActive = function () {
      var t = video.currentTime;
      var active = -1;
      for (var i = 0; i < starts.length; i++) {
        if (t >= starts[i] - 0.2) { active = i; }
      }
      chapters.forEach(function (c, i) {
        c.classList.toggle('is-active', i === active);
        if (i === active) { c.setAttribute('aria-current', 'true'); } else { c.removeAttribute('aria-current'); }
      });
    };

    chapters.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        video.currentTime = starts[i];
        var p = video.play();
        if (p && typeof p.catch === 'function') { p.catch(function () {}); }
        var r = video.getBoundingClientRect();
        if (r.top < 0 || r.bottom > window.innerHeight) {
          video.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        markActive();
      });
    });

    video.addEventListener('timeupdate', markActive);
    video.addEventListener('seeked', markActive);
  }

  /* Copy BibTeX. */
  var copyBtn = document.getElementById('copy-bibtex');
  var code = document.getElementById('bibtex-code');

  if (copyBtn && code) {
    var resetTimer = null;
    var show = function (label, ok) {
      copyBtn.textContent = label;
      copyBtn.classList.toggle('is-done', ok);
      clearTimeout(resetTimer);
      resetTimer = setTimeout(function () {
        copyBtn.textContent = 'Copy';
        copyBtn.classList.remove('is-done');
      }, 1800);
    };

    var selectCode = function () {
      var range = document.createRange();
      range.selectNodeContents(code);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    };

    var fallbackCopy = function (text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) {
        show('Copied', true);
      } else {
        selectCode();
        show('Selected', false);
      }
    };

    copyBtn.addEventListener('click', function () {
      var lines = code.querySelectorAll('.bl');
      var text = lines.length
        ? Array.prototype.map.call(lines, function (l) { return l.textContent; }).join('\n')
        : code.textContent;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () { show('Copied', true); },
          function () { fallbackCopy(text); }
        );
      } else {
        fallbackCopy(text);
      }
    });
  }
})();

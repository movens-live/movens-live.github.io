(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const videos = $$('video');
  const preview = $('#hero-video');
  const demo = $('#demo-video');
  const task = $('#task-video');
  const chapters = $$('.chapters button');
  const pad = n => String(n).padStart(2, '0');
  const time = seconds => pad(Math.floor(seconds / 60)) + ':' + pad(Math.floor(seconds % 60));
  function icon(button, name, label) {
    $('use', button).setAttribute('href', '#' + name);
    button.setAttribute('aria-label', label);
    button.title = label;
  }
  function active(elements, index) {
    elements.forEach((el, i) => {
      if (i === index) el.setAttribute('aria-current', 'true');
      else el.removeAttribute('aria-current');
    });
  }
  function bringIntoView(el) {
    const rect = el.getBoundingClientRect();
    if (rect.top < $('#masthead').offsetHeight || rect.bottom > innerHeight)
      el.scrollIntoView({ block: 'center' });
  }
  function play(video, at) {
    videos.forEach(v => { if (v !== video && !v.paused) v.pause(); });
    if (at != null) video.currentTime = at;
    video.play().catch(err => {
      // A new selection can interrupt an earlier play request.
      if (err.name !== 'AbortError' && err.name !== 'NotAllowedError') video.controls = true;
    });
  }
  function toggle(video) {
    if (video.paused) play(video);
    else video.pause();
  }
  // Only run frame-synced updates for a video that is playing.
  function sync(video, draw) {
    let frame;
    function tick() {
      draw();
      if (!video.paused) frame = requestAnimationFrame(tick);
    }
    video.addEventListener('playing', () => {
      cancelAnimationFrame(frame);
      tick();
    });
    ['pause', 'ended', 'loadedmetadata', 'seeked', 'timeupdate'].forEach(event =>
      video.addEventListener(event, draw));
    draw();
  }
  function bindPlayback(video, playButton, muteButton) {
    const name = video === preview ? ' preview' : '';
    const state = () => {
      icon(playButton, video.paused ? 'play' : 'pause', (video.paused ? 'Play' : 'Pause') + name);
      icon(muteButton, video.muted ? 'muted' : 'speaker', (video.muted ? 'Unmute' : 'Mute') + name);
    };
    playButton.onclick = () => toggle(video);
    muteButton.onclick = () => {
      video.muted = !video.muted;
      if (video === preview && !video.muted && video.paused) play(video);
    };
    ['volumechange', 'play', 'pause', 'emptied'].forEach(event => video.addEventListener(event, state));
    state();
  }

  // The bars follow the audio of the three preview excerpts.
  const levels = [3,4,4,9,7,6,6,8,8,10,9,9,9,12,10,6,6,7,5,10,8,5,7,7,13,11,8,5,5,9,6,10,13,10,8,11,6,4,4,7,5,5,4,2,2,2,2,3,8,6,6,9,13,13,11,13,12,10,9,10,8,7,5,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,11,9,13,5,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,11,13,12,10,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2];
  const previewRange = $('#preview-seek');
  const fill = $('#wave-fill');
  const question = '“What am I holding in my hand?”';
  const jump = '“Jump right.”';
  const feedback = '“Indeed.”';
  const lines = [
    [0, question, 'Walks backward while listening'],
    [6.4, question, '“You are holding a computer.”'],
    [8.75, '', 'Mimics peeling vegetables'],
    [10.5, jump, 'Mimics peeling vegetables'],
    [11.55, jump, 'Switches from peeling to a jump'],
    [14.25, '', 'Raises both arms'],
    [15.6, feedback, 'Raises both arms'],
    [16.4, feedback, 'Continues the same gesture']
  ];
  const duration = Number(previewRange.max);
  const breaks = lines.filter(([, speech]) => !speech)
    .map(([start]) => Math.round(start / duration * levels.length));
  $('#signal').setAttribute('d', levels.map((n, i) => {
    if (breaks.some(at => i === at || i === at - 1)) return '';
    return 'M' + (i * 4 + 2) + ' ' + (18 - n) + 'v' + (n * 2);
  }).join(''));
  const request = $('.sample-text .request');
  const line = $('#line');
  const action = $('#action-line');
  function updateCue(element, text) {
    if (element.textContent === text) return;
    element.textContent = text;
    if (text && !calm.matches && !preview.paused && !preview.seeking)
      element.animate?.([{opacity: .15}, {opacity: 1}], {duration: 155, easing: 'ease-out'});
  }
  const emblem = $('.emblem');
  let lastLine, lastLevel;
  bindPlayback(preview, $('#preview-play'), $('#preview-sound'));
  sync(preview, () => {
    const t = preview.currentTime;
    previewRange.value = t;
    const progress = t / duration;
    fill.setAttribute('width', progress * 600);
    // Use the same audio envelope as the seek strip, without a separate animation loop.
    const sample = Math.floor(progress * levels.length);
    const level = preview.paused || calm.matches ? 0 : levels[sample] || 0;
    if (level !== lastLevel) {
      emblem.style.transform = level ? 'scaleY(' + (.92 + level * .014) + ')' : '';
      lastLevel = level;
    }
    let index = 0;
    while (index + 1 < lines.length && t >= lines[index + 1][0]) index++;
    if (lastLine === index) return;
    lastLine = index;
    const [, speech, response] = lines[index];
    request.classList.toggle('silent', !speech);
    request.classList.toggle('past', lines[index - 1]?.[1] === speech);
    updateCue(line, speech);
    updateCue(action, response);
  });
  previewRange.oninput = () => {
    if (preview.readyState === 0) preview.preload = 'metadata';
    preview.currentTime = +previewRange.value;
  };
  let manualPause = false;
  $('#preview-play').addEventListener('click', () => { manualPause = preview.paused; });
  preview.addEventListener('play', () => { manualPause = false; });
  function autoPreview() {
    if (document.hidden || manualPause || calm.matches || navigator.connection?.saveData) return;
    if (videos.every(v => v.paused) && preview.muted && $('.hero-film').getBoundingClientRect().bottom > 0)
      play(preview);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .12) autoPreview();
      else { preview.pause(); preview.muted = true; }
    }, {threshold: .12}).observe($('.hero-film'));
  } else autoPreview();
  calm.addEventListener('change', () => calm.matches ? preview.pause() : autoPreview());
  document.addEventListener('visibilitychange', () => document.hidden ? preview.pause() : autoPreview());

  // Both players have a persistent seek bar below the picture, clear of the subtitles.
  function makePlayer(video) {
    const box = video.parentElement;
    box.append($('#controls').content.cloneNode(true));
    const cover = $('.cover', box);
    const range = $('input', box);
    const elapsed = $('.elapsed', box);
    const total = $('.duration', box);
    const full = $('.full', box);
    const error = $('.error', box);
    const markers = video === demo ? chapters.map(c => +c.dataset.time) : [];
    const rail = $('.rail', box);
    for (const t of markers) {
      const mark = document.createElement('i');
      mark.style.left = (100 * t / box.dataset.duration) + '%';
      rail.append(mark);
    }
    let lastActive = -2;
    let lastSecond = -1;
    let duration;
    const status = () => {
      cover.hidden = !video.paused;
    };
    function draw() {
      const t = video.currentTime;
      const length = Number.isFinite(video.duration) ? video.duration : +box.dataset.duration;
      if (length !== duration) {
        duration = length;
        range.max = duration;
        total.textContent = time(Math.round(duration));
      }
      const pct = Math.min(100, 100 * t / duration);
      rail.style.setProperty('--progress', pct + '%');
      range.value = t;
      if (Math.floor(t) !== lastSecond) {
        lastSecond = Math.floor(t);
        elapsed.textContent = time(t);
        range.setAttribute('aria-valuetext', time(t) + ' of ' + total.textContent);
      }
      const index = markers.reduce((n, start, i) => t >= start - .01 ? i : n, -1);
      if (video === demo && index !== lastActive) active(chapters, index);
      lastActive = index;
    }
    function fullscreen() {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (box.requestFullscreen && document.fullscreenEnabled) {
        box.requestFullscreen().catch(() => video.webkitEnterFullscreen?.());
      } else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    }
    bindPlayback(video, $('.toggle', box), $('.sound', box));
    cover.onclick = video.onclick = () => {
      toggle(video);
      status();
    };
    range.oninput = () => {
      const t = +range.value;
      if (!video.readyState) video.preload = 'metadata';
      video.currentTime = t;
      draw();
    };
    full.onclick = fullscreen;
    if (!document.fullscreenEnabled && !video.webkitEnterFullscreen) full.hidden = true;
    document.addEventListener('fullscreenchange', () => {
      const on = document.fullscreenElement === box;
      icon(full, on ? 'collapse' : 'expand', on ? 'Exit fullscreen' : 'Enter fullscreen');
    });
    box.onkeydown = event => {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        const step = event.key === 'ArrowLeft' ? -1 : 1;
        video.currentTime = Math.min(duration, Math.max(0, video.currentTime + step * (video === demo ? 5 : 1)));
      } else if (event.key === 'm') video.muted = !video.muted;
      else if (event.key === 'f') fullscreen();
      else if (event.key === ' ' && !event.target.closest('button')) toggle(video);
      else return;
      event.preventDefault();
    };
    video.addEventListener('error', () => {
      $('a', error).href = video.src;
      error.hidden = false;
    });
    video.addEventListener('emptied', () => { error.hidden = true; status(); draw(); });
    ['play', 'pause', 'ended', 'seeked'].forEach(event => video.addEventListener(event, status));
    sync(video, draw);
    video.controls = false;
    box.classList.add('enhanced');
    status();
    return draw;
  }
  makePlayer(demo);
  const drawTask = makePlayer(task);
  $('#watch').onclick = () => play(demo, 0);
  $('[data-seek]').onclick = event => play(demo, +event.currentTarget.dataset.seek);
  chapters.forEach(btn => btn.onclick = () => {
    play(demo, +btn.dataset.time);
    bringIntoView(demo.parentElement);
  });

  // The same player handles all examples. Only the selected MP4 is assigned.
  const tabs = $$('#task-tabs button');
  const examples = $('#examples');
  const cues = $('#cues');
  const cueLabels = {user:'User', motion:'Robot', change:'Change', feedback:'Feedback', gap:'Wait', other:'Other voice'};
  const tracks = $('#tracks');
  // All clips and posters in the gallery share the initial video's revision.
  const mediaVersion = new URL(task.src).search;
  const clipFile = name => 'static/videos/tasks/' + name + '.mp4' + mediaVersion;
  const posterFile = name => 'static/images/tasks/' + name + '.jpg' + mediaVersion;
  function showTiming(clip) {
    const names = ['User', 'Motion', 'Other voice'];
    tracks.replaceChildren();
    clip.tracks.forEach((segments, i) => {
      const line = document.createElement('div');
      line.textContent = names[i];
      const lane = document.createElement('span');
      for (const [start, end] of segments) {
        const bar = document.createElement('i');
        bar.style.left = (start / clip.duration * 100) + '%';
        bar.style.width = ((end - start) / clip.duration * 100) + '%';
        bar.title = names[i] + ' · ' + start.toFixed(1) + '–' + end.toFixed(1) + ' s';
        lane.append(bar);
      }
      line.append(lane);
      tracks.append(line);
    });
  }
  let selected, cueButtons = [], currentCue = -1;
  function updateCues() {
    const pct = Math.min(100, 100 * task.currentTime / selected.duration);
    tracks.style.setProperty('--playhead', pct + '%');
    const next = selected.cues.reduce((n, [start], i) => task.currentTime >= start - .03 ? i : n, -1);
    if (next !== currentCue) {
      active(cueButtons, next);
      currentCue = next;
    }
  }
  function selectClip(key, index, autoplay) {
    const clip = interactionTasks[key].clips[index];
    const name = key + '-' + clip.id;
    active(Array.from(examples.children), index);
    if (clip !== selected) {
      selected = clip;
      task.setAttribute('aria-label', clip.title);
      const source = clipFile(name);
      $('#open-clip').href = source;
      task.parentElement.dataset.duration = clip.duration;
      if (task.getAttribute('src') !== source) {
        task.pause();
        task.poster = posterFile(name);
        task.src = source;
        task.load();
      }
      showTiming(clip);
      cues.replaceChildren();
      currentCue = -1;
      cueButtons = clip.cues.map(([start, words, type]) => {
        const li = document.createElement('li');
        const button = document.createElement('button');
        button.className = type;
        button.title = 'Play from ' + start.toFixed(1) + ' seconds';
        button.innerHTML = '<time></time><span></span><strong></strong>';
        $('time', button).textContent = start.toFixed(1) + 's';
        $('span', button).textContent = cueLabels[type];
        $('strong', button).textContent = words;
        button.onclick = () => {
          play(task, Math.max(0, start - .15));
          bringIntoView(task.parentElement);
        };
        li.append(button);
        cues.append(li);
        return button;
      });
      drawTask();
      updateCues();
    }
    if (autoplay) play(task, 0);
  }
  function selectTask(tab, index = 0) {
    const key = tab.dataset.task;
    const group = interactionTasks[key];
    const resume = !task.paused;
    tabs.forEach(button => button.setAttribute('aria-pressed', String(button === tab)));
    $('#decision').textContent = group.decision;
    $('#task-name').textContent = group.name;
    $('#task-description').textContent = group.description;
    $('#examples-label').textContent = tab.textContent + ' examples';
    examples.replaceChildren();
    group.clips.forEach((clip, i) => {
      const button = document.createElement('button');
      button.innerHTML = '<span class="thumb"><img alt="" width="1280" height="720" loading="lazy"><time></time><svg aria-hidden="true"><use href="#play"/></svg></span><span class="clip-title"></span>';
      $('img', button).src = posterFile(key + '-' + clip.id);
      $('time', button).textContent = time(Math.round(clip.duration));
      $('.clip-title', button).textContent = clip.title;
      button.setAttribute('aria-label', 'Play ' + clip.title);
      button.onclick = () => {
        selectClip(key, i, true);
        bringIntoView(task.parentElement);
      };
      examples.append(button);
    });
    selectClip(key, index, resume);
  }
  tabs.forEach(tab => tab.onclick = () => {
    if (tab.getAttribute('aria-pressed') !== 'true') selectTask(tab);
  });
  const params = new URLSearchParams(location.search);
  const entry = tabs.find(tab => tab.dataset.task === params.get('task'));
  const initialTab = entry || $('#task-tabs [aria-pressed=true]');
  const initialClip = interactionTasks[initialTab.dataset.task].clips.findIndex(clip => clip.id === params.get('clip'));
  selectTask(initialTab, Math.max(0, initialClip));
  $('.example-link').onclick = event => {
    const tab = tabs.find(button => button.dataset.task === event.currentTarget.dataset.group);
    if (tab && tab.getAttribute('aria-pressed') !== 'true') {
      task.pause();
      selectTask(tab);
    }
  };
  sync(task, updateCues);

  // Link the three explanations to the corresponding regions of the paper figure.
  const steps = $$('.steps button');
  const figure = $('.diagram');
  steps.forEach(step => {
    step.setAttribute('aria-pressed','false');
    step.onclick = () => {
      const focus = step.getAttribute('aria-pressed') === 'true' ? '' : step.dataset.focus;
      figure.dataset.focus = focus;
      steps.forEach(s => s.setAttribute('aria-pressed', String(s.dataset.focus === focus)));
      bringIntoView(figure);
    };
  });

  // All the detail views use the original image, including its printed labels.
  const viewer = $('#viewer');
  const canvas = $('.canvas', viewer);
  const crop = $('.crop', viewer);
  const image = $('img', crop);
  const views = $$('#figure-views button');
  const note = $('#view-note');
  let regionIndex = 0;
  let actual = false;
  function sizeImage() {
    if (!viewer.open || !image.naturalWidth) return;
    const [left, top, width, height] = views[regionIndex].dataset.region.split(' ').map(Number);
    const w = image.naturalWidth;
    const h = image.naturalHeight;
    const fit = Math.min((canvas.clientWidth - 24) / (width * w), (canvas.clientHeight - 24) / (height * h));
    // The timeline is much wider than a phone. Allow horizontal panning there.
    const timeline = views[regionIndex].hasAttribute('data-timeline');
    const scale = actual ? 1 : Math.min(1, timeline ? Math.max(fit, 980 / w) : fit);
    $('em', note).hidden = !timeline || w * scale <= canvas.clientWidth;
    crop.style.width = w * width * scale + 'px';
    crop.style.height = h * height * scale + 'px';
    image.style.width = w * scale + 'px';
    image.style.transform = 'translate(' + (-left * 100) + '%, ' + (-top * 100) + '%)';
  }
  function showRegion(index, zoom = false) {
    regionIndex = index;
    actual = zoom;
    views.forEach((button, i) => button.setAttribute('aria-pressed', String(!zoom && i === index)));
    note.hidden = zoom || $('#figure-views').hidden;
    $('span', note).textContent = views[index].dataset.note;
    canvas.classList.toggle('actual', zoom);
    $('#fit').textContent = zoom ? 'Fit to screen' : 'Actual size';
    sizeImage();
    canvas.scrollTo(0, 0);
  }
  views.forEach((button, i) => { button.onclick = () => showRegion(i); });
  image.onload = sizeImage;
  if ('ResizeObserver' in window) new ResizeObserver(sizeImage).observe(canvas);
  else window.addEventListener('resize', sizeImage);
  if (viewer.showModal) $$('[data-figure]').forEach(link => {
    link.onclick = e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const thumb = $('img', link.closest('figure') || link);
      image.alt = thumb?.alt || link.textContent.trim();
      image.src = $('#original').href = link.href;
      $('#figure-views').hidden = !link.closest('#overview');
      viewer.showModal();
      showRegion(0);
    };
  });
  $('#fit').onclick = () => showRegion(0, !actual);
  image.onclick = event => {
    if (actual) return showRegion(0);
    const rect = image.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    showRegion(0, true);
    canvas.scrollTo(x * image.naturalWidth - canvas.clientWidth / 2, y * image.naturalHeight - canvas.clientHeight / 2);
  };
  $('#dismiss').onclick = () => viewer.close();
  viewer.onclick = e => { if (e.target === viewer || e.target === canvas) viewer.close(); };

  const menu = $('#menu-toggle');
  const mast = $('#masthead');
  function setMenu(open) {
    mast.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    icon(menu, open ? 'close' : 'menu', open ? 'Close navigation' : 'Open navigation');
  }
  menu.onclick = () => setMenu(!mast.classList.contains('open'));
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && mast.classList.contains('open')) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mast.classList.contains('open')) { setMenu(false); menu.focus(); }
  });
  const links = $$('#sections a');
  const sections = links.map(link => $(link.hash));
  let lastSection;
  function trackScroll() {
    mast.classList.toggle('pinned', scrollY > 25);
    const bottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 3;
    const index = bottom ? sections.length-1 : sections.reduce((n, s, i) => s.getBoundingClientRect().top <= innerHeight * .32 ? i : n, -1);
    if (index !== lastSection) {
      active(links, index);
      lastSection = index;
    }
  }
  addEventListener('scroll', trackScroll, {passive:true});
  addEventListener('resize', trackScroll);
  trackScroll();

  const copy = $('#copy-bibtex');
  let reset;
  copy.onclick = async () => {
    const code = $('#bibtex-code');
    let copied = false;
    try {
      await navigator.clipboard.writeText(code.textContent);
      copied = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copied = document.execCommand('copy');
      if (copied) selection.removeAllRanges();
    }
    $('span', copy).textContent = copied ? 'Copied' : 'Text selected';
    clearTimeout(reset);
    reset = setTimeout(() => { $('span', copy).textContent = 'Copy BibTeX'; }, 1800);
  };
})();

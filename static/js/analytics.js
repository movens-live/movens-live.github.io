(() => {
  'use strict';

  if (location.origin !== 'https://movens-live.github.io' || navigator.webdriver ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;

  const endpoint = 'https://movens-live-events-5c0fce66.yth040313.chatgpt.site/v1/event';
  const storageKey = 'movens.lastHour';
  const seen = new Set();
  const destinations = new Map([
    ['arxiv.org/abs/2612.33213', 'paper'],
    ['arxiv.org/pdf/2612.33213', 'paper'],
    ['github.com/yediong/Movens-Live', 'code'],
    ['huggingface.co/Tinghong-Ye66/Movens-Live', 'model'],
    ['huggingface.co/datasets/Tinghong-Ye66/Movens-Duplex', 'train'],
    ['huggingface.co/datasets/Tinghong-Ye66/Movens-Duplex-Bench', 'bench']
  ]);

  function source() {
    let host;
    try { host = new URL(document.referrer).hostname; } catch { return 'direct'; }
    if (!host || host === location.hostname) return 'direct';
    const is = domain => host === domain || host.endsWith('.' + domain);
    if (is('arxiv.org')) return 'arxiv';
    if (is('github.com')) return 'github';
    if (is('huggingface.co')) return 'hf';
    if (['alphaxiv.org', 'semanticscholar.org', 'openreview.net', 'scholar.google.com'].some(is)) return 'scholar';
    if (/(^|\.)google\.[a-z.]+$/.test(host) || ['baidu.com', 'bing.com', 'duckduckgo.com', 'yahoo.com'].some(is)) return 'search';
    if (['x.com', 'twitter.com', 't.co', 'wechat.com', 'weixin.qq.com', 'reddit.com', 'linkedin.com', 'zhihu.com', 'xiaohongshu.com', 'bilibili.com'].some(is)) return 'social';
    return 'other';
  }

  function device() {
    if (/iPad|Tablet|Android(?!.*Mobile)/i.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'tablet';
    return /Mobi|iPhone|iPod/i.test(navigator.userAgent) || navigator.userAgentData?.mobile ? 'phone' : 'desktop';
  }

  async function post(body) {
    try {
      const r = await fetch(endpoint, {
        method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true,
        referrerPolicy: 'no-referrer', redirect: 'error', cache: 'no-store',
        headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body)
      });
      return r.status === 204 && r.headers.get('X-Count') === 'ok';
    } catch { return false; }
  }

  async function view() {
    const hour = Math.floor(Date.now() / 3600000);
    const day = h => Math.floor((h + 8) / 24);
    let visit = 'unknown';
    try {
      const last = Number(localStorage.getItem(storageKey));
      localStorage.setItem(storageKey, String(last || 0));
      if (!last || last > hour) visit = 'new';
      else if (last === hour) visit = 'repeat';
      else visit = day(last) === day(hour) ? 'hour' : 'return';
    } catch {}
    const lang = (navigator.language || '').split('-')[0];
    const language = ['zh', 'en', 'ko', 'ja'].includes(lang) ? lang : 'other';
    const ok = await post({ event: 'view', visit, source: source(), language, device: device() });
    if (ok && visit !== 'unknown') {
      try { localStorage.setItem(storageKey, String(hour)); } catch {}
    }
  }

  function record(event) {
    if (!event || !seen.has('view') || seen.has(event)) return;
    seen.add(event);
    post({ event });
  }

  function clicked(e) {
    if (!e.isTrusted || (e.type === 'auxclick' && e.button !== 1)) return;
    const link = e.target.closest('a[href]');
    if (!link) return;
    record(destinations.get(link.hostname + link.pathname.replace(/\/$/, '')));
  }

  let timer, start = 0, remaining = 30000;
  function pause() {
    if (!start) return;
    remaining -= performance.now() - start;
    start = 0;
    clearTimeout(timer);
  }

  function visible() {
    if (document.visibilityState !== 'visible' || document.prerendering) return pause();
    if (!seen.has('view')) {
      seen.add('view');
      if (navigator.locks) navigator.locks.request(storageKey, view).catch(() => {});
      else view();
    }
    if (start || seen.has('active30')) return;
    start = performance.now();
    timer = setTimeout(() => record('active30'), Math.max(0, remaining));
  }

  document.addEventListener('visibilitychange', visible);
  document.addEventListener('prerenderingchange', visible);
  window.addEventListener('pagehide', pause);
  window.addEventListener('pageshow', visible);
  document.addEventListener('click', clicked, true);
  document.addEventListener('auxclick', clicked, true);
  document.querySelector('#demo-video')?.addEventListener('playing', () => record('demo'));
  document.querySelector('#task-video')?.addEventListener('playing', () => record('task'));
  visible();
})();

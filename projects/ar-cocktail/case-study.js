import { sitePath } from "../../assets/site-path.js";
/* Preload nearby media; play only while its phone frame is visible. */
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const mediaRoot = sitePath('assets/images/ar-cocktail/');
const mediaStates = new Map();
async function exists(url) {
  try { const response = await fetch(url, { method: 'HEAD' }); return response.ok && !response.headers.get('content-type')?.includes('text/html'); }
  catch { return false; }
}
function shouldPlay(state) {
  return state.visible && !state.manualPaused && !reducedMotion.matches && !document.hidden && state.ready;
}
function syncPlayback(state) {
  if (!state.ready || state.failed) return;
  if (!shouldPlay(state)) { state.video.pause(); return; }
  state.video.play().then(() => {
    // A scroll or tab change can happen before the play promise resolves.
    if (!shouldPlay(state)) state.video.pause();
  }).catch(() => { state.toggle.textContent = '播放演示'; });
}
async function loadMedia(screen) {
  const key = screen.dataset.media;
  const image = screen.querySelector('img');
  const video = screen.querySelector('video');
  const placeholder = screen.querySelector('.phone-placeholder');
  const toggle = screen.closest('figure')?.querySelector('.media-toggle');
  function showImage(url) {
    image.onload = () => { image.hidden = false; placeholder.hidden = true; };
    image.onerror = () => { image.hidden = true; placeholder.hidden = false; };
    image.src = url;
  }
  if (key === 'hero') {
    const url = mediaRoot + 'hero-mockup.webp';
    showImage(url);
    return;
  }
  const state = mediaStates.get(screen);
  const caption = screen.closest('figure').querySelector('[data-media-status]');
  function setStatus(message = '') {
    caption.textContent = message;
    caption.hidden = !message;
  }
  setStatus('演示加载中…');
  const gif = mediaRoot + key + '.gif';
  const useGif = () => {
    toggle.hidden = false;
    toggle.textContent = reducedMotion.matches ? '播放动图' : '暂停动图';
    if (!reducedMotion.matches) showImage(gif);
    toggle.onclick = () => {
      if (!image.hidden) { image.hidden = true; image.removeAttribute('src'); placeholder.hidden = false; toggle.textContent = '播放动图'; }
      else { showImage(gif); toggle.textContent = '暂停动图'; }
    };
  };
  const candidates = screen.dataset.video ? [screen.dataset.video] : [sitePath('assets/videos/ar-cocktail/') + key + '.mp4', mediaRoot + key + '.mov'];
  // Declared video URLs are checked at build time: start loading without a HEAD round trip.
  let source = screen.dataset.video;
  if (!source) {
    for (const candidate of candidates) { if (await exists(candidate)) { source = candidate; break; } }
  }
  if (!source) {
    setStatus();
    if (await exists(gif)) useGif();
    return;
  }
  // Setting autoplay=false leaves IntersectionObserver in control of playback.
  video.autoplay = false;
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  const syncButton = () => { toggle.textContent = state.failed ? '重新加载' : video.paused ? '播放演示' : '暂停演示'; };
  video.addEventListener('play', syncButton);
  video.addEventListener('pause', syncButton);
  video.addEventListener('loadeddata', () => {
    setStatus();
    video.hidden = false;
    placeholder.hidden = true;
    screen.closest('figure').querySelectorAll('[data-placeholder-caption]').forEach(label => { label.hidden = true; });
  });
  video.addEventListener('waiting', () => {
    if (state.visible && !video.paused) setStatus('演示缓冲中…');
  });
  video.addEventListener('playing', () => setStatus());
  video.addEventListener('error', () => {
    state.failed = true;
    video.pause();
    video.hidden = true;
    placeholder.hidden = false;
    toggle.hidden = false;
    setStatus('视频暂时无法加载，请重试。');
    syncButton();
  });
  toggle.hidden = false;
  toggle.onclick = () => {
    if (state.failed) {
      state.failed = false;
      state.manualPaused = false;
      setStatus('演示加载中…');
      video.load();
      syncButton();
      syncPlayback(state);
      return;
    }
    if (video.paused) {
      state.manualPaused = false;
      video.play().catch(syncButton);
    } else { state.manualPaused = true; video.pause(); }
  };
  video.poster = source.replace('.web.mp4', '.web.poster.jpg');
  video.hidden = false;
  placeholder.hidden = true;
  video.preload = 'metadata';
  video.src = source;
  state.ready = true;
  syncButton();
  syncPlayback(state);
}
const loader = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { loader.unobserve(entry.target); loadMedia(entry.target); }
}), { rootMargin: '600px' });
const playbackObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  const state = mediaStates.get(entry.target);
  state.visible = entry.isIntersecting && entry.intersectionRatio >= .15;
  if (!state.visible) state.manualPaused = false;
  syncPlayback(state);
}), { threshold: [0, .15] });
document.querySelectorAll('[data-media]').forEach(screen => {
  if (screen.dataset.media !== 'hero') {
    const video = screen.querySelector('video');
    video.autoplay = false;
    mediaStates.set(screen, { video, toggle: screen.closest('figure').querySelector('.media-toggle'), visible: false, ready: false, failed: false, manualPaused: false });
    playbackObserver.observe(screen);
  }
  if (screen.dataset.media === 'hero') loadMedia(screen);
  else loader.observe(screen);
});
document.addEventListener('visibilitychange', () => mediaStates.forEach(syncPlayback));
const phone = document.querySelector('[data-parallax]');
const stage = phone.closest('.hero-visual');
let frame;
stage.addEventListener('pointermove', event => {
  if (reducedMotion.matches || event.pointerType !== 'mouse') return;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    phone.style.transform = `rotate(-7deg) rotateY(${x * 10 - 9}deg) rotateX(${-y * 6}deg) translateY(${-y * 5}px)`;
  });
});
stage.addEventListener('pointerleave', () => { cancelAnimationFrame(frame); phone.style.transform = ''; });
const navLinks = [...document.querySelectorAll('.chapter-nav a')];
const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) navLinks.forEach(link => {
    if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}), { rootMargin: '-15% 0px -65% 0px' });
navLinks.forEach(link => sectionObserver.observe(document.querySelector(link.hash)));
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) phone.style.transform = '';
  mediaStates.forEach(syncPlayback);
});

'use strict';

/* Theme toggle. theme.js has already applied the saved or system theme before first paint. */
const themeToggle = document.querySelector('.theme-toggle');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let chosenTheme = null;
try {
  const saved = localStorage.getItem('portfolio-theme');
  if (saved === 'light' || saved === 'dark') chosenTheme = saved;
} catch { /* Storage can be blocked; the toggle still works for this page. */ }

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (!themeToggle) return;
  const dark = theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeToggle.querySelector('span').textContent = dark ? 'Light' : 'Dark';
  themeToggle.title = `Switch to ${dark ? 'light' : 'dark'} mode`;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = dark ? '#10151b' : '#f5f6f3';
}
applyTheme(chosenTheme || (systemDark.matches ? 'dark' : 'light'));
if (themeToggle) {
  themeToggle.hidden = false;
  themeToggle.addEventListener('click', () => {
    chosenTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(chosenTheme);
    try { localStorage.setItem('portfolio-theme', chosenTheme); } catch { /* keep session choice */ }
  });
}
systemDark.addEventListener('change', (e) => { if (!chosenTheme) applyTheme(e.matches ? 'dark' : 'light'); });

/* Looping figure videos: play only while visible, never when the reader asks for reduced motion.
   With reduced motion the poster stays and native controls let the reader start playback. */
const loops = [...document.querySelectorAll('video[data-loop]')];
function setupLoop(video) {
  video.muted = true;
  video.playsInline = true;
  if (reduceMotion.matches) { video.controls = true; video.removeAttribute('autoplay'); return; }
  video.loop = true;
}
loops.forEach(setupLoop);
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        if (target.preload === 'none') target.preload = 'auto';
        target.play().catch(() => { target.controls = true; });
      } else {
        target.pause();
      }
    });
  }, { threshold: 0.35 });
  loops.forEach((v) => io.observe(v));
}

/* Hero robot reel: swaps between three clips, and updates the provenance tag and caption with them. */
const picker = document.querySelector('.reel-picker');
const stageVideo = document.querySelector('.reel-stage video');
const reelCaption = document.getElementById('reel-caption');
const reelSource = document.getElementById('reel-source');
if (picker && stageVideo) {
  picker.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-src]');
    if (!button) return;
    picker.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    stageVideo.poster = button.dataset.poster;
    stageVideo.src = button.dataset.src;
    stageVideo.setAttribute('aria-label', button.dataset.label);
    if (reelCaption) reelCaption.textContent = button.dataset.caption;
    if (reelSource) { reelSource.textContent = button.dataset.source; reelSource.className = `source ${button.dataset.kind}`; }
    if (!reduceMotion.matches) stageVideo.play().catch(() => {});
  });
}

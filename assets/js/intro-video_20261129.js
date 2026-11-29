'use strict';
document.querySelectorAll('[data-intro-player]').forEach(player => {
  const video = player.querySelector('video');
  const button = player.querySelector('[data-intro-play]');
  if (!video || !button) return;
  button.hidden = false;
  button.addEventListener('click', () => {
    const playback = video.play();
    if (playback) playback.catch(() => { button.hidden = false; });
  });
  video.addEventListener('playing', () => { button.hidden = true; });
});

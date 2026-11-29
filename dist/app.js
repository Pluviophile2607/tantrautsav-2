const video = document.querySelector('video');
const button = document.querySelector('.film-button');
const symbol = button.querySelector('span');

function updatePlaybackControl() {
  button.setAttribute('aria-label', video.paused ? 'Play festival teaser' : 'Pause festival teaser');
  symbol.textContent = video.paused ? '▶' : 'Ⅱ';
}

async function playTeaser() {
  try {
    await video.play();
  } catch {
    updatePlaybackControl();
  }
}

button.addEventListener('click', () => {
  if (video.paused) playTeaser();
  else video.pause();
});
video.addEventListener('play', updatePlaybackControl);
video.addEventListener('pause', updatePlaybackControl);

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) playTeaser();

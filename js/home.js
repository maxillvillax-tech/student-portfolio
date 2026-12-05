// Welcome audio for the Home page.
// Browsers do not allow sound to play by itself, so it starts on the visitor's first click.

const audio = document.getElementById('welcome-audio');
const toggle = document.getElementById('audio-toggle');
let started = false;

// First click anywhere on the page starts the welcome.
document.addEventListener('click', (event) => {
  if (started) return;

  // A click on a menu link takes the visitor to another page, so don't start the audio.
  if (event.target.closest('a')) return;

  started = true;
  audio.play().catch(() => {
    // The file is missing or can't play: hide the button instead of showing an error.
    toggle.hidden = true;
  });
});

// After the first click, the button pauses and resumes the audio.
toggle.addEventListener('click', () => {
  if (!started) return; // the first click is handled above

  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
});

// Keep the button's words in step with what the audio is doing.
audio.addEventListener('play', () => {
  toggle.textContent = '❚❚ Pause welcome';
});

audio.addEventListener('pause', () => {
  toggle.textContent = '▶ Play welcome';
});

audio.addEventListener('ended', () => {
  toggle.textContent = '↻ Replay welcome';
});

// Light up each menu button while the recording mentions it.
// The times come from the data-start and data-end values on each link in index.html.
const cuedLinks = document.querySelectorAll('.home-menu a[data-start]');

function updateHighlights() {
  const now = audio.currentTime; // seconds into the recording

  cuedLinks.forEach((link) => {
    const start = Number(link.dataset.start);
    const end = Number(link.dataset.end);
    const isOn = !audio.paused && now >= start && now < end;
    link.classList.toggle('is-cued', isOn);
  });
}

audio.addEventListener('timeupdate', updateHighlights); // fires several times a second while playing
audio.addEventListener('pause', updateHighlights);      // switch highlights off when paused or finished

// If there is no recording in the media folder yet, hide the button.
audio.addEventListener('error', () => {
  toggle.hidden = true;
});

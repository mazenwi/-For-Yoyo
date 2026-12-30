const audio = document.getElementById('audio');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progress = document.querySelector('.progress');
const progressBar = document.querySelector('.progress-bar');

const envelope = document.querySelector('.envelope');
const modalOverlay = document.querySelector('.modal-overlay');
const closeModal = document.querySelector('.close-modal');

if (envelope && modalOverlay && closeModal) {
  envelope.addEventListener('click', () => {
    envelope.classList.add('open');
    modalOverlay.classList.add('active');
  });

  closeModal.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
    setTimeout(() => envelope.classList.remove('open'), 300);
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal.click();
  });
}

if (audio && playBtn) {
  // تجهيز بداية الأغنية من 3:22
  audio.addEventListener('loadedmetadata', () => {
    audio.currentTime = 202;
    const duration = document.getElementById('duration');
    if (duration) duration.textContent = formatTime(audio.duration);
  }, { once: true });

  playBtn.addEventListener('click', async () => {
    if (audio.paused) {
      try {
        await audio.play();
        playBtn.textContent = '⏸';
      } catch (error) {
        console.error(error);
      }
    } else {
      audio.pause();
      playBtn.textContent = '▶';
    }
  });

  audio.addEventListener('ended', () => {
    playBtn.textContent = '▶';
    if (progress) progress.style.width = '0%';
  });

  audio.addEventListener('timeupdate', () => {
    if (progress && audio.duration) {
      progress.style.width = `${audio.currentTime / audio.duration * 100}%`;
    }
    const current = document.getElementById('currentTime');
    if (current) current.textContent = formatTime(audio.currentTime);
  });

  if (prevBtn) prevBtn.addEventListener('click', () => audio.currentTime = 202);
  if (nextBtn) nextBtn.addEventListener('click', () => audio.currentTime = 202);

  if (progressBar) {
    progressBar.addEventListener('click', (e) => {
      if (!audio.duration) return;
      const rect = progressBar.getBoundingClientRect();
      const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      audio.currentTime = percent * audio.duration;
    });
  }
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);
  return `${minutes}:${String(remaining).padStart(2, '0')}`;
}

export function initVideoPlayer() {
  const video = document.getElementById('vsl-video');
  const unmuteBtn = document.getElementById('vsl-unmute');
  const wrapper = document.getElementById('vsl-wrapper');

  if (!video || !unmuteBtn) return;

  // Ensure autoplay muted
  video.muted = true;
  video.play().catch(() => {
    // Autoplay blocked — show a play overlay
    wrapper.classList.add('needs-interaction');
  });

  function handleUnmute(e) {
    e.stopPropagation();
    video.muted = false;
    video.currentTime = 0;
    video.loop = false;
    video.play();
    unmuteBtn.classList.add('hidden');
  }

  // Click on video or unmute button
  wrapper.addEventListener('click', handleUnmute);
}

// Routine loop operating 10 times a second
setInterval(() => {

  // 1. INPUT PROTECTION: Stand down if typing anywhere on screen
  const activeEl = document.activeElement;
  if (activeEl && (
    activeEl.tagName === 'INPUT' ||
    activeEl.tagName === 'TEXTAREA' ||
    activeEl.isContentEditable ||
    activeEl.getAttribute('role') === 'textbox'
  )) {
    return;
  }

  // 2. VIDEO PLAYER IDENTIFICATION
  const video = document.querySelector('video');
  const adContainer = document.querySelector('.ad-showing, .ad-interrupting, .ytp-ad-player-overlay');

  // 3. FORCE-SKIP AD THROUGH TIMELINE PLAYHEAD
  if (video) {
    if (adContainer) {
      // Step A: Immediately kill the ad's sound profile
      video.muted = true;

      // Step B: Jack up the engine processing speed to maximum
      if (video.playbackRate < 16) {
        video.playbackRate = 16;
      }

      // Step C: If the video timeline duration is registered,
      // instantly throw the playhead needle directly to the end frame.
      if (Number.isFinite(video.duration) && video.currentTime < video.duration - 0.1) {
        // Teleports to the final millisecond to trigger a natural completion event
        video.currentTime = video.duration - 0.05;
      }
    } else {
      // Step D: Clean structural exit—restore standard play parameters for your video
      if (video.playbackRate === 16) {
        video.playbackRate = 1;
        video.muted = false;
      }
    }
  }

}, 100);
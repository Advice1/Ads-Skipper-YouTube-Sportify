// Mutes audio while a Spotify Web Player ad is detected.
// Note: Spotify's free tier disables actual skipping during ads — this
// can only mute the ad, not skip past it, and may need occasional
// updates since Spotify changes its page structure often.
(function () {
  let enabled = true;

  chrome.storage.local.get(["spEnabled"], (r) => {
    enabled = r.spEnabled !== false;
  });
  chrome.storage.onChanged.addListener((changes) => {
    if (changes.spEnabled) enabled = changes.spEnabled.newValue;
  });

  function isAdPlaying() {
    const candidates = [
      '[data-testid="context-item-info-subtitle"]',
      '[data-testid="context-item-link"]',
      '[data-testid="now-playing-widget"]',
    ];
    for (const sel of candidates) {
      const el = document.querySelector(sel);
      if (el && /advertisement/i.test(el.textContent || "")) return true;
    }
    return false;
  }

  function handleAds() {
    if (!enabled) return;
    const media = document.querySelector("audio, video");
    if (!media) return;

    if (isAdPlaying()) {
      if (!media.dataset.extMuted) {
        media.dataset.extWasMuted = media.muted ? "1" : "0";
        media.dataset.extMuted = "1";
      }
      media.muted = true;
      media.volume = 0;
    } else if (media.dataset.extMuted === "1") {
      media.muted = media.dataset.extWasMuted === "1";
      media.volume = 1;
      delete media.dataset.extMuted;
      delete media.dataset.extWasMuted;
    }
  }

  const observer = new MutationObserver(handleAds);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  setInterval(handleAds, 400);
})();

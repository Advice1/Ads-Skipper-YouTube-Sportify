// Auto-clicks YouTube's skip button and mutes/fast-forwards unskippable ads.
(function () {
  let enabled = true;

  chrome.storage.local.get(["ytEnabled"], (r) => {
    enabled = r.ytEnabled !== false;
  });
  chrome.storage.onChanged.addListener((changes) => {
    if (changes.ytEnabled) enabled = changes.ytEnabled.newValue;
  });

  const SKIP_SELECTORS = [
    ".ytp-ad-skip-button",
    ".ytp-ad-skip-button-modern",
    ".ytp-skip-ad-button",
    "button.ytp-ad-overlay-close-button",
  ];

  function clickSkipButtons() {
    if (!enabled) return;
    for (const sel of SKIP_SELECTORS) {
      document.querySelectorAll(sel).forEach((btn) => {
        try {
          btn.click();
        } catch (e) {}
      });
    }
  }

  function handleUnskippableAds() {
    if (!enabled) return;
    const video = document.querySelector("video");
    if (!video) return;

    const adShowing = document.querySelector(
      ".ad-showing, .ytp-ad-player-overlay, .ytp-ad-text, .ytp-ad-preview-container"
    );

    if (adShowing) {
      // Remember the user's real mute state once, then mute for the ad.
      if (!video.dataset.extMuted) {
        video.dataset.extWasMuted = video.muted ? "1" : "0";
        video.dataset.extMuted = "1";
      }
      video.muted = true;

      // Some unskippable ads still allow seeking — jump to the end if so.
      if (video.duration && isFinite(video.duration) && video.duration < 120) {
        try {
          video.currentTime = video.duration;
        } catch (e) {}
      }
    } else if (video.dataset.extMuted === "1") {
      // Ad's over — restore whatever the user's mute state was before.
      video.muted = video.dataset.extWasMuted === "1";
      delete video.dataset.extMuted;
      delete video.dataset.extWasMuted;
    }
  }

  function tick() {
    clickSkipButtons();
    handleUnskippableAds();
  }

  const observer = new MutationObserver(tick);
  observer.observe(document.documentElement, { childList: true, subtree: true });

  // MutationObserver can miss timing-based button appearances, so also poll.
  setInterval(tick, 400);
})();

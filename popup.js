const yt = document.getElementById("yt");
const sp = document.getElementById("sp");

chrome.storage.local.get(["ytEnabled", "spEnabled"], (r) => {
  yt.checked = r.ytEnabled !== false;
  sp.checked = r.spEnabled !== false;
});

yt.addEventListener("change", () => {
  chrome.storage.local.set({ ytEnabled: yt.checked });
});

sp.addEventListener("change", () => {
  chrome.storage.local.set({ spEnabled: sp.checked });
});

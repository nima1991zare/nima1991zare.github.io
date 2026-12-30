/* Built by Nima Zare - https://nimabuild.podu.dev/ */
(function () {
  "use strict";

  var video = document.getElementById("glass-video");
  var shell = document.querySelector(".video-shell");
  var stream = "https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8";

  function fallback() {
    if (video) video.style.display = "none";
    if (shell) shell.classList.add("video-failed");
  }

  try {
    if (video && window.Hls && window.Hls.isSupported()) {
      var hls = new window.Hls({ enableWorker: false });
      hls.loadSource(stream);
      hls.attachMedia(video);
      hls.on(window.Hls.Events.MANIFEST_PARSED, function () {
        var play = video.play();
        if (play && play.catch) play.catch(fallback);
      });
      hls.on(window.Hls.Events.ERROR, function (event, data) {
        if (data && data.fatal) fallback();
      });
    } else if (video && video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = stream;
      var p = video.play();
      if (p && p.catch) p.catch(fallback);
    } else {
      fallback();
    }
  } catch (e) { fallback(); }

  var menu = document.getElementById("glass-mobile-menu");
  var open = document.getElementById("glass-menu-btn");
  var close = document.getElementById("glass-mobile-close");

  function setMenu(state) {
    if (!menu || !open) return;
    menu.classList.toggle("open", state);
    menu.setAttribute("aria-hidden", state ? "false" : "true");
    open.setAttribute("aria-expanded", state ? "true" : "false");
    document.body.style.overflow = state ? "hidden" : "";
    if (state && close) close.focus();
  }

  if (open) open.addEventListener("click", function () { setMenu(true); });
  if (close) close.addEventListener("click", function () { setMenu(false); open.focus(); });
  if (menu) menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu && menu.classList.contains("open")) {
      setMenu(false);
      if (open) open.focus();
    }
  });
})();

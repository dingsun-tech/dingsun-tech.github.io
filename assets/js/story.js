(function () {
  // Menu toggle for pages that do not load app.js
  if (document.body.classList.contains("st-standalone")) {
    var btn = document.querySelector("[data-menu-toggle]");
    var wrap = document.querySelector("[data-nav-wrap]");
    if (btn && wrap) {
      btn.addEventListener("click", function () {
        var open = wrap.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
  }
  // Video slots: show a poster, load YouTube (privacy-enhanced) only after a click
  document.querySelectorAll("[data-film]").forEach(function (box) {
    var b = box.querySelector("button");
    if (!b) return;
    b.addEventListener("click", function () {
      var id = box.getAttribute("data-youtube-id");
      if (!id) { box.classList.add("is-soon"); return; }
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
      f.title = box.getAttribute("data-title") || "Video";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      box.innerHTML = "";
      box.appendChild(f);
    });
  });
})();

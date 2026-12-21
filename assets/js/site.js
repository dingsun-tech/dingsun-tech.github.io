/* DINGSUN site v2.3: mobile menu, and remembering the language the visitor picks. No cookies, no tracking. */
(function () {
  var btn = document.querySelector("[data-menu]");
  var menu = document.getElementById("menu");
  if (btn && menu) {
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  }
  var links = document.querySelectorAll(".lang a[lang]");
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () {
      try { localStorage.setItem("dsLang", this.getAttribute("lang")); } catch (e) {}
    });
  }
})();

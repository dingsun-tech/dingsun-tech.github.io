/* DINGSUN site v2.3: mobile menu only. No cookies, no tracking. */
(function () {
  var btn = document.querySelector("[data-menu]");
  var menu = document.getElementById("menu");
  if (!btn || !menu) return;
  btn.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
})();

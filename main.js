(function () {
  var hd = document.querySelector(".hd");
  var btn = document.querySelector(".menu-toggle");
  if (!hd || !btn) return;
  btn.addEventListener("click", function () {
    var open = hd.classList.toggle("nav-open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && hd.classList.contains("nav-open")) { hd.classList.remove("nav-open"); btn.setAttribute("aria-expanded", "false"); }
  });
})();

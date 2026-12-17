(function () {
  "use strict";
  var root = document.documentElement;
  try {
    if (sessionStorage.getItem("atlys-intro") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    sessionStorage.setItem("atlys-intro", "1");
  } catch (e) {
    return;
  }
  root.classList.add("intro-on");
  function close() {
    var el = document.getElementById("intro");
    if (el && !el.classList.contains("is-out")) el.classList.add("is-out");
    setTimeout(finish, 270);
  }
  function finish() {
    root.classList.remove("intro-on");
    document.removeEventListener("keydown", close);
  }
  document.addEventListener("keydown", close);
  document.addEventListener("DOMContentLoaded", function () {
    var el = document.getElementById("intro");
    if (!el) return finish();
    setTimeout(function () {
      var g = el.querySelector("[filter]");
      if (g) g.removeAttribute("filter");
    }, 1340);
    el.addEventListener("click", close);
    el.addEventListener("touchstart", close, { passive: true });
  });
  setTimeout(finish, 1800);
})();

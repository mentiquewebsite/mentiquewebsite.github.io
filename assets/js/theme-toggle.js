/* Shared light/dark toggle for app pages — mirrors the homepage (localStorage key "mq-theme"). */
(function () {
  function isDark() {
    var a = document.documentElement.getAttribute("data-theme");
    return a ? a === "dark" : !matchMedia("(prefers-color-scheme: light)").matches;
  }
  var btn = document.getElementById("themeBtn");
  if (!btn) return;
  function sync() { btn.setAttribute("aria-checked", isDark() ? "true" : "false"); }
  sync();
  btn.addEventListener("click", function () {
    var n = isDark() ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", n);
    try { localStorage.setItem("mq-theme", n); } catch (e) {}
    sync();
  });
  try { matchMedia("(prefers-color-scheme: light)").addEventListener("change", sync); } catch (e) {}
})();

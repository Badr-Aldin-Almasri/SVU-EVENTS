/** سلوك مشترك: الوضع الليلي، زر العودة لأعلى، حفظ المظهر في localStorage */
(function () {
  var THEME_KEY = "vu-events-theme";

  function applyTheme(dark) {
    document.body.classList.toggle("theme-dark", dark);
    var btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.textContent = dark ? "☀️" : "🌙";
      btn.setAttribute("title", dark ? "الوضع الفاتح" : "الوضع الليلي");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark") applyTheme(true);

    var themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = !document.body.classList.contains("theme-dark");
        applyTheme(next);
        localStorage.setItem(THEME_KEY, next ? "dark" : "light");
      });
    }

    var scrollBtn = document.getElementById("scrollTopBtn");
    if (scrollBtn) {
      window.addEventListener(
        "scroll",
        function () {
          if (window.scrollY > 400) scrollBtn.classList.add("visible");
          else scrollBtn.classList.remove("visible");
        },
        { passive: true }
      );
      scrollBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  });
})();

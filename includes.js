/* Shared partial includes + mobile menu toggle.
 * Single source of truth: partials/header.html, partials/footer.html.
 * Requires HTTP(S): fetch() is not available on file:// URLs. */
function buttonToggle(x) {
  x.classList.toggle("toggle");
  var open = x.classList.contains("toggle");
  x.setAttribute("aria-expanded", open ? "true" : "false");
  x.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-include]").forEach(function (el) {
    var path = el.getAttribute("data-include");
    fetch(path)
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      })
      .then(function (html) {
        el.outerHTML = html;
      })
      .catch(function (err) {
        console.warn("include failed:", path, err);
      });
  });

  document.querySelectorAll(".lines-button").forEach(function (el) {
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        buttonToggle(el);
      }
    });
  });
});

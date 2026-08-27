(function () {
  "use strict";

  var body = document.body;
  var menuButton = document.querySelector(".menu-toggle");
  var navigation = document.getElementById("site-navigation");

  body.classList.add("js-enabled");

  if (menuButton && navigation) {
    var setMenuOpen = function (isOpen) {
      navigation.classList.toggle("is-open", isOpen);
      menuButton.setAttribute("aria-expanded", String(isOpen));
    };

    setMenuOpen(false);

    menuButton.addEventListener("click", function () {
      var isOpen = menuButton.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    navigation.querySelectorAll("a[href^='#']").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuButton.focus();
      }
    });
  }

  var copyButton = document.getElementById("copy-bibtex");
  var bibtex = document.getElementById("bibtex-text");
  var copyStatus = document.getElementById("copy-status");

  if (copyButton && bibtex && copyStatus) {
    copyButton.addEventListener("click", function () {
      var citation = bibtex.textContent;
      var copy = navigator.clipboard && navigator.clipboard.writeText
        ? navigator.clipboard.writeText(citation)
        : Promise.reject(new Error("Clipboard API unavailable"));

      copy.then(function () {
        copyStatus.textContent = "Copied";
      }).catch(function () {
        copyStatus.textContent = "Copy failed - select the BibTeX manually";
      });
    });
  }
}());

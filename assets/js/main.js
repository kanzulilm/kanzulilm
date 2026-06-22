(function () {
  "use strict";

  /* ---------- PWA service worker registration ---------- */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js").catch(function () {
        /* fails silently if unsupported — site still works without it */
      });
    });
  }

  /* ---------- Sidebar open/close (mobile) ---------- */
  var toggle = document.getElementById("sidebarToggle");
  var sidebar = document.getElementById("sidebar");

  if (toggle && sidebar) {
    toggle.addEventListener("click", function () {
      var isOpen = sidebar.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  /* ---------- Accordion ---------- */
  var triggers = document.querySelectorAll(".accordion-trigger");
  triggers.forEach(function (trigger) {
    var panel = trigger.nextElementSibling;
    trigger.addEventListener("click", function () {
      var expanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (panel) {
        panel.style.maxHeight = expanded ? null : panel.scrollHeight + "px";
      }
    });
  });

  /* ---------- Client-side search ---------- */
  var searchInput = document.getElementById("siteSearch");
  var resultsList = document.getElementById("siteSearchResults");
  var searchIndex = null;

  function loadIndex() {
    if (searchIndex) return Promise.resolve(searchIndex);
    return fetch("/search-index.json")
      .then(function (res) { return res.json(); })
      .then(function (data) {
        searchIndex = data;
        return data;
      })
      .catch(function () {
        searchIndex = [];
        return searchIndex;
      });
  }

  function renderResults(matches) {
    resultsList.innerHTML = "";
    if (matches.length === 0) {
      var li = document.createElement("li");
      li.className = "sidebar-search__empty";
      li.textContent = "No matching articles.";
      resultsList.appendChild(li);
      resultsList.hidden = false;
      return;
    }
    matches.slice(0, 8).forEach(function (item) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = item.url;
      a.textContent = item.title;
      li.appendChild(a);
      resultsList.appendChild(li);
    });
    resultsList.hidden = false;
  }

  if (searchInput && resultsList) {
    searchInput.addEventListener("input", function () {
      var query = searchInput.value.trim().toLowerCase();
      if (query.length < 2) {
        resultsList.hidden = true;
        resultsList.innerHTML = "";
        return;
      }
      loadIndex().then(function (data) {
        var matches = data.filter(function (item) {
          return (
            (item.title && item.title.toLowerCase().indexOf(query) !== -1) ||
            (item.title_ur && item.title_ur.indexOf(query) !== -1) ||
            (item.category && item.category.toLowerCase().indexOf(query) !== -1)
          );
        });
        renderResults(matches);
      });
    });

    document.addEventListener("click", function (e) {
      if (!searchInput.contains(e.target) && !resultsList.contains(e.target)) {
        resultsList.hidden = true;
      }
    });
  }
})();

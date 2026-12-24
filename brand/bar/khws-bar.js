/* The docs.khws.io bar and project switcher for sites that are not built with
 * Docyard. It fills the bar ([data-khws-bar]) and the menu of the switcher
 * ([data-khws-switch]) from /sites.json, which the build of docs.khws.io
 * writes from `[family]` in docyard.toml, so the sites and the links are listed
 * in one place. The last list is kept in the browser, so a page after the
 * first shows the bar without waiting for the request. */
(function () {
  "use strict";

  var SITES_URL = "/sites.json";
  var CACHE_KEY = "khws-sites";
  // The bar belongs to the documentation, so its link to docs.khws.io is the
  // current one.
  var DOCS_HOST = "docs.khws.io";

  var CHECK =
    '<svg class="khws-switch-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  function el(tag, className, attrs) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    Object.keys(attrs || {}).forEach(function (key) {
      node.setAttribute(key, attrs[key]);
    });
    return node;
  }

  // The page's path with a trailing slash and no index file, to compare with
  // the path of a site's address.
  function here() {
    var path = location.pathname.replace(/index\.html$/, "");
    return path.endsWith("/") ? path : path + "/";
  }

  function renderBar(root, network) {
    var inner = root.querySelector(".khws-bar-inner");
    if (!inner || !network) return;
    inner.textContent = "";
    var name = el("a", "khws-bar-name", { href: network.url || "/" });
    name.textContent = network.mark || "";
    inner.appendChild(name);
    var links = el("nav", "khws-bar-links", { "aria-label": network.mark || "" });
    (network.links || []).forEach(function (link) {
      var a = el("a", "", { href: link.to });
      a.textContent = link.label;
      if (new URL(link.to).hostname === DOCS_HOST) {
        a.setAttribute("aria-current", "true");
      }
      links.appendChild(a);
    });
    inner.appendChild(links);
  }

  function renderMenu(root, sites) {
    var old = root.querySelector(".khws-switch-menu");
    if (old) old.remove();
    var button = root.querySelector(".khws-switch-btn");
    if (!button || !sites || !sites.length) return;

    var menu = el("ul", "khws-switch-menu", { role: "menu" });
    menu.hidden = true;
    var current = here();
    sites.forEach(function (site) {
      var item = el("li", "", { role: "none" });
      var link = el("a", "", { href: site.to, role: "menuitem" });
      var label = el("span");
      label.textContent = site.label;
      link.appendChild(label);
      if (new URL(site.to).pathname === current) {
        link.setAttribute("aria-current", "true");
        link.insertAdjacentHTML("beforeend", CHECK);
      }
      item.appendChild(link);
      menu.appendChild(item);
    });
    root.appendChild(menu);
    button.setAttribute("aria-expanded", "false");

    var links = menu.querySelectorAll("a");
    function open(focusIndex) {
      menu.hidden = false;
      button.setAttribute("aria-expanded", "true");
      if (focusIndex !== undefined) links[focusIndex].focus();
    }
    function close(returnFocus) {
      menu.hidden = true;
      button.setAttribute("aria-expanded", "false");
      if (returnFocus) button.focus();
    }
    button.onclick = function () {
      if (menu.hidden) open();
      else close();
    };
    button.onkeydown = function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        open(0);
      }
    };
    menu.onkeydown = function (e) {
      var i = Array.prototype.indexOf.call(links, document.activeElement);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        links[(i + 1) % links.length].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        links[(i - 1 + links.length) % links.length].focus();
      } else if (e.key === "Escape") {
        close(true);
      }
    };
    root._khwsClose = close;
  }

  function render(data) {
    document.querySelectorAll("[data-khws-bar]").forEach(function (root) {
      renderBar(root, data.network);
    });
    document.querySelectorAll("[data-khws-switch]").forEach(function (root) {
      renderMenu(root, data.sites);
    });
  }

  function init() {
    // One handler closes every open menu on an outside click or Escape.
    document.addEventListener("click", function (e) {
      document.querySelectorAll("[data-khws-switch]").forEach(function (root) {
        if (root._khwsClose && !root.contains(e.target)) root._khwsClose();
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      document.querySelectorAll("[data-khws-switch]").forEach(function (root) {
        var menu = root.querySelector(".khws-switch-menu");
        if (menu && !menu.hidden && root._khwsClose) root._khwsClose(true);
      });
    });

    try {
      var cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      if (cached) render(cached);
    } catch (e) {
      /* no stored list */
    }
    fetch(SITES_URL, { headers: { Accept: "application/json" } })
      .then(function (response) {
        if (!response.ok) throw new Error(response.status);
        return response.json();
      })
      .then(function (data) {
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(data));
        } catch (e) {
          /* storage is not available */
        }
        render(data);
      })
      .catch(function () {
        /* keep what the stored list drew, if anything */
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

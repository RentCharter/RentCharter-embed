/*!
 * rentcharter-embed — embed RentCharter's free UK rent-fairness checker
 * on any website. MIT License.
 *
 * Get a widget key (and customise the look) at:
 *   https://rentcharter.org/for-unions
 *
 * --- Script tag (auto-mounts) -------------------------------------------
 *   <div id="rentcharter-widget-YOUR_KEY"></div>
 *   <script src="https://cdn.jsdelivr.net/npm/rentcharter-embed"
 *           data-rentcharter-key="YOUR_KEY" async></script>
 *
 * --- Programmatic --------------------------------------------------------
 *   RentCharter.mount('#container', { key: 'YOUR_KEY' });
 *
 * --- Bundler / npm -------------------------------------------------------
 *   import { mount } from 'rentcharter-embed';
 *   mount(document.getElementById('container'), { key: 'YOUR_KEY' });
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.RentCharter = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var DEFAULT_BASE = "https://rentcharter.org";
  var VERSION = "0.1.0";

  function resolveTarget(target) {
    if (!target) return null;
    if (typeof target === "string") return document.querySelector(target);
    if (target.nodeType === 1) return target;
    return null;
  }

  /**
   * Create the widget iframe inside `target` and wire up auto-resize.
   * Returns the <iframe> element (or null if it couldn't be created).
   */
  function mount(target, opts) {
    opts = opts || {};
    if (typeof document === "undefined") return null;

    var el = resolveTarget(target);
    if (!el) {
      console.error("[RentCharter] mount target not found:", target);
      return null;
    }
    var key = opts.key;
    if (!key) {
      console.error(
        "[RentCharter] a `key` is required — get one at " + DEFAULT_BASE + "/for-unions",
      );
      return null;
    }

    var base = (opts.baseUrl || DEFAULT_BASE).replace(/\/+$/, "");

    var iframe = document.createElement("iframe");
    iframe.src =
      base +
      "/embed/checker?k=" +
      encodeURIComponent(key) +
      "&origin=" +
      encodeURIComponent(window.location.origin);
    iframe.title = opts.title || "Rent checker";
    iframe.loading = "lazy";
    iframe.setAttribute("scrolling", "no");
    iframe.style.width = "100%";
    iframe.style.border = "0";
    iframe.style.display = "block";
    iframe.style.overflow = "hidden";
    iframe.style.height = (opts.height ? opts.height : 560) + "px";

    el.appendChild(iframe);

    // Auto-resize: trust only height messages from the widget origin for this key.
    function onMessage(event) {
      if (event.origin !== base) return;
      var data = event.data;
      if (!data || data.type !== "rentcharter:embed:height" || data.key !== key) return;
      var h = parseInt(data.height, 10);
      if (h > 0 && h < 20000) {
        iframe.style.height = h + "px";
        if (typeof opts.onResize === "function") opts.onResize(h, iframe);
      }
    }
    window.addEventListener("message", onMessage);

    // Let callers tear the listener down: iframe.dispatchEvent(new Event('rentcharter:destroy'))
    iframe.addEventListener("rentcharter:destroy", function () {
      window.removeEventListener("message", onMessage);
      if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
    });

    return iframe;
  }

  /**
   * Auto-mount from a <script data-rentcharter-key="..."> tag. Looks for a
   * matching <div id="rentcharter-widget-KEY">, or inserts the widget right
   * after the script. Defaults to rentcharter.org unless data-base is set.
   */
  function autoInit() {
    if (typeof document === "undefined") return;

    var script =
      document.currentScript ||
      (function () {
        var all = document.getElementsByTagName("script");
        for (var i = all.length - 1; i >= 0; i--) {
          if (all[i].getAttribute && all[i].getAttribute("data-rentcharter-key")) {
            return all[i];
          }
        }
        return null;
      })();
    if (!script) return;

    var key = script.getAttribute("data-rentcharter-key");
    if (!key) return;

    // The published package can be served from any CDN, so default to
    // rentcharter.org rather than the script's own origin (override with
    // data-base for self-hosted / staging instances).
    var base = script.getAttribute("data-base") || DEFAULT_BASE;

    var container = document.getElementById("rentcharter-widget-" + key);
    if (!container) {
      container = document.createElement("div");
      container.id = "rentcharter-widget-" + key;
      if (script.parentNode) script.parentNode.insertBefore(container, script.nextSibling);
    }

    mount(container, { key: key, baseUrl: base });
  }

  // Auto-init when loaded directly via a <script> tag. In a bundler/npm
  // context there's no matching data-rentcharter-key script, so this no-ops.
  if (typeof document !== "undefined") {
    autoInit();
  }

  return { mount: mount, autoInit: autoInit, version: VERSION };
});

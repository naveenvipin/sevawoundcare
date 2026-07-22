/* ==========================================================================
   Seva Wound Care — soft-launch access gate
   --------------------------------------------------------------------------
   PURPOSE: keeps casual visitors out during soft launch while the site still
   contains placeholders. Remembers the device for 30 days after one success.

   THIS IS NOT SECURITY. The passphrase hash is in this file and this file is
   public. Anyone who opens DevTools can bypass it. Use it to avoid an
   unfinished site being browsed and indexed — nothing more. Never place
   patient information behind it.

   TO CHANGE THE PASSPHRASE: see README-PASSWORD-GATE.md
   TO REMOVE THE GATE AT PUBLIC LAUNCH: delete the two <script> lines
   referencing this file from every page, and delete this file.
   ========================================================================== */
(function () {
  "use strict";

  // FNV-1a hash of the passphrase, lowercased and trimmed.
  // Default passphrase: seva2026
  var PASS_HASH = "0xc9ea2a5a";

  var STORAGE_KEY = "swc_access_v1";
  var DAYS_VALID = 30;

  // --- hashing (matches the generator in the README) ---
  function hash(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return "0x" + h.toString(16).padStart(8, "0");
  }

  // --- already unlocked on this device? ---
  function isUnlocked() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      var rec = JSON.parse(raw);
      if (!rec || !rec.exp) return false;
      if (Date.now() > rec.exp) {
        localStorage.removeItem(STORAGE_KEY);
        return false;
      }
      return rec.h === PASS_HASH;
    } catch (e) {
      return false;
    }
  }

  function unlock() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        h: PASS_HASH,
        exp: Date.now() + DAYS_VALID * 86400000
      }));
    } catch (e) { /* private browsing — session only */ }
  }

  if (isUnlocked()) return;

  // --- hide the page until unlocked (removed if JS fails, see noscript) ---
  var style = document.createElement("style");
  style.id = "swc-gate-style";
  style.textContent = "body > *:not(#swc-gate){visibility:hidden !important}" +
                      "body{overflow:hidden !important}";
  document.documentElement.appendChild(style);

  function build() {
    var gate = document.createElement("div");
    gate.id = "swc-gate";
    gate.setAttribute("role", "dialog");
    gate.setAttribute("aria-modal", "true");
    gate.setAttribute("aria-labelledby", "swc-gate-title");
    gate.innerHTML =
      '<div class="swc-gate-card">' +
        '<img src="' + (window.SWC_GATE_ASSET_PREFIX || "") + 'assets/emblem.png" alt="" class="swc-gate-mark">' +
        '<p class="swc-gate-eyebrow">Seva Wound Care</p>' +
        '<h1 id="swc-gate-title">This site isn\'t public yet</h1>' +
        '<p class="swc-gate-sub">We\'re still putting the finishing touches on it. If you\'ve been given a passphrase, enter it below.</p>' +
        '<form id="swc-gate-form" novalidate>' +
          '<label for="swc-gate-input" class="swc-gate-label">Passphrase</label>' +
          '<input type="password" id="swc-gate-input" autocomplete="current-password" autocapitalize="off" autocorrect="off" spellcheck="false" required>' +
          '<p id="swc-gate-err" class="swc-gate-err" role="alert" hidden>That passphrase doesn\'t match. Try again.</p>' +
          '<button type="submit" class="swc-gate-btn">Enter site</button>' +
        '</form>' +
        '<p class="swc-gate-foot">Need access? Call <a href="tel:+10000000000">(000) 000-0000</a> or email <a href="mailto:contact@sevawoundcare.com">contact@sevawoundcare.com</a>.</p>' +
      '</div>';
    document.body.appendChild(gate);

    var input = document.getElementById("swc-gate-input");
    var err = document.getElementById("swc-gate-err");
    input.focus();

    document.getElementById("swc-gate-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var val = (input.value || "").trim().toLowerCase();
      if (hash(val) === PASS_HASH) {
        unlock();
        var s = document.getElementById("swc-gate-style");
        if (s) s.remove();
        gate.remove();
      } else {
        err.hidden = false;
        input.value = "";
        input.focus();
        gate.querySelector(".swc-gate-card").classList.remove("swc-shake");
        void gate.offsetWidth;
        gate.querySelector(".swc-gate-card").classList.add("swc-shake");
      }
    });

    // keep focus inside the dialog
    gate.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        var f = gate.querySelectorAll("input,button,a[href]");
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();

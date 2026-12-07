// HSTAR app download buttons (shown on the sign-in page).
// - Windows and Mac visitors get download buttons. Android and iPhone show a grey "coming soon" label.
// - Nothing is shown when the site is already open inside the HSTAR app (desktop app, Android app, installed web app).
// To change a link, edit the quotes below. Leave one empty ("") to show "coming soon" instead.
(function () {
  var BASE = "/download/";   // served by this website (server.js falls back to GitHub if the file is not uploaded yet)
  var LINKS = {
    windows: BASE + "windows",
    macArm: BASE + "mac-arm",     // Macs with M1, M2, M3, M4 chips
    macIntel: BASE + "mac-intel",     // older Macs with an Intel chip
    android: ""                           // paste the Google Play link or .apk link here when the Android app is ready
  };

  // ---- Already inside the app? Then show no download button at all. ----
  function insideApp() {
    try { if (window.HSTAR_APP) return true; } catch (e) {}                       // desktop app (set by the app itself)
    try { if (/Electron\//i.test(navigator.userAgent || "")) return true; } catch (e) {} // desktop app built with Electron (Windows and Mac)
    try { if (window.process && window.process.versions && window.process.versions.electron) return true; } catch (e) {}
    try {
      if (window.matchMedia("(display-mode: standalone)").matches ||
          window.matchMedia("(display-mode: fullscreen)").matches) return true;   // Android app and installed web app
    } catch (e) {}
    try { if (navigator.standalone) return true; } catch (e) {}                   // iPhone home-screen app
    if (/^android-app:\/\//i.test(document.referrer || "")) return true;          // opened from the Android app
    return false;
  }
  if (insideApp()) return;

  var ua = navigator.userAgent || "";
  var touchMac = /Macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1;    // iPad pretends to be a Mac
  var kind = /Android/i.test(ua) ? "android"
    : (/iPhone|iPad|iPod/i.test(ua) || touchMac) ? "ios"
    : /Windows/i.test(ua) ? "windows"
    : /Macintosh|Mac OS X/i.test(ua) ? "mac" : "";
  if (!kind) return;

  var box = document.createElement("div");
  box.style.cssText = "text-align:center;margin:20px auto 0;padding:0 20px";
  var BTN = "display:inline-block;margin:4px 6px;padding:10px 20px;border-radius:10px;font:600 14px system-ui,sans-serif;text-decoration:none;";
  var ON = "background:#2F66F0;color:#fff";
  var OFF = "background:#EEF1F6;color:#6b7280";

  function button(text, href) {
    var el = document.createElement(href ? "a" : "span");
    el.textContent = text;
    if (href) { el.href = href; el.rel = "noopener"; }
    el.style.cssText = BTN + (href ? ON : OFF);
    box.appendChild(el);
  }
  function note(text) {
    var p = document.createElement("div");
    p.textContent = text;
    p.style.cssText = "margin:8px auto 0;max-width:420px;font:13px/1.5 system-ui,sans-serif;color:#6b7280";
    box.appendChild(p);
  }

  if (kind === "windows") {
    if (LINKS.windows) {
      button("Download for Windows", LINKS.windows);
      note("If Windows says \u201Cunknown publisher\u201D, click More info, then Run anyway.");
    } else button("Windows app: coming soon");
  } else if (kind === "mac") {
    if (LINKS.macArm || LINKS.macIntel) {
      if (LINKS.macArm) button("Download for Mac (Apple Silicon)", LINKS.macArm);
      if (LINKS.macIntel) button("Download for Mac (Intel)", LINKS.macIntel);
      note("Not sure which one? Apple menu > About This Mac. Chip M1, M2, M3 or M4 means Apple Silicon. The first time, right-click the app and choose Open.");
    } else button("Mac app: coming soon");
  } else if (kind === "android") {
    if (LINKS.android) button("Get the Android app", LINKS.android);
    else button("Android app: coming soon");
  } else {
    button("iPhone app: coming soon");
  }

  var f = document.querySelector("footer");
  if (f) f.parentNode.insertBefore(box, f); else document.body.appendChild(box);
})();

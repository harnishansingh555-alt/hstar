// HSTAR: "Get the app" icon in the chat sidebar. Shown to Windows and Mac visitors only, and never inside the HSTAR app itself.
(function () {
  function insideApp() {
    try { if (window.HSTAR_APP) return true; } catch (e) {}
    try { if (/Electron\//i.test(navigator.userAgent || "")) return true; } catch (e) {}
    try { if (window.process && window.process.versions && window.process.versions.electron) return true; } catch (e) {}
    try { if (window.matchMedia("(display-mode: standalone)").matches || window.matchMedia("(display-mode: fullscreen)").matches) return true; } catch (e) {}
    try { if (navigator.standalone) return true; } catch (e) {}
    return false;
  }
  if (insideApp()) return;
  var ua = navigator.userAgent || "";
  var touch = (navigator.maxTouchPoints || 0) > 1;
  if (/Android|iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && touch)) return;
  var href = /Windows/i.test(ua) ? "/download/windows" : /Macintosh|Mac OS X/i.test(ua) ? "/download/mac-arm" : "";
  if (!href) return;
  var foot = document.querySelector(".sfoot");
  if (!foot) return;
  var pa = (document.documentElement.getAttribute("lang") || "").indexOf("pa") === 0 || /pa/.test(localStorage.getItem("lang") || "");
  var st = document.createElement("style");
  st.textContent = ".appdl{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:999px;text-decoration:none;color:inherit;font-weight:600;font-size:.92rem}" +
    ".appdl:hover{background:var(--mist)}.appdl svg{width:20px;height:20px;flex:none}";
  document.head.appendChild(st);
  var a = document.createElement("a");
  a.className = "appdl"; a.href = href; a.rel = "noopener"; a.title = "Download the HSTAR app"; a.setAttribute("aria-label", "Download the HSTAR app");
  a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"/></svg><span></span>';
  a.lastChild.textContent = pa ? "ਐਪ ਡਾਊਨਲੋਡ ਕਰੋ" : "Get the app";
  foot.insertBefore(a, foot.firstChild);
})();

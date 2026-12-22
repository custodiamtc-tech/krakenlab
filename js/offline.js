/* Installs the offline copy (sw.js): after the first visit every page opens without a connection, and the next
   visit with a connection fetches whatever changed. Nothing is sent anywhere: sw.js only keeps this site's own files. */
(function () {
  if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
  const me = document.currentScript && document.currentScript.src;
  if (!me) return;
  const root = new URL("../", me);
  window.addEventListener("load", () => { navigator.serviceWorker.register(new URL("sw.js", root), { scope: root.pathname }).catch(() => {}); });
})();

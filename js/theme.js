/* Light / dark theme and palette, loaded in <head> so the page is drawn in the right colours from the start.
   "Auto" follows the device's setting; the choices are kept in this browser. */
(function () {
  const KEY = "bench-tools.theme", PAL_KEY = "bench-tools.palette", LAST_KEY = "bench-tools.last-palette";
  const MODES = ["auto", "light", "dark"], WORDS = { auto: "Auto", light: "Light", dark: "Dark" };
  const root = document.documentElement;
  const read = k => { try { return localStorage.getItem(k) || ""; } catch { return ""; } };
  const get = () => { const v = read(KEY); return MODES.includes(v) ? v : "auto"; };
  const apply = m => { if (m === "auto") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", m); };
  let mode = get();
  apply(mode);
  /* The palette. Each time the app is opened it takes another colour than the last time, and keeps it from page to page
     until the app is closed. A colour can also be fixed by its code, compared by its number, so no code is written here;
     an empty box goes back to a new colour at each opening. */
  const CODES = { 2081: "green", 2471: "red", 2366: "blue", 2144: "black", 2370: "yellow", 73674: "purple" }, NAMES = Object.values(CODES);
  const number = s => [...s].reduce((n, c) => n * 31 + c.charCodeAt(0), 0);
  const palette = v => { if (v && v !== "purple") root.setAttribute("data-palette", v); else root.removeAttribute("data-palette"); };
  function another() {
    try {
      const last = localStorage.getItem(LAST_KEY) || sessionStorage.getItem(LAST_KEY), rest = NAMES.filter(n => n !== last), v = rest[Math.floor(Math.random() * rest.length)];
      sessionStorage.setItem(LAST_KEY, v); localStorage.setItem(LAST_KEY, v); return v;
    } catch { return "purple"; }
  }
  function current() {
    const fixed = read(PAL_KEY); if (NAMES.includes(fixed)) return fixed;
    let v = ""; try { v = sessionStorage.getItem(LAST_KEY); } catch {}
    return NAMES.includes(v) ? v : another();
  }
  palette(current());
  function askPalette() {
    const d = document.createElement("dialog"); d.className = "pal";
    d.innerHTML = `<form method="dialog"><input maxlength="3" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Code"><button class="primary" value="ok">OK</button></form>`;
    d.addEventListener("close", () => { const typed = d.querySelector("input").value.trim().toUpperCase(), v = CODES[number(typed)]; d.remove();
      if (d.returnValue !== "ok" || (typed && !v)) return;
      try { if (v) localStorage.setItem(PAL_KEY, v); else localStorage.removeItem(PAL_KEY); } catch {} palette(v || another()); });
    d.addEventListener("click", e => { if (e.target === d) d.close(); });
    document.body.appendChild(d); d.showModal(); d.querySelector("input").focus();
  }
  document.addEventListener("DOMContentLoaded", () => {
    const row = document.querySelector("header.top .top-row"); if (!row) return;
    const b = document.createElement("button"); b.type = "button"; b.id = "themeBtn"; b.className = "noprint";
    const draw = () => { b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path class="half" d="M12 3.5a8.5 8.5 0 0 1 0 17z"/></svg><span>${WORDS[mode]}</span>`; b.setAttribute("aria-label", `Theme: ${mode}. Switch between automatic, light and dark`); };
    b.addEventListener("click", () => { mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length]; try { localStorage.setItem(KEY, mode); } catch {} apply(mode); draw(); });
    draw(); row.appendChild(b);
    const oct = document.querySelector(".home-top .oct"); if (!oct) return;
    let held = 0; const stop = () => clearTimeout(held);
    oct.addEventListener("pointerdown", () => { stop(); held = setTimeout(askPalette, 800); });
    ["pointerup", "pointercancel", "pointerleave"].forEach(t => oct.addEventListener(t, stop));
    oct.addEventListener("contextmenu", e => e.preventDefault());
  });
})();
/* A question asked in the page before something is lost, with two large buttons; resolves to true only when "yes" is tapped. */
function ask(question, yes, no) {
  return new Promise(res => {
    const d = document.createElement("dialog");
    d.innerHTML = `<form method="dialog"><p></p><button value="no" autofocus></button><button value="yes" class="lose"></button></form>`;
    d.querySelector("p").textContent = question; d.querySelector('[value="yes"]').textContent = yes; d.querySelector('[value="no"]').textContent = no;
    d.addEventListener("close", () => { d.remove(); res(d.returnValue === "yes"); });
    document.body.appendChild(d); d.showModal();
  });
}

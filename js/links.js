/* Links: by group, with a search box. Each opens in a new tab; "sign-in" marks those that need an account. */
(function () {
  const L = (BT.links || []).filter(l => l.url);
  let q = "";
  const match = l => !q || [l.name, l.what, l.group].join(" ").toLowerCase().includes(q);
  function render() {
    const shown = L.filter(match), groups = (BT.linkGroups || []).filter(g => shown.some(l => l.group === g));
    $("#page").innerHTML = `<div class="card noprint"><label class="field find">Find a link<input id="l-find" type="search" value="${esc(q)}" placeholder="e.g. primer, spectra, gene" autocomplete="off"></label>
      <p class="note">${L.length} links; each opens in a new tab. <span class="chip warn">sign-in</span> needs an account.</p></div>
      ${groups.length ? groups.map(g => `<div class="card"><h2>${esc(g)}</h2><ul class="linklist">${shown.filter(l => l.group === g).map(l =>
        `<li><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(l.name)} <span aria-hidden="true">↗</span></span>${l.signin ? '<span class="chip warn">sign-in</span>' : ""}${l.what ? `<span class="note">${esc(l.what)}</span>` : ""}</a></li>`).join("")}</ul></div>`).join("")
        : `<div class="card"><p class="note">No link matches.</p></div>`}`;
    const f = $("#l-find"); f.addEventListener("input", () => { const pos = f.selectionStart; q = f.value.trim().toLowerCase(); render(); const g = $("#l-find"); g.focus(); g.setSelectionRange(pos, pos); });
  }
  render();
})();

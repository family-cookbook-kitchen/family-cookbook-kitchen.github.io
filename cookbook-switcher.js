/* Cookbook switcher. To add a cookbook, add one line to BOOKS and add
   <script src="/cookbook-switcher.js" defer></script> to that site's index.html. */
(function () {
  var BOOKS = [
    { name: "Brooks Family Cookbook", url: "/" },
    { name: "Jonah's Recipes", url: "/jonahs-favorite-recipes/" }
  ];
  function init() {
    var header = document.querySelector("header.site");
    if (!header || document.getElementById("cbSwitch")) return;
    var p = location.pathname, cur = BOOKS[0], best = -1;
    BOOKS.forEach(function (b) {
      if (p.indexOf(b.url) === 0 && b.url.length > best) { cur = b; best = b.url.length; }
    });
    var st = document.createElement("style");
    st.textContent = "header.site{position:relative}" +
      "#cbSwitch{position:absolute;top:8px;right:10px;margin:0;text-align:left;font-style:normal}" +
      "#cbBtn{background:none;border:0;color:var(--muted);opacity:.7;padding:6px 8px;border-radius:6px;cursor:pointer;line-height:0}" +
      "#cbBtn:hover,#cbBtn[aria-expanded=true]{opacity:1;background:rgba(0,0,0,.06)}" +
      "#cbMenu{position:absolute;top:100%;right:0;min-width:200px;background:#fff;color:var(--ink);border:1px solid var(--line);border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,.12);padding:4px;z-index:50}" +
      "#cbMenu[hidden]{display:none}" +
      "#cbMenu .cbh{font-size:.7rem;letter-spacing:.8px;text-transform:uppercase;color:var(--muted);padding:6px 10px 2px}" +
      "#cbMenu a{display:block;padding:8px 10px;border-radius:6px;color:inherit;text-decoration:none;font-size:.95rem}" +
      "#cbMenu a:hover{background:rgba(0,0,0,.06)}" +
      "#cbMenu a[aria-current=page]{font-weight:700;cursor:default}" +
      "@media(max-width:600px){header.site{padding-top:56px}}" +
      "@media print{#cbSwitch{display:none}}";
    document.head.appendChild(st);
    var wrap = document.createElement("div");
    wrap.id = "cbSwitch";
    var btn = document.createElement("button");
    btn.id = "cbBtn"; btn.type = "button";
    btn.setAttribute("aria-label", "Switch cookbook");
    btn.setAttribute("aria-haspopup", "true");
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>';
    var menu = document.createElement("div");
    menu.id = "cbMenu"; menu.hidden = true;
    var h = document.createElement("div");
    h.className = "cbh"; h.textContent = "Cookbooks";
    menu.appendChild(h);
    BOOKS.forEach(function (b) {
      var a = document.createElement("a");
      a.href = b.url; a.textContent = b.name;
      if (b === cur) a.setAttribute("aria-current", "page");
      menu.appendChild(a);
    });
    function setOpen(o) { menu.hidden = !o; btn.setAttribute("aria-expanded", o ? "true" : "false"); }
    btn.addEventListener("click", function (e) { e.stopPropagation(); setOpen(menu.hidden); });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    wrap.appendChild(btn); wrap.appendChild(menu);
    header.insertBefore(wrap, header.firstChild);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

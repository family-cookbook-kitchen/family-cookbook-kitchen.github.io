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
    st.textContent = "header.site{position:relative}#cbSwitch{position:absolute;top:12px;right:16px;margin:0}" +
      "#cbSwitch select{font:inherit;font-size:.85rem;color:var(--ink);background:#fff;border:1px solid var(--line);border-radius:6px;padding:4px 8px;max-width:200px;cursor:pointer}" +
      "@media print{#cbSwitch{display:none}}";
    document.head.appendChild(st);
    var wrap = document.createElement("div");
    wrap.id = "cbSwitch";
    var sel = document.createElement("select");
    sel.setAttribute("aria-label", "Switch cookbook");
    BOOKS.forEach(function (b) {
      var o = document.createElement("option");
      o.value = b.url; o.textContent = b.name;
      if (b === cur) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener("change", function () { location.href = sel.value; });
    wrap.appendChild(sel);
    header.insertBefore(wrap, header.firstChild);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

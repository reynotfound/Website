/**
 * Client-only shop filters and cart-style selection UI (no checkout backend).
 */
(function () {
  function initShop(root) {
    const tabs = root.querySelectorAll(".shop-ui-tab");
    const cards = root.querySelectorAll(".shop-ui-card");

    function applyFilter(cat) {
      cards.forEach((card) => {
        const c = card.getAttribute("data-shop-category") || "all";
        card.hidden = !(cat === "all" || c === cat);
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const cat = tab.getAttribute("data-filter") || "all";
        tabs.forEach((t) => {
          t.classList.toggle("shop-ui-tab-active", t === tab);
          t.setAttribute("aria-selected", String(t === tab));
        });
        applyFilter(cat);
      });
    });

    applyFilter("all");
  }

  function boot() {
    document.querySelectorAll("[data-pu-shop-ui]").forEach(initShop);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

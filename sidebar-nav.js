/**
 * Injects hover sidebar (desktop) and platform hub links into #navLinks (mobile).
 * Uses root-relative hrefs (e.g. /hub.html) so links work on Vercel and from any path.
 */
(function () {
  const LINKS = [
    { href: "/hub.html", label: "Hub", icon: "◆" },
    { href: "/discord.html", label: "Discord", icon: "💬" },
    { href: "/minecraft.html", label: "Minecraft", icon: "⛏" },
    { href: "/pugame.html", label: "PU Game", icon: "🎮" },
    { href: "/roblox.html", label: "Roblox", icon: "◉" },
    { href: "/buying.html", label: "Purchase Policy", icon: "🧾" },
  ];

  function currentPageFilename() {
    const path = (window.location.pathname || "").replace(/\/+$/, "");
    let last = path.split("/").pop() || "";
    if (last.includes(".")) return last.toLowerCase();

    const slug = last.toLowerCase();
    const slugToFile = {
      hub: "hub.html",
      minecraft: "minecraft.html",
      discord: "discord.html",
      roblox: "roblox.html",
      pugame: "pugame.html",
      shop: "shop.html",
      tos: "tos.html",
      policy: "policy.html",
      buying: "buying.html",
    };
    if (slug && slugToFile[slug]) return slugToFile[slug];

    if (!slug) return "index.html";
    return "index.html";
  }

  // Sidebar is shown on all pages.
  function skipPlatformSidebar() {
    return false;
  }

  function linkTargetName(href) {
    return href.replace(/^\//, "").split("?")[0] || "";
  }

  function isActiveHubLink(entry, file) {
    const target = linkTargetName(entry.href);
    if (file === target) return true;
    if (target === "hub.html" && (file === "" || file === "index.html")) return true;
    return false;
  }

  function buildSideLink(entry) {
    const a = document.createElement("a");
    a.href = entry.href;
    a.className = "pu-side-link";
    const file = currentPageFilename();
    if (isActiveHubLink(entry, file)) {
      a.setAttribute("aria-current", "page");
    }
    const icon = document.createElement("span");
    icon.className = "pu-side-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = entry.icon;
    const text = document.createElement("span");
    text.textContent = entry.label;
    a.append(icon, text);
    return a;
  }

  function mountSidebar() {
    if (document.querySelector(".pu-sidebar-dock")) return;

    const dock = document.createElement("div");
    dock.className = "pu-sidebar-dock";
    dock.setAttribute("aria-label", "Platform navigation");

    const tab = document.createElement("div");
    tab.className = "pu-sidebar-tab";
    tab.setAttribute("role", "presentation");
    const chev = document.createElement("span");
    chev.className = "pu-sidebar-chevron";
    chev.textContent = "›";
    chev.setAttribute("aria-hidden", "true");
    tab.appendChild(chev);

    const panel = document.createElement("nav");
    panel.className = "pu-sidebar-panel";
    const label = document.createElement("p");
    label.className = "pu-sidebar-label";
    label.textContent = "Jump";
    panel.appendChild(label);
    LINKS.forEach((entry) => panel.appendChild(buildSideLink(entry)));

    dock.append(tab, panel);
    document.body.appendChild(dock);
  }

  function mountMobileHub() {
    const navLinks = document.getElementById("navLinks");
    if (!navLinks || navLinks.querySelector(".pu-hub-block")) return;

    const block = document.createElement("div");
    block.className = "pu-hub-block";
    const title = document.createElement("p");
    title.className = "pu-hub-block-title";
    title.textContent = "Jump";
    block.appendChild(title);

    const file = currentPageFilename();
    LINKS.forEach((entry) => {
      const a = document.createElement("a");
      a.href = entry.href;
      a.className = "pu-hub-link";
      if (isActiveHubLink(entry, file)) {
        a.setAttribute("aria-current", "page");
      }
      const icon = document.createElement("span");
      icon.className = "pu-side-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = entry.icon;
      const text = document.createElement("span");
      text.textContent = entry.label;
      a.append(icon, text);
      block.appendChild(a);
    });

    navLinks.insertBefore(block, navLinks.firstChild);
  }

  function boot() {
    try {
      mountSidebar();
      mountMobileHub();
    } catch (err) {
      console.error("[sidebar-nav]", err);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

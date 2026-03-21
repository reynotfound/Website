/**
 * Injects hover sidebar (desktop) and platform hub links into #navLinks (mobile).
 * Expects pages under /pages/ with sibling hrefs like hub.html.
 */
(function () {
  const LINKS = [
    { href: "hub.html", label: "Hub", icon: "◆" },
    { href: "discord.html", label: "Discord", icon: "💬" },
    { href: "minecraft.html", label: "Minecraft", icon: "⛏" },
    { href: "pugame.html", label: "PU Game", icon: "🎮" },
    { href: "roblox.html", label: "Roblox", icon: "◉" },
  ];

  function currentPageFilename() {
    const path = window.location.pathname || "";
    let last = path.split("/").pop() || "";
    if (!last || !last.includes(".")) last = "index.html";
    return last;
  }

  function buildSideLink(entry) {
    const a = document.createElement("a");
    a.href = entry.href;
    a.className = "pu-side-link";
    const file = currentPageFilename();
    if (file === entry.href || (entry.href === "hub.html" && (file === "" || file === "index.html"))) {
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
    label.textContent = "Platforms";
    panel.appendChild(label);
    LINKS.forEach((entry) => panel.appendChild(buildSideLink(entry)));

    dock.append(tab, panel);
    document.body.insertBefore(dock, document.body.firstChild);
  }

  function mountMobileHub() {
    const navLinks = document.getElementById("navLinks");
    if (!navLinks || navLinks.querySelector(".pu-hub-block")) return;

    const block = document.createElement("div");
    block.className = "pu-hub-block";
    const title = document.createElement("p");
    title.className = "pu-hub-block-title";
    title.textContent = "Platforms";
    block.appendChild(title);

    const file = currentPageFilename();
    LINKS.forEach((entry) => {
      const a = document.createElement("a");
      a.href = entry.href;
      a.className = "pu-hub-link";
      if (file === entry.href || (entry.href === "hub.html" && (file === "" || file === "index.html"))) {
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

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      mountSidebar();
      mountMobileHub();
    });
  } else {
    mountSidebar();
    mountMobileHub();
  }
})();

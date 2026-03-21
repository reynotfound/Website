const navLinks = document.querySelectorAll(".nav-link");
const navMenu = document.getElementById("navLinks");
const hamburger = document.querySelector(".hamburger");
const sections = document.querySelectorAll("main section");
const revealItems = document.querySelectorAll(".reveal");
const staggerItems = document.querySelectorAll(".stagger");
const heroTitle = document.querySelector(".glitch-target");
const typingLine = document.querySelector(".typing-line");

function getFixedHeaderOffset() {
  const header = document.querySelector(".site-header");
  if (header) {
    const h = header.getBoundingClientRect().height;
    return Math.round(h + 16);
  }
  const nav = document.querySelector(".main-nav");
  if (nav) {
    return Math.round(nav.getBoundingClientRect().height + 12);
  }
  return 100;
}

function scrollElementIntoViewWithOffset(el) {
  const y = el.getBoundingClientRect().top + window.scrollY - getFixedHeaderOffset();
  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
}

function closeMobileNav() {
  navMenu?.classList.remove("open");
  hamburger?.setAttribute("aria-expanded", "false");
}

/**
 * Same-document #hash links (nav, hero buttons, footer): offset for fixed header.
 * Cross-page links (e.g. index.html#minecraft) rely on html { scroll-padding-top }.
 */
function initInPageHashScroll() {
  document.addEventListener(
    "click",
    (e) => {
      const link = e.target.closest("a[href]");
      if (!link || link.target === "_blank") return;

      let url;
      try {
        url = new URL(link.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      const hash = url.hash;
      if (!hash || hash === "#") return;

      const id = decodeURIComponent(hash.slice(1));
      const target = document.getElementById(id);
      if (!target) return;

      const here = new URL(window.location.href);
      const logicalPageKey = (pathname) => {
        const clean = (pathname || "").replace(/\/+$/, "").toLowerCase() || "/";
        let seg = clean.split("/").pop() || "";
        if (!seg || seg === "index.html") return "hub";
        if (seg.endsWith(".html")) seg = seg.slice(0, -5);
        if (seg === "index") return "hub";
        return seg;
      };
      const samePage =
        logicalPageKey(url.pathname) === logicalPageKey(here.pathname) &&
        url.search === here.search;

      if (!samePage) return;

      e.preventDefault();
      e.stopPropagation();
      scrollElementIntoViewWithOffset(target);
      closeMobileNav();
    },
    true
  );
}

function initHamburger() {
  if (!hamburger || !navMenu) return;
  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });
}

function initActiveSectionHighlight() {
  if (!sections.length || !navLinks.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        if (!id) return;
        navLinks.forEach((link) => {
          const href = link.getAttribute("href") || "";
          if (!href.startsWith("#")) return;
          const match = href === `#${id}`;
          link.classList.toggle("active", match);
        });
      });
    },
    { threshold: 0.45 }
  );
  sections.forEach((section) => {
    if (!section.id) return;
    observer.observe(section);
  });
}

function initRevealAnimations() {
  const observer = new IntersectionObserver(
    (entries, io) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
  );
  revealItems.forEach((item) => observer.observe(item));

  const staggerObserver = new IntersectionObserver(
    (entries, io) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const parent = entry.target.parentElement;
        if (!parent) return;
        const siblings = [...parent.querySelectorAll(".stagger")];
        siblings.forEach((el, index) => {
          setTimeout(() => el.classList.add("visible"), index * 120);
        });
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.3 }
  );
  staggerItems.forEach((item) => staggerObserver.observe(item));
}

function initTitleGlitch() {
  if (!heroTitle) return;
  const trigger = () => {
    heroTitle.classList.add("glitch-active");
    setTimeout(() => heroTitle.classList.remove("glitch-active"), 220);
    setTimeout(trigger, 1800 + Math.random() * 2500);
  };
  setTimeout(trigger, 1200);
}

function initTypingAnimation() {
  if (!typingLine) return;
  const fullText = typingLine.textContent.trim();
  typingLine.textContent = "";
  if (!fullText.length) return;
  let index = 0;
  const timer = setInterval(() => {
    typingLine.textContent += fullText[index];
    index += 1;
    if (index >= fullText.length) {
      clearInterval(timer);
      setTimeout(() => {
        typingLine.style.borderRightColor = "transparent";
      }, 700);
    }
  }, 25);
}

function initParticlesBackground() {
  if (typeof tsParticles === "undefined") return;
  if (!document.getElementById("particles")) return;
  try {
    tsParticles.load("particles", {
      background: { color: "transparent" },
      particles: {
        number: { value: 90, density: { enable: true, area: 900 } },
        color: { value: ["#00f5ff", "#8d4bff"] },
        links: {
          enable: true,
          distance: 140,
          color: "#8d4bff",
          opacity: 0.24,
          width: 1
        },
        move: { enable: true, speed: 0.7, outModes: "out" },
        opacity: { value: 0.6 },
        size: { value: { min: 1, max: 2.8 } }
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: "grab" },
          onClick: { enable: true, mode: "push" }
        },
        modes: {
          grab: { distance: 150, links: { opacity: 0.45 } },
          push: { quantity: 2 }
        }
      },
      detectRetina: true
    });
  } catch (err) {
    console.warn("[particles]", err);
  }
}

function teamImageBase() {
  if (window.location.protocol === "file:") {
    const p = window.location.pathname.replace(/\\/g, "/") || "";
    if (p.includes("/pages/") || /pages\//i.test(p)) return "../Images/team/";
    return "Images/team/";
  }
  return "/Images/team/";
}

function safeRun(name, fn) {
  try {
    fn();
  } catch (err) {
    console.error(`[${name}]`, err);
  }
}

safeRun("hamburger", initHamburger);
safeRun("hash-scroll", initInPageHashScroll);
safeRun("section-highlight", initActiveSectionHighlight);
safeRun("reveal", initRevealAnimations);
safeRun("glitch", initTitleGlitch);
safeRun("typing", initTypingAnimation);
safeRun("particles", initParticlesBackground);

function initTeamCarousel() {
  const staffMembers = [
    { name: "Sero", role: "Owner", image: "sero.png", bio: "Leads vision, strategic direction, and top-level quality across all community systems." },
    { name: "Pooda", role: "Co Owner", image: "pooda.png", bio: "Handles moderation operations, structure updates, and platform stability." },
    { name: "Keovo", role: "HR", image: "keovo.png", bio: "Runs engagement, events, and member experience improvements." },
    {
      name: "Rey",
      role: "PU Dev",
      image: "rey.png",
      bio: "Builds and maintains site tooling, integrations, and quality-of-life features so the hub stays fast, safe, and easy to use."
    },
    {
      name: "James",
      role: "Head Admin",
      image: "james.png",
      bio: "Coordinates admin coverage, escalations, and day-to-day enforcement so rules stay consistent and members get fair outcomes."
    },
    {
      name: "Solana",
      role: "Head Admin",
      image: "lana.png",
      bio: "Oversees staff workflows, training, and internal standards to keep moderation calm, documented, and aligned with leadership."
    },
    {
      name: "Thorne",
      role: "Admin",
      image: "thorne.png",
      bio: "Handles in-server support, rule guidance, and incident response with a focus on clarity and de-escalation."
    },
    {
      name: "Webbslie",
      role: "Senior Moderator",
      image: "webbslie.png",
      bio: "Patrols chat and voice spaces, catches policy drift early, and helps newer moderators level up through feedback and example."
    },
    {
      name: "journey",
      role: "Community Representative",
      image: "journey.png",
      bio: "Brings member perspective into planning, surfaces feedback constructively, and helps bridge gaps between staff and the wider community."
    }
  ];
  const perView = window.innerWidth < 700 ? 1 : window.innerWidth < 980 ? 2 : 3;
  const track = document.getElementById("teamTrack");
  const prevBtn = document.getElementById("teamPrev");
  const nextBtn = document.getElementById("teamNext");
  if (!track || !nextBtn || !prevBtn) return;

  const imgBase = teamImageBase();
  const slides = [];
  for (let i = 0; i < staffMembers.length; i += perView) {
    slides.push(staffMembers.slice(i, i + perView));
  }

  slides.forEach((group) => {
    const slide = document.createElement("div");
    slide.className = "team-slide";
    group.forEach((member) => {
      const item = document.createElement("div");
      item.className = "team-item";

      const card = document.createElement("article");
      card.className = "card staff-card";
      card.innerHTML = `
        <img class="avatar" src="${imgBase}${member.image}" alt="${member.name} avatar">
        <h3>${member.name}</h3>
        <p class="role">${member.role}</p>
        <p>${member.bio}</p>
      `;

      item.appendChild(card);
      slide.appendChild(item);
    });
    track.appendChild(slide);
  });

  const slideCount = slides.length;
  let index = 0;

  function showIndex(i) {
    index = (i + slideCount) % slideCount;
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  prevBtn.addEventListener("click", () => {
    showIndex(index - 1);
  });

  nextBtn.addEventListener("click", () => {
    showIndex(index + 1);
  });

  if (slideCount <= 1) {
    nextBtn.style.display = "none";
    prevBtn.style.display = "none";
  }
}

safeRun("team-carousel", initTeamCarousel);

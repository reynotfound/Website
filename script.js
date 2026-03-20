const navLinks = document.querySelectorAll(".nav-link");
const navMenu = document.getElementById("navLinks");
const hamburger = document.querySelector(".hamburger");
const sections = document.querySelectorAll("main section");
const revealItems = document.querySelectorAll(".reveal");
const staggerItems = document.querySelectorAll(".stagger");
const heroTitle = document.querySelector(".glitch-target");
const typingLine = document.querySelector(".typing-line");
const playerCount = document.getElementById("playerCount");
const mcStatus = document.getElementById("mcStatus");
const mcVersion = document.getElementById("mcVersion");
const MINECRAFT_SERVER_HOST = "play.projectunderground.net";

function initHamburger() {
  if (!hamburger || !navMenu) return;
  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });
}

function initSmoothScroll() {
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      event.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      navMenu.classList.remove("open");
      hamburger?.setAttribute("aria-expanded", "false");
    });
  });
}

function initActiveSectionHighlight() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const match = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("active", match);
        });
      });
    },
    { threshold: 0.45 }
  );
  sections.forEach((section) => observer.observe(section));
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
        const siblings = [...entry.target.parentElement.querySelectorAll(".stagger")];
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

async function updateMinecraftStats() {
  if (!playerCount || !mcStatus || !mcVersion) return;
  try {
    const response = await fetch(`https://api.mcsrvstat.us/2/${MINECRAFT_SERVER_HOST}`);
    const data = await response.json();

    if (data && data.online) {
      mcStatus.textContent = "ONLINE";
      mcStatus.classList.add("online");
      playerCount.textContent = `${data.players?.online ?? 0} / ${data.players?.max ?? "?"}`;
      mcVersion.textContent = data.version || "1.21.11";
    } else {
      mcStatus.textContent = "OFFLINE";
      mcStatus.classList.remove("online");
      playerCount.textContent = "0 / 0";
    }
  } catch {
    mcStatus.textContent = "UNAVAILABLE";
    mcStatus.classList.remove("online");
    playerCount.textContent = "-- / --";
  }
}

function initParticlesBackground() {
  if (typeof tsParticles === "undefined") return;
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
}

initHamburger();
initSmoothScroll();
initActiveSectionHighlight();
initRevealAnimations();
initTitleGlitch();
initTypingAnimation();
updateMinecraftStats();
setInterval(updateMinecraftStats, 30000);
initParticlesBackground();

function initTeamCarousel() {
  const staffMembers = [
    { name: "Sero", role: "Owner", image: "team/sero.png", bio: "Leads vision, strategic direction, and top-level quality across all community systems." },
    { name: "Pooda", role: "Co Owner", image: "team/pooda.png", bio: "Handles moderation operations, structure updates, and platform stability." },
    { name: "Keovo", role: "HR", image: "team/keovo.png", bio: "Runs engagement, events, and member experience improvements." },
    { name: "Rey", role: "PU Dev", image: "team/rey.png", bio: "Add your member details here." },
    { name: "James", role: "Head Admin", image: "team/james.png", bio: "Add your member details here." },
    { name: "Solana", role: "Head Admin", image: "team/lana.png", bio: "Add your member details here." },
    { name: "Thorne", role: "Admin", image: "team/thorne.png", bio: "Add your member details here." },
    { name: "Webbslie", role: "Senior Moderator", image: "team/webbslie.png", bio: "Add your member details here." },
    { name: "journey", role: "Community Representative", image: "team/journey.png", bio: "Add your member details here." },
  ];
  const perView = window.innerWidth < 700 ? 1 : window.innerWidth < 980 ? 2 : 3;
  const track = document.getElementById('teamTrack');
  const prevBtn = document.getElementById('teamPrev');
  const nextBtn = document.getElementById('teamNext');
  if (!track || !nextBtn || !prevBtn) return;

  const slides = [];
  for (let i = 0; i < staffMembers.length; i += perView) {
    slides.push(staffMembers.slice(i, i + perView));
  }

  slides.forEach((group) => {
    const slide = document.createElement('div');
    slide.className = 'team-slide';
    group.forEach((member) => {
      const item = document.createElement('div');
      item.className = 'team-item';

      const card = document.createElement('article');
      card.className = 'card staff-card';
      card.innerHTML = `
        <img class="avatar" src="${member.image}" alt="${member.name} avatar">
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

  prevBtn.addEventListener('click', () => {
    showIndex(index - 1);
  });

  nextBtn.addEventListener('click', () => {
    showIndex(index + 1);
  });

  if (slideCount <= 1) {
    nextBtn.style.display = 'none';
    prevBtn.style.display = 'none';
  }
}

initTeamCarousel();
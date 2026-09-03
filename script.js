const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const loader = document.querySelector("[data-loader]");
const loaderVideo = document.querySelector("[data-loader-video]");

// Confirmed roster only. Missing approved headshots and LinkedIn URLs intentionally fall back safely.
const TEAM_ROSTER = {
  executives: [
    { name: "Masson Sam", title: "Co-President", image: "./assets/masson-sam.jpg", imageWidth: 768, imageHeight: 1024, linkedin: "https://www.linkedin.com/in/masson-sam", bio: "Masson is a co-president at MPowered Entrepreneurship and a University of Michigan student interested in how technology, entrepreneurship, and education can create practical impact. He works on projects that help people and organizations better understand and use emerging tools, while staying focused on building things that are genuinely useful." },
    { name: "Ivana Vera Sanchez", title: "Co-President", image: "./assets/ivana-vera-sanchez.jpg", imageWidth: 682, imageHeight: 1024, imagePosition: "center 20%", linkedin: "https://www.linkedin.com/in/ivana-vera-2217b9307", bio: "Ivana is from Mexico City. She is a sophomore majoring in Industrial and Operations Engineering with a double minor in Entrepreneurship and Environmental Engineering. Her career aspirations involve socially driven impact, entrepreneurship, optimization, machine learning, and sustainability." },
    { name: "Aleena Malik", title: "Chief Marketing Officer", image: "./assets/aleena-malik.jpg", imageWidth: 800, imageHeight: 800, imagePosition: "center 22%", linkedin: "https://www.linkedin.com/in/thealeenamalik", bio: "" },
    { name: "Halley Maglio", title: "Chief Outreach Officer", image: "./assets/halley-maglio.jpg", imageWidth: 560, imageHeight: 560, imagePosition: "center 18%", linkedin: "https://www.linkedin.com/in/halley-maglio", bio: "Halley is the Chief Outreach Officer at MPowered Entrepreneurship. She is from Pewaukee, WI, and is studying Business with a minor in entrepreneurship. In her free time, she enjoys playing tennis and competing in pageants. Halley is excited to bring new people, ideas, and connections to MPowered to ensure our campus offers the opportunity of entrepreneurial innovation to everyone." },
    { name: "Lauren Smith", title: "Chief Operating Officer", image: "./assets/lauren-smith.jpg", imageWidth: 500, imageHeight: 500, imagePosition: "center 24%", bio: "" },
    { name: "Srinitya Pamulapati", title: "Chief Financial Officer", image: "./assets/srinitya-pamulapati.jpg", imageWidth: 400, imageHeight: 400, imagePosition: "center 20%", linkedin: "https://www.linkedin.com/in/srinitya-pamulapati-6968a4296", bio: "" },
  ],
  directors: [
    { name: "Sophia Figueroa", title: "Co-Director of MCombinator", image: "./assets/sophia-figueroa.jpg", imageWidth: 715, imageHeight: 1024, imagePosition: "center 16%", linkedin: "https://www.linkedin.com/in/figueroa-sophia", bio: "Sophia is a Sophomore from Grand Rapids, Michigan. She is studying computer science with interests in a business or entrepreneurship minor. Her career aspirations involve software engineering, AI, and cybersecurity." },
    { name: "Devyn Sivin", title: "Director of TrailBlaze", image: "./assets/devyn-sivin.jpg", imageWidth: 800, imageHeight: 800, imagePosition: "center 18%", linkedin: "https://www.linkedin.com/in/devyn-sivin-221b4b38a", bio: "" },
    { name: "Fiona Jobson", title: "Director of MTank", image: "./assets/fiona-jobson.jpeg", imageWidth: 933, imageHeight: 1400, imagePosition: "center 24%", linkedin: "https://www.linkedin.com/in/fiona-j-", bio: "Fiona Jobson is a student at the University of Michigan in the College of LSA interested in the intersection between sustainability, creative technology, and business. She is the Director of MTank and is excited to help the event grow and offer new pathways." },
    { name: "Grant Richmond", title: "Director of Startup Career Fair", image: "./assets/grant-richmond.jpg", imageWidth: 800, imageHeight: 800, imagePosition: "center 22%", linkedin: "https://www.linkedin.com/in/grant-richmond-b8a093350", bio: "" },
  ],
  advisors: [
    { name: "Elliott Hayes", title: "Advisor", image: "./assets/elliott-hayes.jpg", imageWidth: 1000, imageHeight: 1000, imagePosition: "center 22%", imageScale: "1", linkedin: "https://www.linkedin.com/in/elliott-hayes-ba951a294/", bio: "" },
    { name: "Karen Vera Sanchez", title: "Advisor", image: "./assets/karen-vera-sanchez.jpg", imageWidth: 1000, imageHeight: 1226, imagePosition: "center 12%", imageScale: "1", linkedin: "https://www.linkedin.com/in/kveragoblue/", bio: "" },
  ],
};

const PROGRAM_DIRECTOR_MAP = {
  "startup-career-fair": "Grant Richmond",
  mtank: "Fiona Jobson",
  trailblaze: "Devyn Sivin",
  marketing: "Aleena Malik",
  // No current IC director confirmed; Karen led IC 2024 and now serves as an advisor.
  "innovation-challenge": "Karen Vera Sanchez",
};

function findTeamMember(name) {
  return [...TEAM_ROSTER.executives, ...TEAM_ROSTER.directors, ...TEAM_ROSTER.advisors].find((member) => member.name === name);
}

function sitePrefix() {
  return window.location.pathname.includes("/programs/") ? "../" : "./";
}

function assetPath(relativePath) {
  if (!relativePath.startsWith("./assets/")) return relativePath;
  return `${sitePrefix()}${relativePath.slice(2)}`;
}

function getTeamGroupMembers(groupKey) {
  if (groupKey === "executives-presidents") {
    return TEAM_ROSTER.executives.filter((member) => member.title === "Co-President");
  }
  if (groupKey === "executives-officers") {
    return TEAM_ROSTER.executives.filter((member) => member.title !== "Co-President");
  }
  return TEAM_ROSTER[groupKey] || [];
}

function linkedInAction(member) {
  if (!member.linkedin) return "";
  return `<a class="person-linkedin" href="${member.linkedin}" target="_blank" rel="noreferrer"><img class="person-linkedin-icon" src="${assetPath("./assets/linkedin.svg")}" alt="" width="14" height="14" decoding="async" /><span>LinkedIn</span><span class="visually-hidden"> (opens in new tab)</span></a>`;
}

function bioAction(member) {
  const bioText = typeof member.bio === "string" ? member.bio.trim() : "";
  if (!bioText) return "";
  return `<details class="person-bio"><summary>Bio</summary><p>${bioText}</p></details>`;
}

function personMeta(member) {
  const linkedin = linkedInAction(member);
  const bio = bioAction(member);
  if (!linkedin && !bio) return "";
  const sep = linkedin && bio ? `<span class="person-meta-sep" aria-hidden="true">·</span>` : "";
  return `<div class="person-meta">${linkedin}${sep}${bio}</div>`;
}

function renderTeam() {
  document.querySelectorAll("[data-team-group]").forEach((group) => {
    const members = getTeamGroupMembers(group.dataset.teamGroup);
    group.innerHTML = members.map((member, index) => {
      const portrait = member.image
        ? `<div class="person-portrait"><img class="person-photo-portrait" src="${member.image}" alt="${member.name}" width="${member.imageWidth}" height="${member.imageHeight}" decoding="async" style="--portrait-position: ${member.imagePosition || "center top"}; --portrait-scale: ${member.imageScale || "1"}" /></div>`
        : `<div class="person-marker" aria-hidden="true"><span>${String(index + 1).padStart(2, "0")}</span></div>`;
      return `<article class="person-card reveal">${portrait}<div class="person-card-body"><div class="person-card-copy"><h3>${member.name}</h3><p>${member.title}</p></div>${personMeta(member)}</div></article>`;
    }).join("");
  });
}

renderTeam();

function renderProgramDirectors() {
  document.querySelectorAll("[data-program-director]").forEach((card) => {
    const directorName = PROGRAM_DIRECTOR_MAP[card.dataset.programDirector];
    if (!directorName) return;
    const member = findTeamMember(directorName);
    if (!member) return;

    const portrait = member.image
      ? `<div class="program-director-portrait"><img src="${assetPath(member.image)}" alt="${member.name}" width="${member.imageWidth}" height="${member.imageHeight}" loading="lazy" decoding="async" style="--portrait-position: ${member.imagePosition || "center top"}" /></div>`
      : "";
    const linkedin = member.linkedin
      ? `<a class="person-link" href="${member.linkedin}" target="_blank" rel="noreferrer">LinkedIn<span class="visually-hidden"> (opens in new tab)</span></a>`
      : "";
    const bio = member.bio
      ? `<p class="program-director-bio">${member.bio}</p>`
      : "";

    const label = card.dataset.directorLabel || "Program director";

    card.innerHTML = `
      ${portrait}
      <p class="eyebrow dark">${label}</p>
      <h3>${member.name}</h3>
      <p>${member.title}</p>
      ${bio}
      ${linkedin}
    `;
    card.classList.add("reveal");
  });
}

renderProgramDirectors();

function animateStats() {
  const stats = document.querySelectorAll("#impact .stat strong");
  if (!stats.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  stats.forEach((stat) => {
    const raw = stat.textContent.trim();
    const suffix = raw.includes("+") ? "+" : "";
    const target = Number.parseInt(raw.replace(/[^\d]/g, ""), 10);
    if (!Number.isFinite(target)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          const start = performance.now();
          const duration = 900;
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const value = Math.round(target * (1 - (1 - progress) ** 3));
            stat.textContent = `${value.toLocaleString()}${suffix}`;
            if (progress < 1) window.requestAnimationFrame(tick);
          };
          window.requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 },
    );
    observer.observe(stat.closest(".stat") || stat);
  });
}

animateStats();

function initMcoPhaseSpy() {
  const phases = document.querySelectorAll(".mco-phase");
  if (!phases.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          phases.forEach((phase) => phase.classList.remove("is-active"));
          entry.target.classList.add("is-active");
        }
      });
    },
    { threshold: 0.55, rootMargin: "-10% 0px -35% 0px" },
  );

  phases.forEach((phase) => observer.observe(phase));
}

initMcoPhaseSpy();

// Visitor-controlled routes only. Program-specific forms are used only when confirmed by MPowered.
const PATHFINDER = [
  {
    id: "founder",
    choice: "I'm building a startup",
    theme: "prototype",
    code: "MCombinator",
    label: "Recommended route",
    title: "MCombinator",
    body: "One-semester pre-seed accelerator with mentorship, micro-grants, and zero mandatory equity.",
    fit: "Best if you have a team ready to validate, build, and pitch through a structured semester.",
    href: "./programs/mcombinator.html",
    cta: "Explore MCombinator",
    secondaryHref: "https://docs.google.com/forms/d/e/1FAIpQLSdDZy6ubcyYdnNurmgMt1seVYjMhRkXUHBskXfxndLPJaiwpA/viewform",
    secondaryCta: "Apply to MCombinator",
    secondaryExternal: true,
  },
  {
    id: "ai-builder",
    choice: "I want to build with AI",
    theme: "prototype",
    code: "MPowered Build",
    label: "Recommended route",
    title: "MPowered Build",
    body: "Weekly live demos, a semester team project, and Build Michigan turn AI curiosity into practical building experience.",
    fit: "Best if you want to understand AI by using it to solve real problems and ship working ideas.",
    href: "./programs/mpowered-build.html",
    cta: "Explore MPowered Build",
  },
  {
    id: "pitch",
    choice: "I want to pitch on stage",
    theme: "pitch",
    code: "MTank",
    label: "Recommended route",
    title: "MTank",
    body: "Shark Tank-style pitch night with real judges, prizes, food, and networking on campus.",
    fit: "Best if you want stage experience, feedback, and a high-energy public pitch.",
    href: "./programs/mtank.html",
    cta: "Explore MTank",
  },
  {
    id: "career",
    choice: "I'm exploring startup careers",
    theme: "career",
    code: "Startup Career Fair",
    label: "Recommended route",
    title: "Startup Career Fair",
    body: "750+ students meet 45+ high-growth startups for internships, roles, and founder conversations.",
    fit: "Best if you want direct access to startup teams hiring Michigan talent.",
    href: "./programs/startup-career-fair.html",
    cta: "Explore Startup Career Fair",
  },
  {
    id: "learn",
    choice: "I'm new to entrepreneurship",
    theme: "community",
    code: "TrailBlaze",
    label: "Recommended route",
    title: "TrailBlaze",
    body: "Entrepreneurship workshops and experiences that help younger students and newcomers get started.",
    fit: "Best if you want to learn, meet builders, and explore before committing to a bigger program.",
    href: "./programs/trailblaze.html",
    cta: "Explore TrailBlaze",
  },
  {
    id: "join",
    choice: "I want to join MPowered",
    theme: "connect",
    code: "Get involved",
    label: "Recommended route",
    title: "Join the interest list",
    body: "Reach out to learn about membership, events, open roles, and how students plug into MPowered.",
    fit: "Best if you want to get involved with the organization behind Michigan's student entrepreneurship programs.",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=mpowered-directors%40umich.edu&su=Join%20the%20MPowered%20interest%20list",
    cta: "Email MPowered",
  },
  {
    id: "partner",
    choice: "I'm a partner or sponsor",
    theme: "connect",
    code: "Partners",
    label: "Recommended route",
    title: "Work with MPowered",
    body: "Coordinate on programs, recruiting, sponsorship, or campus-wide entrepreneurship collaboration.",
    fit: "Best for CFE partners, startups, sponsors, alumni, and community groups looking to engage.",
    href: "./contact.html",
    cta: "Contact MPowered",
  },
];

function initPathfinder() {
  const root = document.querySelector("[data-pathfinder]");
  const choices = root?.querySelector("[data-pathfinder-choices]");
  const result = root?.querySelector("[data-pathfinder-result]");
  if (!root || !choices || !result) return;

  choices.innerHTML = PATHFINDER.map((route, index) => `
    <button
      type="button"
      class="path-choice${index === 0 ? " is-active" : ""}"
      role="tab"
      aria-selected="${index === 0 ? "true" : "false"}"
      aria-controls="path-result-panel"
      id="path-choice-${route.id}"
      data-path-id="${route.id}"
      tabindex="${index === 0 ? "0" : "-1"}"
    >
      <span class="path-choice-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
      <span class="path-choice-label">${route.choice}</span>
    </button>
  `).join("");

  result.id = "path-result-panel";

  function applyRoute(route) {
    result.dataset.pathTheme = route.theme;
    result.setAttribute("aria-labelledby", "path-result-title");
    const externalAttrs = route.external
      ? ` target="_blank" rel="noreferrer"`
      : "";
    const externalHint = route.external
      ? `<span class="visually-hidden"> (opens in new tab)</span>`
      : "";
    const secondaryExternalAttrs = route.secondaryExternal
      ? ` target="_blank" rel="noreferrer"`
      : "";
    const secondaryExternalHint = route.secondaryExternal
      ? `<span class="visually-hidden"> (opens in new tab)</span>`
      : "";
    const secondary = route.secondaryHref
      ? `<a class="button secondary light" href="${route.secondaryHref}"${secondaryExternalAttrs}>${route.secondaryCta}${secondaryExternalHint}</a>`
      : "";
    result.innerHTML = `
      <p class="path-result-label">${route.label}</p>
      <h3 id="path-result-title">${route.title}</h3>
      <p class="path-result-body">${route.body}</p>
      <p class="path-fit">${route.fit}</p>
      <div class="path-result-footer">
        <a class="button primary" href="${route.href}"${externalAttrs}>${route.cta}${externalHint}</a>
        ${secondary}
      </div>
    `;
  }

  function renderRoute(route, animate) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (animate && !reduced) {
      result.classList.add("is-updating");
      window.setTimeout(() => {
        applyRoute(route);
        result.classList.remove("is-updating");
      }, 160);
      return;
    }
    applyRoute(route);
  }

  function activateChoice(button, animate) {
    const route = PATHFINDER.find((entry) => entry.id === button.dataset.pathId);
    if (!route) return;

    choices.querySelectorAll(".path-choice").forEach((choice) => {
      const active = choice === button;
      choice.classList.toggle("is-active", active);
      choice.setAttribute("aria-selected", String(active));
      choice.setAttribute("tabindex", active ? "0" : "-1");
    });
    renderRoute(route, animate);
  }

  renderRoute(PATHFINDER[0], false);

  choices.addEventListener("click", (event) => {
    const button = event.target.closest(".path-choice");
    if (!button) return;
    activateChoice(button, true);
  });

  choices.addEventListener("keydown", (event) => {
    const tabs = Array.from(choices.querySelectorAll(".path-choice"));
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex < 0) return;

    let nextIndex = currentIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    tabs[nextIndex].focus();
    activateChoice(tabs[nextIndex], true);
  });
}

initPathfinder();

const heroVideo = document.querySelector("[data-hero-video]");

if (heroVideo) {
  const heroMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let heroInView = false;

  const saveData = navigator.connection?.saveData;
  const syncHeroMotion = () => {
    if (heroMotionPreference.matches || !heroInView || document.hidden || saveData) {
      heroVideo.pause();
      return;
    }
    const playPromise = heroVideo.play();
    if (playPromise?.catch) playPromise.catch(() => {});
  };

  if ("IntersectionObserver" in window) {
    const heroObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          heroInView = entry.isIntersecting && entry.intersectionRatio > 0.2;
          if (heroInView && heroVideo.preload === "none") {
            heroVideo.preload = "metadata";
            heroVideo.load();
          }
          syncHeroMotion();
        });
      },
      { threshold: [0, 0.2, 0.5] },
    );
    heroObserver.observe(heroVideo);
  } else {
    heroInView = true;
    syncHeroMotion();
  }

  heroMotionPreference.addEventListener?.("change", syncHeroMotion);
  document.addEventListener("visibilitychange", syncHeroMotion);
}

const revealEls = document.querySelectorAll(".reveal, [data-program-director]");

document.querySelectorAll("[data-reveal-stagger]").forEach((group) => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  group.querySelectorAll(".reveal").forEach((el, index) => {
    el.style.transitionDelay = reduced ? "0ms" : `${index * 80}ms`;
  });
});

function runHeroEntrance() {
  const heroEntries = document.querySelectorAll(".hero-enter");
  if (!heroEntries.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroEntries.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  window.requestAnimationFrame(() => {
    heroEntries.forEach((el) => el.classList.add("is-visible"));
  });
}

const LOADER_FALLBACK_MS = 2200;
const LOADER_SESSION_KEY = "mpowered-intro-seen";
const loaderSkip = document.querySelector("[data-loader-skip]");

function markIntroSeen() {
  try {
    sessionStorage.setItem(LOADER_SESSION_KEY, "1");
  } catch (e) {}
  document.documentElement.classList.add("intro-seen");
}

function hasSeenIntro() {
  try {
    return sessionStorage.getItem(LOADER_SESSION_KEY) === "1";
  } catch (e) {
    return false;
  }
}

function hideLoader() {
  loader?.classList.add("is-hidden");
  window.setTimeout(() => loaderVideo?.pause(), 450);
}

function runLoader() {
  if (!loader) {
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || hasSeenIntro()) {
    markIntroSeen();
    hideLoader();
    runHeroEntrance();
    return;
  }

  let finished = false;
  const finishLoader = () => {
    if (finished) return;
    finished = true;
    markIntroSeen();
    hideLoader();
    runHeroEntrance();
  };

  window.setTimeout(finishLoader, LOADER_FALLBACK_MS);
  loaderSkip?.addEventListener("click", finishLoader, { once: true });

  if (!loaderVideo) {
    finishLoader();
    return;
  }

  loaderVideo.currentTime = 0;
  loaderVideo.addEventListener("ended", finishLoader, { once: true });
  loaderVideo.play().catch(finishLoader);
}

if (loader) {
  runLoader();
} else {
  hideLoader();
  runHeroEntrance();
}

function getNavFocusables() {
  if (!navToggle || !nav) return [];
  return [navToggle, ...nav.querySelectorAll("a, button")].filter(
    (el) => !el.hasAttribute("disabled") && el.getAttribute("aria-hidden") !== "true",
  );
}

function setNavOpen(open) {
  if (!header || !navToggle) return;
  header.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  document.body.classList.toggle("nav-open", open);

  // Never freeze document scroll on iOS. Clear any leftover inline locks.
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.width = "";
  document.body.style.overflow = "";
  document.body.style.touchAction = "";
  document.documentElement.style.overflow = "";

  if (open) {
    const firstLink = nav?.querySelector("a");
    window.requestAnimationFrame(() => firstLink?.focus());
  }
}

function clearNavScrollLock() {
  document.body.classList.remove("nav-open");
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.width = "";
  document.body.style.overflow = "";
  document.body.style.touchAction = "";
  document.documentElement.style.overflow = "";
  delete document.body.dataset.navScrollY;
  header?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
  navToggle?.setAttribute("aria-label", "Open navigation");
}

window.addEventListener("pagehide", clearNavScrollLock);
window.addEventListener("pageshow", (event) => {
  clearNavScrollLock();
  // bfcache restores can leave stale overflow locks on iOS Safari.
  if (event.persisted) clearNavScrollLock();
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") clearNavScrollLock();
});

navToggle?.addEventListener("click", () => {
  setNavOpen(!header.classList.contains("is-open"));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavOpen(false));
});

document.addEventListener("pointerdown", (event) => {
  if (!header?.classList.contains("is-open")) return;
  if (header.contains(event.target)) return;
  setNavOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (!header?.classList.contains("is-open")) return;

  if (event.key === "Escape") {
    setNavOpen(false);
    navToggle?.focus();
    return;
  }

  if (event.key !== "Tab") return;

  const focusables = getNavFocusables();
  if (focusables.length < 2) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;

  if (event.shiftKey && active === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
});

const navLinks = Array.from(document.querySelectorAll(".nav-primary a, .nav a[href^='#']"));

function getNavHash(href) {
  if (!href) return "";
  if (href.startsWith("#")) return href.slice(1);
  const hashIndex = href.indexOf("#");
  return hashIndex >= 0 ? href.slice(hashIndex + 1) : "";
}

const navSections = navLinks
  .map((link) => {
    const hash = getNavHash(link.getAttribute("href") || "");
    const section = hash ? document.getElementById(hash) : null;
    return section ? { link, section } : null;
  })
  .filter(Boolean);

function markActiveNav(link = null) {
  navLinks.forEach((link) => link.classList.remove("is-active"));
  if (link && !link.hasAttribute("aria-current")) link.classList.add("is-active");
}

if ("IntersectionObserver" in window) {
  const headerSentinel = document.createElement("span");
  headerSentinel.setAttribute("aria-hidden", "true");
  Object.assign(headerSentinel.style, {
    position: "absolute",
    inset: "10px auto auto 0",
    width: "1px",
    height: "1px",
    pointerEvents: "none",
  });
  document.body.prepend(headerSentinel);

  const headerObserver = new IntersectionObserver(([entry]) => {
    header?.classList.toggle("is-raised", !entry.isIntersecting);
  });
  headerObserver.observe(headerSentinel);

  if (navSections.length) {
    const activeOffset = (header?.offsetHeight || 72) + 24;
    const activeNavObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const current = navSections.find(({ marker }) => marker === entry.target);
          markActiveNav(current?.link);
        });
      },
      {
        rootMargin: `-${activeOffset}px 0px -70% 0px`,
        threshold: 0,
      },
    );
    navSections.forEach((entry) => {
      const marker = document.createElement("span");
      marker.setAttribute("aria-hidden", "true");
      Object.assign(marker.style, {
        position: "absolute",
        inset: "0 auto auto 0",
        width: "1px",
        height: "1px",
        pointerEvents: "none",
      });
      if (window.getComputedStyle(entry.section).position === "static") {
        entry.section.style.position = "relative";
      }
      entry.section.prepend(marker);
      entry.marker = marker;
      activeNavObserver.observe(marker);
    });
  }
}

// Program tiles must stay fully painted while scrolling on iOS. Reveal
// transforms + overflow clipping make mid-card copy vanish mid-scroll.
const programTiles = document.querySelectorAll("#programs .program-tile");
programTiles.forEach((el) => el.classList.add("is-visible"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "80px 0px 80px 0px" },
  );

  revealEls.forEach((el) => {
    if (el.matches?.("#programs .program-tile")) return;
    observer.observe(el);
  });
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

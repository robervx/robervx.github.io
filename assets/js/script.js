const themeToggle = document.getElementById("theme-toggle");

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  if (themeToggle) {
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
    );
  }

  localStorage.setItem("preferredTheme", theme);
}

if (themeToggle) {
  setTheme(document.documentElement.getAttribute("data-theme") || "light");

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
  });
}

const languageToggle = document.getElementById("language-toggle");
const translatableElements = document.querySelectorAll("[data-es][data-en]");
const filterButtons = document.querySelectorAll(".filter");
const labCards = document.querySelectorAll(".project-card");

function setLanguage(language) {
  translatableElements.forEach((element) => {
    if (element.dataset[language] !== undefined) {
      element.textContent = element.dataset[language];
    }
  });

  document.documentElement.lang = language;

  if (languageToggle) {
    languageToggle.textContent = language === "es" ? "EN" : "ES";
  }

  localStorage.setItem("preferredLanguage", language);
}

function getInitialLanguage() {
  const savedLanguage = localStorage.getItem("preferredLanguage");

  if (savedLanguage === "es" || savedLanguage === "en") {
    return savedLanguage;
  }

  const browserLanguage = navigator.language || navigator.userLanguage;

  if (browserLanguage && browserLanguage.startsWith("en")) {
    return "en";
  }

  return "es";
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    const currentLanguage = document.documentElement.lang;
    const newLanguage = currentLanguage === "es" ? "en" : "es";

    setLanguage(newLanguage);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    labCards.forEach((card) => {
      const cardTags = card.dataset.tags || "";

      if (selectedFilter === "all" || cardTags.includes(selectedFilter)) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

setLanguage(getInitialLanguage());

// --- Scroll reveal ---------------------------------------------------
// IntersectionObserver-driven: each target gets revealed the moment it
// actually enters the viewport, however long that takes (anchor link,
// slow read of the sections above, a tab left in the background). A
// previous timed-poll version gave up checking after ~30s, which left
// any card the visitor hadn't scrolled to by then stuck at opacity:0
// forever — most visibly in the project grid, where only the cards
// already on screen at load ever showed up.
const revealTargets = document.querySelectorAll(
  ".project-card, .method-step, .about-me-grid, .section-heading, .principle"
);

revealTargets.forEach((el) => el.classList.add("reveal"));

// Stagger elements that share a parent (cards in the project grid, steps in
// the method timeline) so they cascade in one after another instead of all
// appearing at the same instant.
const staggerSiblings = new Map();
revealTargets.forEach((el) => {
  const group = staggerSiblings.get(el.parentElement) || [];
  group.push(el);
  staggerSiblings.set(el.parentElement, group);
});
staggerSiblings.forEach((group) => {
  if (group.length < 2) return;
  group.forEach((el, index) => {
    el.style.setProperty("--reveal-delay", `${Math.min(index * 70, 350)}ms`);
  });
});

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
  revealTargets.forEach((el) => el.classList.add("in"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -150px 0px" }
  );

  revealTargets.forEach((el) => observer.observe(el));
}

// --- Code block language label + copy button (project pages) ---------
document.querySelectorAll("div.highlighter-rouge").forEach((block) => {
  const langClass = [...block.classList].find((c) => c.startsWith("language-"));
  const lang = langClass ? langClass.replace("language-", "") : "code";
  block.setAttribute("data-lang", lang);

  const codeEl = block.querySelector("code");
  if (!codeEl) return;

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "code-copy";
  copyBtn.textContent = "Copiar";
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(codeEl.innerText).then(() => {
      copyBtn.textContent = "¡Copiado!";
      setTimeout(() => (copyBtn.textContent = "Copiar"), 1600);
    });
  });

  block.appendChild(copyBtn);
});

// --- Explainer widgets (interactive demo blocks inside a project) ----
document.querySelectorAll(".explainer").forEach((widget) => {
  const groups = widget.querySelectorAll(".pill-group");
  const output = widget.querySelector(".explainer-output .value");
  const runBtn = widget.querySelector(".explainer-run");
  if (!output || !runBtn) return;

  groups.forEach((group) => {
    group.addEventListener("click", (event) => {
      const pill = event.target.closest(".pill-toggle");
      if (!pill) return;
      group.querySelectorAll(".pill-toggle").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
    });
  });

  runBtn.addEventListener("click", () => {
    const base = parseInt(widget.dataset.base || "10", 10);
    const variance = parseInt(widget.dataset.variance || "6", 10);
    let multiplier = 1;

    groups.forEach((group) => {
      const active = group.querySelector(".pill-toggle.active");
      const weight = active ? parseFloat(active.dataset.weight || "1") : 1;
      multiplier *= weight;
    });

    const value = Math.max(1, Math.round(base * multiplier + (Math.random() * variance - variance / 2)));

    output.classList.add("pulse");
    output.textContent = value;
    setTimeout(() => output.classList.remove("pulse"), 350);
  });
});

// --- Reading progress bar (project pages only) ------------------------
const progressBar = document.querySelector(".reading-progress span");

if (progressBar) {
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };

  document.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();
}

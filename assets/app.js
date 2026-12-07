(() => {
  const STORAGE_KEY = "onyx_prior_site_lang";

  function applyLang(lang) {
    const chosen = lang === "en" ? "en" : "fr";
    document.documentElement.lang = chosen;
    try {
      localStorage.setItem(STORAGE_KEY, chosen);
    } catch {}

    document.querySelectorAll("[data-fr][data-en]").forEach((el) => {
      const text = el.getAttribute(`data-${chosen}`);
      if (text !== null) {
        el.textContent = text;
      }
    });

    const btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.textContent = chosen === "fr" ? "EN" : "FR";
      btn.setAttribute("aria-label", chosen === "fr" ? "Switch to English" : "Passer en français");
    }
  }

  let initial = "fr";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "fr") initial = saved;
  } catch {}
  applyLang(initial);

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLang(document.documentElement.lang === "fr" ? "en" : "fr");
    });
  }

  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();

(() => {
  const button = document.querySelector(".menu-button");
  const nav = document.querySelector(".nav");
  if (button && nav) {
    const setMenu = (open) => {
      nav.classList.toggle("open", open);
      button.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    };
    button.addEventListener("click", () => setMenu(button.getAttribute("aria-expanded") !== "true"));
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); });
    document.addEventListener("click", (event) => {
      if (nav.classList.contains("open") && !nav.contains(event.target) && !button.contains(event.target)) setMenu(false);
    });
  }

  const items = document.querySelectorAll(".current-card,.glen-image,.glen-copy,.area-row,.about-copy,.project-card,.project-row,.story-card,.creative-grid article,.community-project");
  if ("IntersectionObserver" in window && items.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -22px 0px" });
    items.forEach((item, index) => {
      item.classList.add("reveal");
      item.style.setProperty("--delay", `${(index % 3) * 60}ms`);
      observer.observe(item);
    });
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
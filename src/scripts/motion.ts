// Рух (design/concept.md): шапка (прозора → світла), смуги форматів, мобільне меню.
// Контент видно й без скриптів; reduced-motion вимикає ефекти в CSS.
const header = document.querySelector<HTMLElement>("[data-header]");
const hero = document.getElementById("hero");

if (header) {
  // Шапка прозора лише на самому верху сторінки: щойно контент починає йти під неї, вона стає світлою,
  // щоб меню не накладалося на текст першого екрана.
  const sync = () => header.classList.toggle("is-solid", window.scrollY > 8);
  sync();
  window.addEventListener("scroll", sync, { passive: true });
}

// Смуги на лінійці дня виростають, коли блок входить у в'юпорт.
const rulers = document.querySelectorAll<HTMLElement>("[data-grow]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce || !("IntersectionObserver" in window)) {
  rulers.forEach((el) => el.classList.add("is-in"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -15% 0px", threshold: 0.1 },
  );
  rulers.forEach((el) => io.observe(el));
}

// Мобільне меню.
const burger = document.querySelector<HTMLButtonElement>("[data-burger]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
if (header && burger && menu) {
  const set = (open: boolean) => {
    menu.classList.toggle("is-open", open);
    header.classList.toggle("is-menu", open);
    document.documentElement.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Закрити меню" : "Меню");
  };
  burger.addEventListener("click", () => set(!menu.classList.contains("is-open")));
  menu.querySelectorAll("[data-menu-link], .btn").forEach((a) => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
      set(false);
      burger.focus();
    }
  });
  window.matchMedia("(min-width: 1280px)").addEventListener("change", (m) => m.matches && set(false));
}

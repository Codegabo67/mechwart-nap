// ========================================
// MOBIL NAVIGÁCIÓ
// ========================================

const menu = document.querySelector(".menu");
const nav = document.querySelector("#navigation");

menu.addEventListener("click", () => {
  const expanded = menu.getAttribute("aria-expanded") === "true";
  menu.setAttribute("aria-expanded", String(!expanded));
  nav.classList.toggle("open", !expanded);
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menu.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  });
});

// ========================================
// MENETREND SZŰRÉSE
// ========================================

const filters = document.querySelectorAll(".filter");
const events = document.querySelectorAll(".event");

filters.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));

    let count = 0;
    events.forEach(event => {
      const visible = filter === "all" || event.dataset.category.split(" ").includes(filter);
      event.hidden = !visible;
      if (visible) count++;
    });

    document.querySelector("#filter-status").textContent = count + " programblokk látható";
  });
});

// ========================================
// AKTÍV MENÜPONT KÖVETÉSE GÖRGETÉSKOR
// ========================================

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      nav.querySelectorAll("a").forEach(link => {
        if (link.hash === "#" + entry.target.id) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, {
    rootMargin: "-15% 0px -55% 0px",
    threshold: 0
  });

  document.querySelectorAll("main > section").forEach(section => {
    observer.observe(section);
  });
}

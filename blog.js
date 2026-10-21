const filters = [...document.querySelectorAll(".news-filter")];
const newsCards = [...document.querySelectorAll(".news-card")];
const emptyMessage = document.querySelector(".news-empty");

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.newsFilter;
    let visibleCount = 0;
    filters.forEach(item => {
      const isActive = item === filter;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    newsCards.forEach(card => {
      const isVisible = category === "all" || card.dataset.newsCategory === category;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });
    emptyMessage.hidden = visibleCount > 0;
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    primaryNav.classList.toggle("is-open", !isOpen);
  });
  primaryNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }));
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = new Date().getFullYear();

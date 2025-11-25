/**
 * Gestion du menu mobile, du défilement fluide et des animations au scroll
 */

const navToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("primary-navigation");
const navLinks = document.querySelectorAll(".nav-link");

if (navToggle && navigation) {
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("hidden");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navigation.classList.add("hidden");
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      navigation.classList.remove("hidden");
      navToggle.setAttribute("aria-expanded", "false");
    } else {
      navigation.classList.add("hidden");
    }
  });
}

/**
 * Mise en avant du lien actif selon la page
 */
const currentPage = document.body.dataset.page;
if (currentPage && navLinks.length) {
  navLinks.forEach((link) => {
    const linkPage = link.getAttribute("data-page");
    if (linkPage === currentPage) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("is-active");
      link.removeAttribute("aria-current");
    }
  });
}

/**
 * Animation d'apparition au défilement
 */
const animatedBlocks = document.querySelectorAll(".scroll-animate");

if (animatedBlocks.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  animatedBlocks.forEach((element) => observer.observe(element));
}

/**
 * Affichage dynamique de l'année courante dans le pied de page
 */
const yearElement = document.getElementById("current-year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


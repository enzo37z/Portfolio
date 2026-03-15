// CAROUSEL SCROLL
const carousel = document.querySelector('.carousel');
const leftArrow = document.querySelector('.arrow.left');
const rightArrow = document.querySelector('.arrow.right');

rightArrow.addEventListener("click", () => {
    carousel.scrollBy({ left: 200, behavior: "smooth" });
});

leftArrow.addEventListener("click", () => {
    carousel.scrollBy({ left: -200, behavior: "smooth" });
});

// Animation slide-down sur la section PROJETS
const projectsSection = document.querySelector("#projects");
const projectsLink = document.querySelector('nav a[href="#projects"]');

projectsLink.addEventListener("click", (e) => {
    e.preventDefault();

    // toggle open class
    projectsSection.classList.add("open");

    // scroll fluide vers la section
    projectsSection.scrollIntoView({ behavior: "smooth" });
});

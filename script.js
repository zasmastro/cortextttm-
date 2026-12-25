document.querySelector("#year").textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(
  ".hero-copy, .portrait-wrap, .about-heading, .about-copy, .skills-heading, .skills-list article, .value-grid article"
);

revealTargets.forEach((element) => element.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((element, index) => {
  element.style.transitionDelay = `${(index % 3) * 70}ms`;
  observer.observe(element);
});

document.querySelectorAll(".skill-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest("article");
    const isOpen = card.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
    button.querySelector("span").textContent = isOpen
      ? "Close the story"
      : "Read the story";
  });
});

const prankDialog = document.querySelector("#prank-dialog");
document.querySelector("#prank-trigger").addEventListener("click", () => {
  prankDialog.showModal();
});
document.querySelector("#prank-close").addEventListener("click", () => {
  prankDialog.close();
});

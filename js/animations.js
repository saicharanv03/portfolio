// Light / Dark Mode Toggle
const modeToggle = document.getElementById('mode-toggle');
modeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    document.body.classList.toggle('dark-mode');
});
// Animate profile intro on scroll
document.addEventListener("DOMContentLoaded", () => {
  const intro = document.querySelector(".profile-intro");
  
  function revealIntro() {
      const top = intro.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if (top < windowHeight - 100) {
          intro.classList.add("show");
          window.removeEventListener("scroll", revealIntro);
      }
  }

  window.addEventListener("scroll", revealIntro);
  revealIntro(); // trigger on load in case it's already visible
});

// Animate programs & leadership on scroll
document.addEventListener("DOMContentLoaded", () => {
    const programCards = document.querySelectorAll(".program-card");

    function revealPrograms() {
        const windowHeight = window.innerHeight;
        programCards.forEach(card => {
            const top = card.getBoundingClientRect().top;
            if (top < windowHeight - 100) {
                card.classList.add("show");
            }
        });
    }

    window.addEventListener("scroll", revealPrograms);
    revealPrograms(); // trigger on load in case already visible
});

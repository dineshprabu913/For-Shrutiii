// Gentle reveal animation as each section enters the viewport.
const revealItems = document.querySelectorAll(".section-heading, .moment, .connection-card, .encouragement-inner, .letter-card");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => {
    item.classList.add("reveal");
    observer.observe(item);
  });
}



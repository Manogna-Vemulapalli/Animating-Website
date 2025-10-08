// Navbar scroll effect
window.addEventListener('scroll', () => {
  document.querySelector('nav').classList.toggle('scrolled', window.scrollY > 50);
});

// Animate elements after DOM load
window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".animate").forEach(el => {
    el.style.opacity = "1";
  });
});

// Scroll reveal effect
const elements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
});

elements.forEach(el => observer.observe(el));

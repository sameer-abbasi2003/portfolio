const elements = document.querySelectorAll('.fade-up1');
const element = document.querySelectorAll('.fade-up2');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      entry.target.classList.add('show');
    }
  });
}, {
  threshold: 0.2
});

elements.forEach(el => observer.observe(el));
element.forEach(el => observer.observe(el));

const menuBtn = document.querySelector(".menu-btn");
const mobileDropdown = document.querySelector(".mobile-dropdown");

menuBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // prevents immediate close
  mobileDropdown.classList.toggle("show");
});

mobileDropdown.addEventListener("click", (e) => {
  e.stopPropagation();
});

document.addEventListener("click", () => {
  mobileDropdown.classList.remove("show");
});
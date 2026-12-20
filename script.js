
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

// Открытие мобильного меню
menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");

  const isOpen = nav.classList.contains("active");
  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Закрытие меню после нажатия на ссылку
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Плавное появление элементов
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll(
  ".drink-card, .about-content, .contact-item"
).forEach(element => {
  element.classList.add("reveal");
  observer.observe(element);
});

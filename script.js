// Mobile Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Hero Slider Data (01, 02, 03)
const slides = [
  {
    eyebrow: "TAILORED TO PERFECTION",
    title: "You Dream.<br>We Tailor.",
    desc: "Experience the art of bespoke tailoring.<br>Made to Measure for the modern gentleman.",
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1800&q=85"
  },
  {
    eyebrow: "FINEST EUROPEAN MILLS",
    title: "Crafted For<br>Distinction.",
    desc: "Over 3,000 luxury wool, cashmere, and silk<br>fabrics curated for timeless elegance.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1800&q=85"
  },
  {
    eyebrow: "HAND-BASTED PRECISION",
    title: "Signature<br>Bespoke Fit.",
    desc: "Individually cut patterns and multiple fittings<br>for effortless drape and comfort.",
    image: "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=1800&q=85"
  }
];

let currentSlide = 0;
const heroBg = document.getElementById("hero-bg");
const heroEyebrow = document.getElementById("hero-eyebrow");
const heroTitle = document.getElementById("hero-title");
const heroDesc = document.getElementById("hero-desc");
const indicators = document.querySelectorAll(".indicator");

function updateSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  const slide = slides[currentSlide];

  heroBg.style.backgroundImage = `url('${slide.image}')`;
  heroEyebrow.textContent = slide.eyebrow;
  heroTitle.innerHTML = slide.title;
  heroDesc.innerHTML = slide.desc;

  indicators.forEach((btn, i) => {
    btn.classList.toggle("active", i === currentSlide);
  });
}

document.getElementById("next-slide").addEventListener("click", () => updateSlide(currentSlide + 1));
document.getElementById("prev-slide").addEventListener("click", () => updateSlide(currentSlide - 1));

indicators.forEach((btn) => {
  btn.addEventListener("click", () => {
    updateSlide(Number(btn.dataset.slide));
  });
});

// Booking Modal Controls
const bookingModal = document.getElementById("booking-modal");
document.querySelectorAll(".open-booking").forEach((btn) => {
  btn.addEventListener("click", () => bookingModal.classList.add("open"));
});
document.getElementById("close-booking").addEventListener("click", () => {
  bookingModal.classList.remove("open");
});

document.getElementById("booking-form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("booking-msg").textContent =
    "Thank you. Our master tailor will contact you shortly to confirm your slot.";
  e.target.reset();
});

// Film Modal Controls
const filmModal = document.getElementById("film-modal");
document.getElementById("open-film").addEventListener("click", () => {
  filmModal.classList.add("open");
});
document.getElementById("close-film").addEventListener("click", () => {
  filmModal.classList.remove("open");
});

// Close modals on outside click
window.addEventListener("click", (e) => {
  if (e.target === bookingModal) bookingModal.classList.remove("open");
  if (e.target === filmModal) filmModal.classList.remove("open");
});

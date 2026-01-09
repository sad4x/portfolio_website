/* LANGUAGE SWITCH */
let currentLang = "en";

function toggleLang() {
  currentLang = currentLang === "en" ? "kr" : "en";
  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = el.dataset[currentLang];
  });
}

/* PROGRESS BAR */
document.querySelectorAll(".progress-bar").forEach(bar => {
  const width = bar.dataset.width;
  setTimeout(() => {
    bar.style.width = width;
  }, 400);
});

/* BACK TO TOP */
document.addEventListener("DOMContentLoaded", () => {
  const toTopBtn = document.getElementById("toTop");

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      toTopBtn.style.opacity = "1";
      toTopBtn.style.pointerEvents = "auto";
    } else {
      toTopBtn.style.opacity = "0";
      toTopBtn.style.pointerEvents = "none";
    }
  });

  toTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});

/* PET ANIMATION */

// Preload images to prevent blinking
const preloadImages = [
  "cat/run1.png", "cat/run2.png", "cat/run3.png", "cat/run4.png",
  "cat/Run (5).png", "cat/Run (6).png", "cat/Run (7).png", "cat/Run (8).png",
  "dog/run1.png", "dog/run2.png", "dog/run3.png", "dog/run4.png",
  "dog/Run (5).png", "dog/Run (6).png", "dog/Run (7).png", "dog/Run (8).png"
];
preloadImages.forEach(src => {
  const img = new Image();
  img.src = src;
});

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function animatePet(pet, minSpeedFactor, maxSpeedFactor) {
  function move() {
    const startPos = -15;
    const endPos = 110;
    
    // Reset to start position
    pet.style.transition = "none";
    pet.style.transform = `translateX(${startPos}vw)`;
    pet.style.animationPlayState = "paused"; // Stop legs while waiting

    // Random delay before starting the run
    const startDelay = random(1000, 5000);

    setTimeout(() => {
      const distance = endPos - startPos;
      const speed = random(minSpeedFactor, maxSpeedFactor);
      const duration = distance * speed;

      requestAnimationFrame(() => {
        pet.style.transition = `transform ${duration}ms linear`;
        pet.style.transform = `translateX(${endPos}vw)`;
        pet.style.animationPlayState = "running"; // Start legs moving
      });

      // Schedule next run after this one finishes
      setTimeout(move, duration);
    }, startDelay);
  }

  move();
}


const cat = document.querySelector(".cat");
const dog = document.querySelector(".dog");

// Factors: ms per vw (lower is faster)
if (cat) animatePet(cat, 80, 150);
if (dog) animatePet(dog, 100, 180);

/* ON / OFF */
const petsLayer = document.querySelector(".pet-layer");
const toggleBtn = document.getElementById("togglePets");

let petsOn = true;

toggleBtn.addEventListener("click", () => {
  petsOn = !petsOn;
  petsLayer.style.display = petsOn ? "block" : "none";
  toggleBtn.textContent = petsOn ? "Pets: ON" : "Pets: OFF";
});

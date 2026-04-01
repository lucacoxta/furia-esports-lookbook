const sliderTrack = document.getElementById("sliderTrack");
const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const sliderDots = document.getElementById("sliderDots");
const sliderShell = document.getElementById("sliderShell");

let currentSlide = 0;
let autoPlayInterval = null;
const totalSlides = slides.length;

function createDots() {
  if (!sliderDots || totalSlides === 0) return;

  sliderDots.innerHTML = "";

  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Ir para slide ${index + 1}`);

    if (index === currentSlide) {
      dot.classList.add("active");
    }

    dot.addEventListener("click", () => {
      goToSlide(index);
      restartAutoPlay();
    });

    sliderDots.appendChild(dot);
  });
}

function updateDots() {
  if (!sliderDots) return;

  const dots = sliderDots.querySelectorAll(".dot");
  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });
}

function goToSlide(index) {
  if (!sliderTrack || totalSlides === 0) return;

  if (index < 0) {
    currentSlide = totalSlides - 1;
  } else if (index >= totalSlides) {
    currentSlide = 0;
  } else {
    currentSlide = index;
  }

  sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  updateDots();
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function prevSlide() {
  goToSlide(currentSlide - 1);
}

function startAutoPlay() {
  if (totalSlides <= 1) return;

  stopAutoPlay();
  autoPlayInterval = setInterval(() => {
    nextSlide();
  }, 4500);
}

function stopAutoPlay() {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval);
    autoPlayInterval = null;
  }
}

function restartAutoPlay() {
  stopAutoPlay();
  startAutoPlay();
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    prevSlide();
    restartAutoPlay();
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
  });
}

createDots();
goToSlide(0);
startAutoPlay();

if (sliderShell) {
  sliderShell.addEventListener("mouseenter", stopAutoPlay);
  sliderShell.addEventListener("mouseleave", startAutoPlay);
}

let startX = 0;
let endX = 0;

if (sliderTrack) {
  sliderTrack.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    endX = e.touches[0].clientX;
  }, { passive: true });

  sliderTrack.addEventListener("touchmove", (e) => {
    endX = e.touches[0].clientX;
  }, { passive: true });

  sliderTrack.addEventListener("touchend", () => {
    const distance = startX - endX;

    if (distance > 50) {
      nextSlide();
      restartAutoPlay();
    } else if (distance < -50) {
      prevSlide();
      restartAutoPlay();
    }

    startX = 0;
    endX = 0;
  });
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("show"));
}
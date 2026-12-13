
const track = document.querySelector(".carousel-track");
const windowElement = document.querySelector(".carousel-window");
const carousel = document.querySelector(".creator-carousel");

const cards = Array.from(
  document.querySelectorAll(".creator-card")
);

const prevButton = document.querySelector(".prev");
const nextButton = document.querySelector(".next");

let activeIndex = 2;
let autoSlide = null;

const SLIDE_INTERVAL = 2200;

function updateCarousel() {

  const activeCard = cards[activeIndex];

  const windowCenter = windowElement.clientWidth / 2;

  const cardCenter =
    activeCard.offsetLeft + activeCard.offsetWidth / 2;

  const movement = windowCenter - cardCenter;

  track.style.transform = `translateX(${movement}px)`;


  cards.forEach((card, index) => {
    card.classList.toggle(
      "active",
      index === activeIndex
    );
  });
}

function nextCreator() {

  activeIndex = (activeIndex + 1) % cards.length;

  updateCarousel();
}

function previousCreator() {

  activeIndex =
    (activeIndex - 1 + cards.length) % cards.length;

  updateCarousel();
}

function startAutoSlide() {

  clearInterval(autoSlide);

  autoSlide = setInterval(() => {
    nextCreator();
  }, SLIDE_INTERVAL);
}

function resetAutoSlide() {
  startAutoSlide();
}


nextButton.addEventListener("click", (event) => {
  event.preventDefault();

  nextCreator();
  resetAutoSlide();
});

prevButton.addEventListener("click", (event) => {
  event.preventDefault();

  previousCreator();
  resetAutoSlide();
});


cards.forEach((card, index) => {

  card.addEventListener("click", () => {

    activeIndex = index;

    updateCarousel();
    resetAutoSlide();

  });

});

// pause auto-slide on hover
carousel.addEventListener("mouseenter", () => {
  clearInterval(autoSlide);
});

carousel.addEventListener("mouseleave", () => {
  startAutoSlide();
});


document.addEventListener("visibilitychange", () => {

  if (document.hidden) {
    clearInterval(autoSlide);
  } else {
    startAutoSlide();
  }

});


window.addEventListener("resize", updateCarousel);


updateCarousel();
startAutoSlide();

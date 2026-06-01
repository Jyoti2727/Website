const multipleItemCarousel = document.querySelector("#clientExampleControls");

if (window.matchMedia("(min-width:576px)").matches) {
  // Disable default carousel sliding
  const carousel = new bootstrap.Carousel(multipleItemCarousel, {
    interval: false,
    wrap: false
  });

  const clientInner = document.querySelector(".client-inner");
  const clientWidth = clientInner.scrollWidth;
  const cardWidth = document.querySelector(".client-item").offsetWidth;
  let scrollPosition = 0;

  // Show 3 cards at a time, so stop before last 3 cards
  const maxScroll = clientWidth - (cardWidth * 3);

  document.querySelector(".client-control-next").addEventListener("click", function () {
    if (scrollPosition < maxScroll) {
      scrollPosition += cardWidth;
      clientInner.scrollTo({ left: scrollPosition, behavior: 'smooth' });
    }
  });

  document.querySelector(".client-control-prev").addEventListener("click", function () {
    if (scrollPosition > 0) {
      scrollPosition -= cardWidth;
      clientInner.scrollTo({ left: scrollPosition, behavior: 'smooth' });
    }
  });
} else {
  multipleItemCarousel.classList.add("slide");
}
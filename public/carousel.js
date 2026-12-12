// Pildikarussell: pildil klõpsates vahetub pilt järgmise vastu.
document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.querySelector('.carousel');
  if (!carousel) return;

  const images = carousel.querySelectorAll('.carousel__img');
  const dotsBox = carousel.querySelector('.carousel__dots');
  const button = carousel.querySelector('.carousel__btn');
  let current = 0;

  // Loo punktid vastavalt piltide arvule
  images.forEach(() => {
    const dot = document.createElement('span');
    dot.className = 'carousel__dot';
    dotsBox.appendChild(dot);
  });
  const dots = dotsBox.querySelectorAll('.carousel__dot');

  function show(index) {
    images[current].classList.remove('is-active');
    dots[current].classList.remove('is-active');
    current = (index + images.length) % images.length; // ring peale viimast tagasi algusesse
    images[current].classList.add('is-active');
    dots[current].classList.add('is-active');
  }

  show(0);
  button.addEventListener('click', () => show(current + 1));
});

// Burger menu

const burger = document.querySelector('.burger')
const nav = document.querySelector('.nav')

burger.addEventListener('click', (event) => {
  burger.classList.toggle('active')
  nav.classList.toggle('active')
  document.body.classList.toggle('lock')
})

const navListItemLink = document.querySelectorAll('.nav__list-item a')

navListItemLink.forEach(link => {
  link.addEventListener('click', (event) => {
    burger.classList.remove('active')
    nav.classList.remove('active')
    document.body.classList.remove('lock')
  })
});

// Slider


const sliderViewport = document.querySelector('.slider__viewport');
const sliderTrack = document.querySelector('.slider__track');
const sliderScrollAreaLeft = document.querySelector('.slider__scroll-area--left');
const sliderScrollAreaRight = document.querySelector('.slider__scroll-area--right');

window.addEventListener('load', () => {
  const centerPosition = (sliderTrack.scrollWidth - sliderViewport.clientWidth) / 2;
  sliderViewport.scrollLeft = centerPosition;
  console.log(sliderTrack.scrollWidth, sliderViewport.clientWidth)
});

let sliderIntervalId;

sliderScrollAreaLeft.addEventListener('mouseenter', () => {
  sliderIntervalId = setInterval(() => {
    sliderViewport.scrollLeft -= 5;
    if (sliderViewport.scrollLeft <= sliderViewport.clientWidth - sliderViewport.scrollWidth) {
      clearInterval(sliderIntervalId);
      sliderIntervalId = null;
    }
  }, 16)
})

sliderScrollAreaLeft.addEventListener('mouseleave', () => {
  clearInterval(sliderIntervalId);
  sliderIntervalId = null;
})

sliderScrollAreaRight.addEventListener('mouseenter', () => {
  sliderIntervalId = setInterval(() => {
    sliderViewport.scrollLeft += 5;
    if (sliderViewport.scrollLeft >= sliderViewport.scrollWidth - sliderViewport.clientWidth) {
      clearInterval(sliderIntervalId);
      sliderIntervalId = null;
    }
  }, 16)
})

sliderScrollAreaRight.addEventListener('mouseleave', () => {
  clearInterval(sliderIntervalId);
  sliderIntervalId = null;
})
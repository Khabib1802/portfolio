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

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    burger.classList.remove('active')
    nav.classList.remove('active')
    if (popup.classList.contains('hidden')) {
      document.body.classList.remove('lock')
    }
  }
})


// Slider

const sliderViewport = document.querySelector('.slider__viewport');
const sliderTrack = document.querySelector('.slider__track');
const sliderScrollAreaLeft = document.querySelector('.slider__scroll-area--left');
const sliderScrollAreaRight = document.querySelector('.slider__scroll-area--right');

window.addEventListener('load', () => {
  const centerPosition = (sliderTrack.scrollWidth - sliderViewport.clientWidth) / 2;
  sliderViewport.scrollLeft = centerPosition;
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


// Accordion

const accordionItems = document.querySelectorAll('.accordion__item');

let openAccordionButtonIndex;

accordionItems[0].classList.add('active');


accordionItems.forEach((item, index) => {
  const accordionButton = item.querySelector('.accordion__button');

  if (Number(sessionStorage.getItem('openAccordionButtonIndex')) !== index) {
    item.classList.remove('active');
  } else {
    item.classList.add('active');
  }

  accordionButton.addEventListener('click', () => {

    openAccordionButtonIndex = !item.classList.contains('active') ? index : -1;

    sessionStorage.setItem('openAccordionButtonIndex', openAccordionButtonIndex);


    item.classList.toggle('active');

    accordionItems.forEach(otherItem => {
      if (item !== otherItem) {
        otherItem.classList.remove('active');
      }
    })
  })
})

// Popup

const popup = document.querySelector('.popup');
const popupButton = document.querySelector('.popup__button');
const cardButton = document.querySelectorAll('.card__button');

cardButton.forEach(button => {
  button.addEventListener('click', () => {
    popup.classList.remove('hidden');
    document.body.classList.add('lock');
  })
})

popupButton.addEventListener('click', () => {
  popup.classList.add('hidden');
  document.body.classList.remove('lock');
})

popup.addEventListener('click', (event) => {
  if (event.target === popup) {
    popup.classList.add('hidden');
    document.body.classList.remove('lock');
  }
})
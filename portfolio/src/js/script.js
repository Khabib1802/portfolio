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

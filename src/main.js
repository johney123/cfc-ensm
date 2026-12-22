import './style.css'

const header = document.querySelector('#site-header')
const nav = document.querySelector('#nav')
const navToggle = document.querySelector('.nav-toggle')
const navLinks = [...document.querySelectorAll('#nav a[href^="#"]')]
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

/* Menu mobile */
function setMenu(open) {
  header.classList.toggle('menu-open', open)
  nav.classList.toggle('is-open', open)
  navToggle.setAttribute('aria-expanded', String(open))
  navToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu')
}

navToggle.addEventListener('click', () => {
  setMenu(!nav.classList.contains('is-open'))
})

navLinks.forEach((link) => {
  link.addEventListener('click', () => setMenu(false))
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false)
})

document.addEventListener('click', (event) => {
  if (!nav.classList.contains('is-open')) return
  if (!header.contains(event.target)) setMenu(false)
})

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) setMenu(false)
})

/* En-tête au défilement */
function onScroll() {
  header.classList.toggle('is-scrolled', window.scrollY > 24)
}
onScroll()
window.addEventListener('scroll', onScroll, { passive: true })

/* Apparition douce des blocs */
const revealItems = document.querySelectorAll('.reveal')

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  )

  revealItems.forEach((item) => revealObserver.observe(item))
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'))
}

/* Lien de navigation actif */
const sections = [...document.querySelectorAll('main section[id]')]
const sectionLinks = new Map(
  navLinks.filter((link) => link.getAttribute('href').length > 1).map((link) => [link.getAttribute('href').slice(1), link]),
)

if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        sectionLinks.forEach((link) => link.classList.remove('is-active'))
        const active = sectionLinks.get(entry.target.id)
        if (active) active.classList.add('is-active')
      })
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
  )

  sections.forEach((section) => navObserver.observe(section))
}

/* Année du pied de page */
const year = document.querySelector('#year')
if (year) year.textContent = String(new Date().getFullYear())

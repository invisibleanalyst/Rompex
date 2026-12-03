document.documentElement.classList.add('js')

const menu = document.querySelector('.menu')
const navigation = document.querySelector('#navigation')
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(navigation.classList.toggle('open')))
})

const chat = document.querySelector('#chat')
document.querySelector('[data-chat]').addEventListener('click', event => {
  if (typeof chat.showModal !== 'function') return
  event.preventDefault()
  chat.showModal()
})

const motion = document.querySelector('#motion')
if (motion) {
  const track = document.querySelector('.track')
  const preference = matchMedia('(prefers-reduced-motion: reduce)')
  const syncMotion = () => {
    motion.hidden = preference.matches
    track.classList.toggle('moving', !preference.matches)
  }
  motion.addEventListener('click', () => {
    const paused = track.classList.toggle('is-paused')
    motion.setAttribute('aria-pressed', String(paused))
    motion.textContent = paused ? 'Resume motion' : 'Pause motion'
  })
  preference.addEventListener('change', syncMotion)
  syncMotion()
}

const filters = document.querySelector('.filters')
if (filters) {
  const search = document.querySelector('#university-search')
  const country = document.querySelector('#country-filter')
  const cards = [...document.querySelectorAll('[data-university]')]
  const normalise = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
  const requestedCountry = new URLSearchParams(location.search).get('country')
  if ([...country.options].some(option => option.value === requestedCountry)) country.value = requestedCountry
  const update = () => {
    const term = normalise(search.value.trim())
    let shown = 0
    for (const card of cards) {
      card.hidden = (country.value !== '' && card.dataset.country !== country.value)
        || !normalise(card.querySelector('h2').textContent).includes(term)
      if (!card.hidden) shown++
    }
    document.querySelector('#results').textContent = `${shown} ${shown === 1 ? 'institution' : 'institutions'}`
    document.querySelector('#no-results').hidden = shown !== 0
  }
  filters.addEventListener('input', update)
  document.querySelector('#clear-filters').addEventListener('click', () => {
    search.value = ''
    country.value = ''
    update()
    search.focus()
  })
  update()
}

const inquiry = document.querySelector('#inquiry')
if (inquiry) {
  const audience = document.querySelector('#audience')
  const organisation = document.querySelector('#organisation')
  if (new URLSearchParams(location.search).get('audience') === 'agency') audience.value = 'agency'
  const syncAudience = () => {
    const agency = audience.value === 'agency'
    organisation.hidden = !agency
    organisation.querySelector('input').required = agency
    organisation.querySelector('input').disabled = !agency
    const greeting = agency
      ? 'Hello Rompex, I represent an education agency and would like to discuss working together.'
      : 'Hello Rompex, I’d like to discuss my study-abroad options.'
    for (const link of document.querySelectorAll('a[href^="https://wa.me/"]')) {
      const url = new URL(link.href)
      url.searchParams.set('text', greeting)
      link.href = url
    }
  }
  audience.addEventListener('change', syncAudience)
  syncAudience()
  inquiry.addEventListener('submit', event => {
    event.preventDefault()
    const details = new FormData(inquiry)
    const subject = audience.value === 'agency' ? 'Agency inquiry' : 'Study-abroad inquiry'
    const message = [
      `Name: ${details.get('name')}`,
      `Email: ${details.get('email')}`,
      ...(details.has('organisation') ? [`Organisation: ${details.get('organisation')}`] : []),
      '',
      details.get('question'),
    ].join('\r\n')
    location.href = `mailto:ropexcolimited@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
  })
}

for (const carousel of document.querySelectorAll('[data-card-carousel]')) {
  const quotes = carousel.querySelector('.quotes')
  const quoteControls = carousel.querySelector('.quote-controls')
  if (!quoteControls) continue
  const previous = quoteControls.querySelector('[data-quote-step="-1"]')
  const next = quoteControls.querySelector('[data-quote-step="1"]')
  const syncQuotes = () => {
    const end = quotes.scrollWidth - quotes.clientWidth
    quoteControls.hidden = end <= 1
    previous.disabled = quotes.scrollLeft <= 1
    next.disabled = quotes.scrollLeft >= end - 1
  }
  quoteControls.addEventListener('click', event => {
    const button = event.target.closest('[data-quote-step]')
    if (!button) return
    const gap = parseFloat(getComputedStyle(quotes).columnGap)
    const distance = quotes.firstElementChild.getBoundingClientRect().width + gap
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    quotes.scrollBy({left: Number(button.dataset.quoteStep) * distance, behavior})
  })
  quotes.addEventListener('scroll', syncQuotes, {passive:true})
  window.addEventListener('resize', syncQuotes)
  syncQuotes()
}

const campusView = document.querySelector('.campus-view')
if (campusView) {
  const slides = [...campusView.querySelectorAll('.cover-slide')]
  const controls = campusView.querySelector('.slide-controls')
  const counter = controls.querySelector('output')
  let current = 0
  controls.hidden = slides.length < 2
  controls.addEventListener('click', event => {
    const button = event.target.closest('[data-cover-step]')
    if (!button) return
    slides[current].hidden = true
    current = (current + Number(button.dataset.coverStep) + slides.length) % slides.length
    slides[current].hidden = false
    const place = slides[current].querySelector('figcaption span').textContent
    counter.textContent = [current + 1, slides.length].map(n => String(n).padStart(2,'0')).join(' / ')
    counter.setAttribute('aria-label', place + ', campus ' + (current + 1) + ' of ' + slides.length)
  })
}

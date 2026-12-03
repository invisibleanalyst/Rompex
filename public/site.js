document.documentElement.classList.add('js')

const menu = document.querySelector('.menu')
const navigation = document.querySelector('#navigation')
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(navigation.classList.toggle('open')))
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
    motion.textContent = paused ? '▶' : 'Ⅱ'
    motion.setAttribute('aria-label', paused ? 'Resume university logos' : 'Pause university logos')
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
      ? 'Hello Ropex International, I have a student referral. Could we discuss their shortlist and how we would coordinate the application?'
      : 'Hello Ropex International, I’m putting together my university shortlist. Could we discuss courses, costs and the next intake?'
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

if (inquiry) {
  const labels = [...inquiry.querySelectorAll('label')]
  const submit = inquiry.querySelector('[type=submit]')
  const progress = document.createElement('p')
  progress.setAttribute('role','status')
  const back = document.createElement('button')
  const next = document.createElement('button')
  back.type = next.type = 'button'
  back.textContent = 'Back'
  next.textContent = 'Continue'
  next.className = 'button navy'
  back.className = 'form-back'
  const actions = document.createElement('div')
  actions.className = 'actions'
  actions.append(back,next,submit)
  inquiry.append(actions)
  inquiry.prepend(progress)
  let current = 0
  const available = () => labels.filter(label => label.id !== 'organisation' || inquiry.elements.audience.value === 'agency')
  function show(focus) {
    const steps = available()
    const active = steps[current]
    labels.forEach(label => {label.hidden = label !== active})
    progress.textContent = 'Question '+(current+1)+' of '+steps.length
    back.hidden = current === 0
    next.hidden = current === steps.length-1
    submit.hidden = !next.hidden
    if (focus) active.querySelector('input,select,textarea').focus()
  }
  function advance() {
    if (available()[current].querySelector('input,select,textarea').reportValidity()) {current++;show(true)}
  }
  next.onclick = advance
  back.onclick = () => {current--;show(true)}
  inquiry.elements.audience.addEventListener('change',()=>show(false))
  inquiry.addEventListener('keydown',event=>{
    if(event.key==='Enter' && !next.hidden && event.target.tagName==='INPUT'){event.preventDefault();advance()}
  })
  show(false)
}

const processPanels = document.querySelectorAll('.route details')
for (const panel of processPanels) {
  panel.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && matchMedia('(hover: hover)').matches) {
      panel.open = true
    }
  })
}

if (new URLSearchParams(location.search).get('demo') === 'ratings') {
  const intro = document.querySelector('.story-intro')
  if (intro) intro.append(' Demo stars are illustrative.')
  for (const stars of document.querySelectorAll('[data-demo-stars]')) {
    const score = Math.random() < 0.5 ? 4 : 5
    stars.textContent = '★'.repeat(score) + '☆'.repeat(5-score)
    stars.setAttribute('role','img')
    stars.setAttribute('aria-label','Demo rating: '+score+' out of 5')
    stars.hidden = false
  }
}

function enableScrollReveals() {
  const preference = matchMedia('(prefers-reduced-motion: reduce)')
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return
  const targets = document.querySelectorAll('main :is(h1,h2,h3,p,figure,li,details,article,.button,.filters,.contact-form,.institution-mark,[data-university],.numbers-grid>a), footer .footer-grid>*, footer .social-row, footer .footer-base, footer .copyright')
  const offsets = [[-22,0,-0.7],[0,20,0.5],[22,0,0.7],[0,-15,-0.4]]
  const order = new Map()
  const running = new Set()
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const element = entry.target
      observer.unobserve(element)
      if (preference.matches || element.contains(document.activeElement)) continue
      const [x,y,angle] = offsets[order.get(element) % offsets.length]
      const effect = element.animate([
        {opacity:0.25,transform:'translate('+x+'px,'+y+'px) rotate('+angle+'deg)'},
        {opacity:1,transform:'none'}
      ], {duration:440,easing:'cubic-bezier(.2,.72,.25,1)'})
      running.add(effect)
      effect.finished.catch(()=>{}).finally(()=>running.delete(effect))
    }
  }, {threshold:0.01})
  for (const element of targets) {
    if (element.closest('.cover-slide,.track') || element.parentElement.closest('article,li,details,.contact-form,[data-university],.numbers-grid>a')) continue
    order.set(element,order.size)
    observer.observe(element)
  }
  preference.addEventListener('change',()=>{if(preference.matches) for(const effect of running) effect.cancel()})
}
enableScrollReveals()

document.documentElement.classList.add('js')

const menu = document.querySelector('.menu')
const navigation = document.querySelector('#navigation')
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(navigation.classList.toggle('open')))
})

const header = document.querySelector('.top')
const root = document.documentElement
let scrollFrame = 0
function updateHeader() {
  scrollFrame = 0
  const scrollable = root.scrollHeight - root.clientHeight
  const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
  header.classList.toggle('is-scrolled', window.scrollY > 8)
  header.style.setProperty('--page-scroll', progress)
}
function queueHeaderUpdate() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateHeader)
}
function measureHeader() {
  root.style.setProperty('--header-height', header.offsetHeight + 'px')
  queueHeaderUpdate()
}
measureHeader()
if ('ResizeObserver' in window) new ResizeObserver(measureHeader).observe(header)
window.addEventListener('resize', measureHeader)
window.addEventListener('scroll', queueHeaderUpdate, {passive:true})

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
  const audience = inquiry.elements.audience
  const organisation = inquiry.elements.organisation
  const phone = inquiry.elements.phone
  const questions = [...inquiry.querySelectorAll('label[data-answer]')]
  const submit = inquiry.querySelector('[type=submit]')
  const directSubmit = inquiry.hasAttribute('data-direct-submit')
  const submissionStatus = document.querySelector('#inquiry-status')
  const enquiryReceipt = document.querySelector('#enquiry-receipt')
  const progress = document.createElement('p')
  progress.setAttribute('role', 'status')
  const back = document.createElement('button')
  const next = document.createElement('button')
  back.type = next.type = 'button'
  back.textContent = 'Back'
  next.textContent = 'Continue'
  next.className = 'button navy'
  back.className = 'form-back'
  const actions = document.createElement('div')
  actions.className = 'actions'
  actions.append(back, next, submit)
  inquiry.append(actions)
  inquiry.prepend(progress)
  inquiry.noValidate = true
  let current = 0
  const fieldFor = label => label.querySelector('input,select,textarea')
  const steps = () => questions.filter(label => !fieldFor(label).disabled)

  function show(focus) {
    const visible = steps()
    const active = visible[current]
    for (const question of questions) question.hidden = question !== active
    progress.textContent = 'Question ' + (current + 1) + ' of ' + visible.length
    back.hidden = current === 0
    next.hidden = current === visible.length - 1
    submit.hidden = !next.hidden
    if (focus) fieldFor(active).focus()
  }

  function validate(field) {
    if (field.value && field.tagName !== 'SELECT') field.value = field.value.trim()
    if (field === phone) {
      const digits = phone.value.replace(/\D/g, '')
      const valid = /^[+0-9().\s-]+$/.test(phone.value) && digits.length >= 7 && digits.length <= 15
      phone.setCustomValidity(!phone.value || valid ? '' : 'Enter a phone number with 7 to 15 digits. You can include a country code.')
    }
    return field.checkValidity()
  }

  function advance() {
    const field = fieldFor(steps()[current])
    if (!validate(field)) return field.reportValidity()
    current++
    show(true)
  }

  function syncAudience() {
    const agency = audience.value === 'agency'
    organisation.disabled = !agency
    organisation.required = agency
    const greeting = agency
      ? 'Hello Ropex International, I have a student referral. Could we discuss their shortlist and how we would coordinate the application?'
      : 'Hello Ropex International, I’m putting together my university shortlist. Could we discuss courses, costs and the next intake?'
    for (const link of document.querySelectorAll('a[href^="https://wa.me/"]')) {
      const url = new URL(link.href)
      url.searchParams.set('text', greeting)
      link.href = url
    }
    show(false)
  }

  if (new URLSearchParams(location.search).get('audience') === 'agency') audience.value = 'agency'
  audience.addEventListener('change', syncAudience)
  next.addEventListener('click', advance)
  back.addEventListener('click', () => { current--; show(true) })
  inquiry.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing && event.target.tagName === 'INPUT' && !next.hidden) {
      event.preventDefault()
      advance()
    }
  })
  inquiry.addEventListener('submit', async event => {
    event.preventDefault()
    if (submit.disabled) return
    if (!next.hidden) return advance()
    const visible = steps()
    const invalid = visible.findIndex(label => !validate(fieldFor(label)))
    if (invalid !== -1) {
      current = invalid
      show(true)
      return fieldFor(visible[current]).reportValidity()
    }
    const subject = audience.value === 'agency' ? 'Agency enquiry' : 'Study-abroad enquiry'
    if (directSubmit) {
      const data = new FormData(inquiry)
      data.set('subject', audience.value === 'agency' ? 'Ropex website enquiry - Agency referral' : 'Ropex website enquiry - Study abroad')
      for (const control of inquiry.elements) control.disabled = true
      submissionStatus.textContent = 'Sending your enquiry…'
      let sent = false
      try {
        const response = await fetch(inquiry.action, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
          signal: AbortSignal.timeout(15000)
        })
        sent = response.ok && (await response.json()).ok === true
      } catch {
        // Keep the visitor’s answers available if the request fails.
      }
      if (sent) {
        inquiry.reset()
        inquiry.hidden = true
        submissionStatus.textContent = ''
        document.querySelector('#form-note').hidden = true
        inquiry.closest('.contact-form').querySelector('h2').hidden = true
        enquiryReceipt.hidden = false
        enquiryReceipt.querySelector('h2').focus()
      } else {
        for (const control of inquiry.elements) control.disabled = false
        syncAudience()
        submissionStatus.textContent = 'We couldn’t confirm delivery. Please try again or use the contact details on this page.'
        submit.focus()
      }
      return
    }
    const answers = visible.map(label => {
      const field = fieldFor(label)
      const answer = field.tagName === 'SELECT' ? field.selectedOptions[0].text : field.value
      return answer ? label.dataset.answer + ': ' + answer : ''
    }).filter(Boolean)
    location.href = inquiry.action + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(answers.join('\r\n'))
  })
  syncAudience()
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

const processPanels = document.querySelectorAll('.route details')
for (const panel of processPanels) {
  panel.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && matchMedia('(hover: hover)').matches) {
      panel.open = true
    }
  })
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

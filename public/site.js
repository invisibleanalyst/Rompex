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
        captureRopexEvent('enquiry_submitted')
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
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return

  const preference = matchMedia('(prefers-reduced-motion: reduce)')
  const compact = matchMedia('(max-width: 640px)')
  const cards = '.client-stat, .service-tile, .quotes > .story, .destination-grid > article, .journal-card, [data-university]'
  const photos = '.accommodation-photo, .destination-grid img, .destination-feature img'
  const groups = [
    '.section-top', '.accommodation-copy', '.band-inner', '.reader-chapter',
    '.service-entry', '.contact-form', '.contact-details', '.consultation-card',
    '.journey > :is(div, ol, ul)', '.reader-help', '.feature-head', '.library-head',
    '.footer-grid > *', '.footer-base'
  ].join(', ')
  const targets = document.querySelectorAll(
    `main :is(${cards}, ${photos}, ${groups}, section > h2, section > .wrap > h2), footer :is(${groups})`
  )
  const running = new Map()
  const delays = new WeakMap()
  const siblingCounts = new WeakMap()
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const element = entry.target
      observer.unobserve(element)
      if (preference.matches || element.contains(document.activeElement)) continue

      const photo = element.matches(photos)
      const step = compact.matches ? 30 : 55
      const effect = element.animate(photo ? [
        {clipPath:'inset(22% 0 0)', opacity:0.65},
        {clipPath:'inset(0 0 0)', opacity:1}
      ] : [
        {opacity:0.72, translate:'0 12px'},
        {opacity:1, translate:'none'}
      ], {
        duration:photo ? 520 : 400,
        delay:(delays.get(element) || 0) * step,
        easing:'cubic-bezier(.2,.72,.25,1)',
        fill:'backwards'
      })
      running.set(element, effect)
      effect.finished.catch(() => {}).finally(() => running.delete(element))
    }
  }, {threshold:0.01})

  for (const element of targets) {
    if (element.closest('.cover, .destination-cover, .service-cover, .about-cover, .profile-cover, .page-intro, .track')) continue
    if (!element.matches(photos) && element.parentElement.closest(groups)) continue
    if (element.matches(cards)) {
      const parent = element.parentElement
      const index = siblingCounts.get(parent) || 0
      delays.set(element, Math.min(index, 2))
      siblingCounts.set(parent, index + 1)
    }
    observer.observe(element)
  }

  document.addEventListener('focusin', event => {
    for (const [element, effect] of running) {
      if (element.contains(event.target)) effect.cancel()
    }
  })
  preference.addEventListener('change', () => {
    if (preference.matches) for (const effect of running.values()) effect.cancel()
  })
}
enableScrollReveals()

// PostHog is enabled only on the public Ropex website.
if (['ropex.co.ke', 'www.ropex.co.ke'].includes(location.hostname)) {
  const replayKey = 'ropex-replay-permission'
  let replayAllowed = false
  try {
    replayAllowed = sessionStorage.getItem(replayKey) === 'yes'
  } catch {
    // Recording remains off when the browser blocks storage.
  }

  const footer = document.querySelector('.footer-base')
  if (footer) {
    const replayChoice = document.createElement('div')
    const replayToggle = document.createElement('button')
    replayToggle.type = 'button'
    replayToggle.className = 'button navy'
    replayToggle.textContent = replayAllowed ? 'Stop session recording' : 'Allow session recording'
    const replayNote = document.createElement('small')
    replayNote.textContent = 'Optional PostHog recording helps us improve this site. Enquiry fields are hidden. Your choice applies to this tab.'
    replayChoice.append(replayToggle, document.createElement('br'), replayNote)
    footer.before(replayChoice)
    replayChoice.className = 'wrap'
    replayToggle.addEventListener('click', () => {
      try {
        if (replayAllowed) {
          window.posthog?.stopSessionRecording()
          sessionStorage.removeItem(replayKey)
          replayToggle.textContent = 'Session recording stopped'
          replayToggle.disabled = true
        } else {
          sessionStorage.setItem(replayKey, 'yes')
          location.reload()
        }
      } catch {
        replayNote.textContent = 'Session recording preferences are unavailable in this browser.'
      }
    })
  }

  // Official PostHog JavaScript loader.
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  window.posthog.init('phc_DjkTwGm9NcNtvU39jXvPWTNNKbtZVgad5wNjrqXBEM23', {
    api_host: 'https://us.i.posthog.com',
    defaults: '2026-08-30',
    autocapture: false,
    capture_pageview: true,
    disable_session_recording: !replayAllowed,
    session_recording: {
      maskAllInputs: true,
      blockSelector: '.contact-form',
      recordCrossOriginIframes: false
    },
    person_profiles: 'never',
    ...(replayAllowed ? { persistence: 'sessionStorage' } : { cookieless_mode: 'always' }),
    disable_surveys: true
  })

  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]')
    if (link?.hostname === 'wa.me') captureRopexEvent('whatsapp_clicked')
    if (link?.hostname === 'cal.com' && link.pathname.replace(/\/$/, '') === '/ropex-international/free-consultation') {
      captureRopexEvent('consultation_booking_clicked')
    }
  })
}

function captureRopexEvent(name) {
  window.posthog?.capture(name)
}

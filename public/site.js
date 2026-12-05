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

  const reportedSteps = new Set()
  inquiry.addEventListener('focusin', () => {
    captureRopexEvent('enquiry_started')
    reportStep()
  }, {once:true})

  function reportStep() {
    const step = fieldFor(steps()[current]).name
    if (reportedSteps.has(step)) return
    reportedSteps.add(step)
    captureRopexEvent('enquiry_step_viewed', {step, position:current + 1})
  }

  function show(focus) {
    const visible = steps()
    const active = visible[current]
    for (const question of questions) question.hidden = question !== active
    progress.textContent = 'Question ' + (current + 1) + ' of ' + visible.length
    back.hidden = current === 0
    next.hidden = current === visible.length - 1
    submit.hidden = !next.hidden
    if (focus) {
      fieldFor(active).focus()
      reportStep()
    }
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

  const audienceLinks = [...document.querySelectorAll('[data-whatsapp-audience]')]
    .map(link => ({link, studyHref:link.href}))

  function syncAudience() {
    const agency = audience.value === 'agency'
    organisation.disabled = !agency
    organisation.required = agency
    for (const {link, studyHref} of audienceLinks) {
      const url = new URL(studyHref)
      if (agency) url.searchParams.set('text', 'Hello Ropex International, I have a student referral. Could we discuss their shortlist and how we would coordinate the application?')
      link.href = url.href
      link.dataset.whatsappService = agency ? 'agency_referral' : 'study_abroad'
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
      captureRopexEvent('enquiry_submit_attempted')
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
        captureRopexEvent('enquiry_delivery_failed')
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
  const photos = '.accommodation-photo, .destination-grid img, .destination-feature img, .journal-card img'
  const headings = '.section-top h2, .accommodation-copy h2, .band-inner h2, section > h2, section > .wrap > h2'
  const groups = [
    '.section-top', '.accommodation-copy', '.band-inner', '.reader-chapter',
    '.service-entry', '.contact-form', '.contact-details', '.consultation-card',
    '.journey > :is(div, ol, ul)', '.reader-help', '.feature-head', '.library-head',
    '.footer-grid > *', '.footer-base'
  ].join(', ')
  const targets = document.querySelectorAll(
    `main :is(${cards}, ${photos}, ${groups}, ${headings}), footer :is(${groups})`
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
      const heading = element.matches(headings)
      const card = element.matches(cards)
      const index = delays.get(element) || 0
      const step = compact.matches ? 45 : 85
      const frames = photo ? [
        {clipPath:'inset(0 0 85% 0)', opacity:0.35},
        {clipPath:'inset(0 0 0 0)', opacity:1}
      ] : heading ? [
        {clipPath:'inset(0 0 100% 0)', translate:'0 28px', opacity:0.4},
        {clipPath:'inset(0 0 -12% 0)', translate:'none', opacity:1}
      ] : [
        {
          opacity:card ? 0.35 : 0.65,
          translate:card && !compact.matches ? '0 ' + (24 + index * 8) + 'px' : '0 18px',
          scale:card ? '0.965' : '1'
        },
        {opacity:1, translate:'none', scale:'1'}
      ]
      const effect = element.animate(frames, {
        duration:photo ? 850 : heading ? 680 : 580,
        delay:index * step,
        easing:'cubic-bezier(.16,1,.3,1)',
        fill:'backwards'
      })
      running.set(element, effect)
      effect.finished.catch(() => {}).finally(() => running.delete(element))
    }
  }, {threshold:0.01})

  for (const element of targets) {
    if (element.closest('.cover, .destination-cover, .service-cover, .about-cover, .profile-cover, .page-intro, .track')) continue
    if (!element.matches(`${photos}, ${headings}`) && element.parentElement.closest(groups)) continue
    if (element.matches('.contact-form, .contact-details, .consultation-card, .footer-base')) continue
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
  const consentKey = 'ropex-optional-cookies-v1'
  let consent
  try { consent = localStorage.getItem(consentKey) } catch {}
  let analyticsLoaded = false
  let trackingActive = false
  let sectionObserver

  function startAnalytics() {
    if (trackingActive) return
    trackingActive = true
    if (analyticsLoaded) {
      window.posthog.set_config({disable_persistence:false, disable_session_recording:false})
      window.posthog.opt_in_capturing()
      window.posthog.startSessionRecording()
      captureRopexEvent('$pageview')
    } else {
      analyticsLoaded = true
      // Official PostHog JavaScript loader.
      !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
      window.posthog.init('phc_DjkTwGm9NcNtvU39jXvPWTNNKbtZVgad5wNjrqXBEM23', {
        api_host: 'https://us.i.posthog.com',
        defaults: '2026-08-30',
        autocapture: false,
        capture_pageview: true,
        capture_pageleave: true,
        disable_session_recording: false,
        persistence: 'cookie',
        session_recording: {
          maskAllInputs: true,
          blockSelector: '.contact-form, #inquiry, #ropex-cookie-panel',
          recordCrossOriginIframes: false,
          recordBody: false,
          recordHeaders: false
        },
        enable_recording_console_log: false,
        person_profiles: 'never',
        disable_surveys: true
      })
      window.posthog.opt_in_capturing()
    }

    if ('IntersectionObserver' in window) {
      const sections = document.querySelectorAll('main > section')
      const positions = new Map([...sections].map((section, index) => [section, index + 1]))
      sectionObserver = new IntersectionObserver(entries => {
        for (const {target, isIntersecting} of entries) {
          if (!isIntersecting) continue
          sectionObserver.unobserve(target)
          const heading = target.querySelector('h1, h2')
          captureRopexEvent('site_section_viewed', {
            page:location.pathname,
            section:target.id || heading?.textContent.trim() || 'Untitled section',
            position:positions.get(target)
          })
        }
      }, {rootMargin:'-25% 0px -25% 0px'})
      for (const section of sections) sectionObserver.observe(section)
    }
  }

  function stopAnalytics() {
    if (!trackingActive) return
    trackingActive = false
    sectionObserver?.disconnect()
    window.posthog.stopSessionRecording()
    window.posthog.opt_out_capturing({clear_persistence:true})
    window.posthog.set_config({disable_persistence:true, disable_session_recording:true})
  }

  const footer = document.querySelector('.footer-base')
  const settings = document.createElement('button')
  settings.type = 'button'
  settings.textContent = 'Cookie settings'
  settings.setAttribute('aria-controls', 'ropex-cookie-panel')
  settings.style.cssText = 'background:none;border:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer;padding:.25rem'

  const panel = document.createElement('aside')
  panel.id = 'ropex-cookie-panel'
  panel.setAttribute('aria-labelledby', 'ropex-cookie-title')
  panel.style.cssText = 'position:fixed;inset:auto max(12px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) auto;width:min(450px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto;z-index:1000;background:#fff;color:#171e30;border:1px solid #d9dbe5;border-radius:12px;box-shadow:0 10px 36px #171e3033;padding:20px;box-sizing:border-box'
  panel.innerHTML = '<h2 id="ropex-cookie-title" tabindex="-1" style="font-size:1.25rem;line-height:1.2;margin:0 0 8px">Cookie choices</h2><p style="font-size:.9rem;line-height:1.5;margin:0 0 14px">We use optional cookies and PostHog session recordings to understand how visitors use Ropex. Recordings exclude the enquiry form. You can change your choice anytime in Cookie settings.</p><div style="display:flex;flex-wrap:wrap;gap:8px"><button type="button" class="button navy">Accept optional cookies</button><button type="button" class="button navy">Reject optional cookies</button></div>'
  const [accept, reject] = panel.querySelectorAll('button')

  function showChoices(open) {
    panel.hidden = !open
    settings.setAttribute('aria-expanded', String(open))
  }

  function applyConsent(value) {
    consent = value
    showChoices(consent !== 'accepted' && consent !== 'rejected')
    if (consent === 'accepted') startAnalytics()
    else stopAnalytics()
  }

  function saveConsent(value) {
    try { localStorage.setItem(consentKey, value) } catch {}
    const returnFocus = panel.contains(document.activeElement)
    applyConsent(value)
    if (returnFocus && settings.isConnected) settings.focus({preventScroll:true})
  }

  accept.addEventListener('click', () => saveConsent('accepted'))
  reject.addEventListener('click', () => saveConsent('rejected'))
  settings.addEventListener('click', () => {
    showChoices(panel.hidden)
    if (!panel.hidden) panel.querySelector('h2').focus()
  })
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape' && ['accepted', 'rejected'].includes(consent)) {
      showChoices(false)
      settings.focus({preventScroll:true})
    }
  })
  window.addEventListener('storage', event => {
    if (event.key === consentKey && event.newValue !== consent) applyConsent(event.newValue)
  })
  footer?.append(settings)
  document.body.append(panel)
  applyConsent(consent)

  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]')
    if (link?.hostname === 'wa.me') {
      captureRopexEvent('whatsapp_clicked', {service:link.dataset.whatsappService || 'general'})
    }
    if (link?.hostname === 'cal.com' && link.pathname.replace(/\/$/, '') === '/ropex-international/free-consultation') {
      captureRopexEvent('consultation_booking_clicked')
    }
  })
}

function captureRopexEvent(name, properties) {
  const params = new URLSearchParams(location.search)
  const referral = params.get('utm_source') === 'client_referral' &&
    params.get('utm_campaign') === 'client_referrals'
  window.posthog?.capture(name, referral ? {...properties, lead_source:'client_referral'} : properties)
}

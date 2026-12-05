import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { dirname, join } from 'node:path'
import { readingGuides } from './reading-guides.mjs'
import { institutionGuides } from './institution-guides.mjs'
import { countries, articles, testimonials, studentStories } from './content.mjs'

const profiles = JSON.parse(readFileSync("profile-notes.json","utf8"))
const universities = JSON.parse(readFileSync('universities.json', 'utf8'))
const preview = process.argv.includes('--reference')
const media = JSON.parse(readFileSync('media.json', 'utf8'))
const email = 'info@ropex.co.ke'
function httpsSetting(name) {
  // Accept the former prefix for deployments with existing environment settings.
  const legacyName = name.replace(/^ROPEX_/, 'ROMPEX_')
  const value = process.env[name]?.trim() || process.env[legacyName]?.trim()
  if (!value) return ''
  const url = new URL(value)
  if (url.protocol !== 'https:' || url.username || url.password) {
    throw new Error(`${name} must be a public HTTPS URL.`)
  }
  return url.href
}
const inquiryUrl = httpsSetting('ROPEX_TYPEFORM_URL')
const canonicalSite = httpsSetting('ROPEX_SITE_URL') || 'https://ropex.co.ke'
const siteOrigin = new URL(canonicalSite).origin
const indexablePaths = []
const formspreeUrl = httpsSetting('ROPEX_FORMSPREE_URL') || (inquiryUrl ? '' : 'https://formspree.io/f/maejwlkl')
if (formspreeUrl && !/^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(formspreeUrl)) {
  throw new Error('ROPEX_FORMSPREE_URL must be a Formspree form endpoint.')
}
const consultationUrl = httpsSetting('ROPEX_CAL_STUDENT_URL') || 'https://cal.com/ropex-international/free-consultation'
const agencyUrl = httpsSetting('ROPEX_CAL_AGENCY_URL')
const nav = [['Services','/services/'],['Destinations','/destinations/'],['Universities','/universities/'],['Fieldnotes','/fieldnotes/'],['About','/about/'],['Contact','/contact/']]
const output = preview ? 'dist-reference' : 'dist'
const siteStyles = readFileSync('public/style.css')
const siteStylesName = `style-${createHash('sha256').update(siteStyles).digest('hex').slice(0, 12)}.css`
const siteScript = readFileSync('public/site.js')
const siteScriptName = `site-${createHash('sha256').update(siteScript).digest('hex').slice(0, 12)}.js`
const escape = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]))
const bookingHref = consultationUrl ? escape(consultationUrl) : '/contact/#consultation'
const slug = value => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
const country = name => ({UK:'United Kingdom',US:'United States',UAE:'United Arab Emirates'}[name] || name)
const photo = (file, caption, eager = false) => `<figure><img src="${media[`photos/${file}`].file}" alt="${escape(caption)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}><figcaption>${escape(caption)}</figcaption></figure>`
const wordmark = '<a class="wordmark" href="/" aria-label="Ropex International home"><b>Ropex<span>.</span></b><small>International</small></a>'
const link = (text, href, style = 'text-link') => `<a class="${style}" href="${href}">${text}</a>`
const pad = value => String(value).padStart(2, '0')
const globe = '<svg class="globe" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><circle cx="12" cy="12" r="9.4"/><ellipse cx="12" cy="12" rx="4.3" ry="9.4"/><path d="M3 9h18M3 15h18"/></svg>'
const kicker = label => `<p class="kicker">${label}</p>`

const whatsappDraft = message => 'https://wa.me/254784115454?text=' + encodeURIComponent(message)
const whatsappUrl = whatsappDraft('Hello Ropex International, I’d like help with studying abroad.\nCountry or course I’m considering: \nWhen I’d like to start: ')
const visaWhatsApp = whatsappDraft('Hello Ropex International, I’d like help with a visit visa.\nCountry I plan to visit: \nTravel dates: \nPurpose of visit: ')
const whatsappLink = (label, url, service, style = 'text-link') =>
  `<a class="${style}" href="${escape(url)}" data-whatsapp-service="${service}">${label}</a>`
const socialGlyphs = {
  Instagram:'<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.7" r="1.2"/>',
  LinkedIn:'<circle cx="4.5" cy="5" r="2"/><path d="M3 9h3v12H3zm6 0h3v1.6c1-1.5 2.4-2 4-2 3.5 0 5 2.1 5 5.6V21h-3.5v-6.4c0-2-.6-3-2.1-3-1.7 0-2.9 1.1-2.9 3.4v6H9z"/>',
  X:'<path d="M17.3 3h3.1l-6.8 7.8L21.6 21h-6.3l-4.9-6.4L4.8 21H1.7l7.3-8.4L1.4 3h6.5l4.4 5.8zM16.2 19.2h1.7L6.9 4.7H5.1z"/>',
  Facebook:'<path d="M14.5 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.8 1.8-1.8H18V2.3a23 23 0 0 0-2.7-.2c-2.8 0-4.6 1.7-4.6 4.8v2.6H8v3.5h2.7v9z"/>'
}
const socials = ['Instagram','LinkedIn','Facebook','X'].map(name=>{
  const url = httpsSetting('ROPEX_'+name.toUpperCase()+'_URL')
  const icon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${socialGlyphs[name]}</svg>`
  return url ? `<a href="${escape(url)}" aria-label="${name}">${icon}</a>` : `<span role="img" aria-label="${name}" title="${name}">${icon}</span>`
}).join('')
const pageDescriptions = {
  '/privacy/': 'How Ropex International handles website enquiries, consultation bookings, cookies and session recordings.',
  '/image-credits/': 'Sources for the campus photographs and university marks used on the Ropex International website.',
  '/': 'Explore study-abroad options with Ropex International in Westlands, Nairobi. Compare universities and destinations or request a free consultation.',
  '/services/': 'Get study-abroad guidance in Westlands, Nairobi. Ropex International helps students compare courses, plan costs, prepare applications, review offers and book accommodation across Europe.',
  '/destinations/': 'Compare study destinations, campuses and the questions to ask before applying abroad.',
  '/universities/': 'Browse the Ropex university directory by country and read guides to comparing courses, campuses and costs.',
  '/fieldnotes/': 'Practical study-abroad guides for students in Kenya, from your first consultation to comparing offers and visiting campuses.',
  '/about/': 'Meet Ropex International, a study-abroad advisory service for students, families and agencies in Westlands, Nairobi.',
  '/contact/': 'Book a free study-abroad consultation with Ropex International in Westlands, Nairobi. Discuss courses, entry requirements, study costs and next steps.',
}

function searchMetadata(title, path) {
  const article = articles.find(a => path === `/fieldnotes/${a.slug}/`)
  const profile = universities.find(u => path === `/universities/${slug(u.name)}/`)
  const destination = countries.find(c => path === `/destinations/${c.slug}/`)
  const destinationDescription = destination && `Considering study in ${destination.name}? Compare university profiles and check course entry, living costs and accommodation before applying.`
  const description = pageDescriptions[path] || article?.summary || (profile && profiles[profile.name].overview) || destinationDescription || 'Find study-abroad services and university guides from Ropex International in Nairobi.'
  const meta = `<meta name="description" content="${escape(description)}">`
  const url = escape(siteOrigin + path)
  const share = `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:title" content="${escape(title)} - Ropex International"><meta property="og:description" content="${escape(description)}"><meta property="og:site_name" content="Ropex International"><meta property="og:type" content="${article ? 'article' : 'website'}">`
  if (path === '/404/') return meta + '<meta name="robots" content="noindex">'
  const section = [article && ['Fieldnotes','/fieldnotes/'], profile && ['Universities','/universities/'], destination && ['Destinations','/destinations/']].find(Boolean)
  if (section) {
    const breadcrumb = {
      '@context':'https://schema.org',
      '@type':'BreadcrumbList',
      itemListElement:[section,[title,path]].map(([name,href],index)=>({
        '@type':'ListItem', position:index + 1, name, item:siteOrigin + href
      }))
    }
    const encoded = JSON.stringify(breadcrumb).replaceAll('<','\\u003c')
    return meta + share + `<script type="application/ld+json">${encoded}</script>`
  }
  if (path !== '/') return meta + share
  const organisation = JSON.stringify({
    '@context':'https://schema.org',
    '@type':'Organization',
    name:'Ropex International',
    url:siteOrigin+'/',
    logo:siteOrigin+'/apple-touch-icon.png',
    telephone:'+254792131719',
    email,
    address:{'@type':'PostalAddress',addressLocality:'Nairobi',addressCountry:'KE'},
  }).replaceAll('<','\\u003c')
  const website = JSON.stringify({
    '@context':'https://schema.org',
    '@type':'WebSite',
    name:'Ropex International',
    alternateName:'Ropex',
    url:siteOrigin+'/',
  })
  return `${meta}${share}<script type="application/ld+json">${organisation}</script><script type="application/ld+json">${website}</script>`
}

function layout(title, content, path) {
  const links = nav.map(([label,href]) => `<a href="${href}" ${path.startsWith(href) ? 'aria-current="true"' : ''}>${label}</a>`).join('')
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${searchMetadata(title,path)}<title>${escape(title)} - Ropex International</title><link rel="icon" sizes="96x96" type="image/png" href="/favicon-96.png"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"><link rel="icon" sizes="any" type="image/svg+xml" href="/favicon.svg"><link rel="stylesheet" href="/${siteStylesName}"><script defer src="/${siteScriptName}"></script></head><body><a class="skip" href="#main">Skip to content</a><header class="top"><div class="wrap header">${wordmark}<button class="menu" aria-expanded="false" aria-controls="navigation">Menu <span aria-hidden="true">☰</span></button><nav id="navigation" aria-label="Main navigation">${links}</nav><div class="header-actions"><a class="button navy" href="${bookingHref}">Free online consultation</a><a class="button whatsapp" href="${whatsappUrl}" data-whatsapp-audience data-whatsapp-service="study_abroad"><img src="/whatsapp.svg" width="18" height="18" alt="">WhatsApp</a></div></div></header><main id="main" data-area="${path.split('/')[1] || 'home'}">${content}</main><footer><div class="wrap footer-grid"><div>${wordmark}<p>Study-abroad guidance<br>Westlands, Nairobi, Kenya</p></div><nav aria-label="Footer navigation"><h2>Explore</h2>${links}</nav><div class="footer-contact"><h2>Contact</h2><a href="tel:+254792131719">Call +254 792 131 719</a><a href="${whatsappUrl}" data-whatsapp-audience data-whatsapp-service="study_abroad">WhatsApp +254 784 115 454</a><a href="mailto:${email}">${email}</a><a href="/contact/?audience=agency">Agency enquiries</a></div><div><h2>Social</h2><div class="social-row" aria-label="Social channels">${socials}</div></div></div><div class="wrap footer-base"><small>© 2026 Ropex International Ltd. All Rights Reserved.</small><span><a href="/privacy/">Privacy and cookies</a><a href="#main">Back to top ↑</a></span></div></footer></body></html>`
}
function page(path,title,body) {
  indexablePaths.push(path)
  const file = join(output,path,'index.html')
  mkdirSync(dirname(file),{recursive:true})
  writeFileSync(file,layout(title,body,path).replaceAll('—',' - ').replaceAll(' · ',' - '))
}
const intro = (section,title,summary) => `<header class="wrap page-intro">${kicker(section)}<h1>${title}</h1><p class="lead">${summary}</p></header>`
const band = (title,copy,href='/contact/',label='Let’s talk') => `<section class="band"><div class="wrap band-inner"><div>${kicker('Ropex International')}<h2>${title}</h2></div><div><p>${copy}</p>${link(label,href,'button citron')}</div></div></section>`
const campusCover = [
  {file:'manitoba-fort-garry.jpg', campus:'Fort Garry campus', name:'University of Manitoba', place:'Winnipeg, Canada'},
  {file:'galway-quadrangle.jpg', campus:'The Quadrangle', name:'University of Galway', place:'Galway, Ireland'},
  {file:'ubc-vancouver.jpg', campus:'Vancouver campus', name:'University of British Columbia', place:'Vancouver, Canada'},
]
function cover() {
  const slides = campusCover.map(({file,campus,name,place},i)=>`<figure class="cover-slide" ${i ? 'hidden' : ''}>
    <img src="${media['photos/'+file].file}" alt="${escape(campus+' at '+name)}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
    <figcaption><span>${escape(place)}</span><a href="/universities/${slug(name)}/">${escape(name)}</a><small>${escape(campus)}</small></figcaption>
  </figure>`).join('')
  return `<section class="cover"><div class="cover-copy">
    ${kicker( '<svg width="19" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/></svg> Westlands · Nairobi' )}
    <h1>Study abroad<br><em>from Nairobi.</em></h1>
    <p>Our Westlands team helps students in Kenya check entry requirements, compare tuition and living costs, and prepare their university applications.</p>
    <div class="actions">${link('Explore universities','/universities/','button citron')}${link('Free online consultation','/contact/#consultation')}</div>
  </div><div class="campus-view" aria-label="Featured campuses">${slides}
    <div class="slide-controls" hidden><button type="button" data-cover-step="-1" aria-label="Previous campus">←</button><output aria-live="polite" aria-atomic="true">01 / ${pad(campusCover.length)}</output><button type="button" data-cover-step="1" aria-label="Next campus">→</button></div>
  </div></section>`
}

const markItems = universities.map(u => `<a href="/universities/${slug(u.name)}/"><img src="${media[u.mark].file}" alt="${escape(u.name)}" width="220" height="56" loading="lazy"></a>`).join('')
const carousel = `<section class="wrap logo-section" aria-label="University logos">
  <div class="section-top"><div><h2>Browse university profiles</h2></div><button id="motion" hidden aria-label="Pause university logos" aria-pressed="false">Ⅱ</button></div>
  <div class="marquee"><div class="track"><div class="marks">${markItems}</div><div class="marks duplicate" aria-hidden="true" inert>${markItems}</div></div></div>
</section>`
const topics = ['Application prep','Offer decisions','Campus life']
function articleCards() {
  return `<div class="journal-grid">${articles.map((a,i)=>`<article class="journal-card"><a href="/fieldnotes/${a.slug}/">${photo(a.image,a.campus)}<div>${kicker(topics[i])}<h3>${a.title}</h3><p>${a.summary}</p></div></a></article>`).join('')}</div>`
}
const fieldnotesPreview = `<section class="journal section"><div class="wrap"><div class="section-top"><div>${kicker('The reading room')}<h2>Fieldnotes<span class="blue-dot">.</span></h2></div>${link('All guides','/fieldnotes/')}</div>${articleCards()}</div></section>`

const directoryDestinations = new Set(universities.map(u=>u.country))
const studentSupport = [
  ['United Kingdom', 8], ['Germany', 6], ['Spain', 4], ['Australia', 3],
  ['Canada', 2], ['Ireland', 2], ['Malta', 2], ['United Arab Emirates', 2],
  ['New Zealand', 1], ['Poland', 1],
]
const visitVisaSupport = [
  ['Ireland', 6], ['Germany', 4], ['Finland', 2], ['Poland', 2], ['Luxembourg', 1],
]
const totalSupported = breakdown => breakdown.reduce((total, [, count]) => total + count, 0)
const metrics = [
  [totalSupported(studentSupport), 'Students supported'],
  [studentSupport.length, 'Study destinations'],
  [totalSupported(visitVisaSupport), 'Visit visa cases supported'],
]
const metricsSection = `<section class="numbers" id="client-experience" aria-label="Ropex client experience">
  <dl class="wrap client-stats">${metrics.map(([count,label])=>`
    <div class="client-stat"><dt>${label}</dt><dd>${count}</dd></div>`).join('')}</dl>
</section>`
function carouselControls(label) {
  return `<div class="quote-controls" hidden>
    <button type="button" data-quote-step="-1" aria-label="Previous ${label}">←</button>
    <button type="button" data-quote-step="1" aria-label="Next ${label}">→</button>
  </div>`
}
const homepageStories = [
  {name:'Rose Mosero',origin:'Kenya',university:'Deakin & Macquarie universities',title:'From law school to data protection',summary:'Rose combined law and cybersecurity studies in Australia. Back in Kenya, she put both disciplines to work in data protection.',image:'rose',source:'https://www.studyaustralia.gov.au/en/tools-and-resources/student-stories/rose-from-kenya'},
  {name:'Angella Ndaka',origin:'Kenya',university:'Australian National University',title:'Taking public policy home',summary:'After graduating with distinction, Angella returned to Kenya to tackle barriers keeping girls out of school.',image:'angella',source:'https://www.studyaustralia.gov.au/en/tools-and-resources/student-stories/angella-kenya'},
  ...['ubc','galway','rowan'].map(photo=>studentStories.find(s=>s.photo===photo))
]
const portraits = {rose:'https://www.studyaustralia.gov.au/adobe/dynamicmedia/deliver/dm-aid--f61603a1-1ba7-4466-acb6-7955637049a5/rose-mosero-3x2.jpg',angella:'https://www.studyaustralia.gov.au/adobe/dynamicmedia/deliver/dm-aid--9ca7635a-3c35-4d2b-81c0-e4d3618f7e8f/angella-ndaka.jpg'}
const storiesSection = `<section class="section wrap student-stories" aria-labelledby="student-stories-heading" data-card-carousel>
  <div class="section-top"><div>${kicker('Student perspectives')}<h2 id="student-stories-heading">African students <em>abroad.</em></h2>
  <p class="story-intro">Read how students from Kenya and Nigeria chose their courses and built careers after studying abroad. Stories are sourced from universities and Study Australia.</p></div>${carouselControls('student story')}</div>
  <div class="quotes" tabindex="0" aria-label="Student stories">
    ${homepageStories.map(story=>`<article class="story">
      <img src="${portraits[story.image] || `/media/students/${story.photo}.webp`}" alt="" loading="lazy" width="560" height="340">
      <div class="story-body">
        <p class="eyebrow">${escape(story.origin)} · ${escape(story.university)}</p>
        <h3>${escape(story.name)}</h3><p class="story-topic">${escape(story.title)}</p>
        <p>${escape(story.summary)}</p>

        ${link('Read the original profile',escape(story.source))}
      </div>
    </article>`).join('')}
  </div>
</section>`
function testimonialSection() {
  const approved = testimonials.slice(0,5)
  if (!approved.length) return ''
  const cards = approved.map(({quote,name,context,rating})=>`<figure>${Number.isInteger(rating) && rating>=1 && rating<=5 ? `<span class="review-score" role="img" aria-label="${rating} out of 5 stars">${Array.from({length:5},(_,i)=>`<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="${i<rating?'currentColor':'none'}"><path d="m12 2 3 6.3 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1z"/></svg>`).join('')} <b>${rating}/5</b></span>` : ''}
    <blockquote><p>“${escape(quote)}”</p></blockquote>
    <figcaption><strong>${escape(name)}</strong>${context ? `<small>${escape(context)}</small>` : ''}</figcaption>
  </figure>`).join('')
  const controls = approved.length > 1 ? carouselControls('testimonial') : ''
  return `<section class="section wrap" aria-labelledby="testimonial-heading" data-card-carousel>
    <div class="section-top"><h2 id="testimonial-heading">Ropex client reviews</h2>${controls}</div>
    <div class="quotes" tabindex="0" aria-label="Testimonials">${cards}</div>
  </section>`
}
function destinationCards() {
  return `<div class="destination-grid">${countries.map(c=>{
    const count = universities.filter(u=>u.country===(c.short || c.name)).length
    return `<article><a href="/destinations/${c.slug}/">${photo(c.image,c.campus)}<div class="destination-label"><h3>${c.name}</h3><small>${count} ${count===1?'university':'universities'}</small></div></a></article>`
  }).join('')}</div>`
}
const accommodationWhatsApp = whatsappDraft('Hello Ropex International, I’d like help booking accommodation in Europe. My destination city, dates and budget are: ')
const accommodationPreview = `<section class="accommodation-feature" aria-labelledby="accommodation-preview-title">
  <div class="wrap accommodation-layout">
    <div class="accommodation-copy">
      ${kicker('Accommodation booking')}
      <h2 id="accommodation-preview-title">Find a place to stay in Europe.</h2>
      <p>Travelling for study or a visit? Ropex helps you compare places by location, total cost and booking terms, then guides you through the booking.</p>
      ${link('Explore accommodation support','/services/#accommodation-booking','button navy')}
    </div>
    <div class="accommodation-visual">
      <img class="accommodation-photo" src="/photos/settling-in-europe.webp" width="1200" height="800" loading="lazy" decoding="async" alt="Illustration of a student opening the curtains in a sunlit room, with a suitcase unpacked on the bed">
      <aside class="accommodation-brief" aria-labelledby="accommodation-brief-title">
      <h3 id="accommodation-brief-title">What to send us</h3>
      <dl>
        <div><dt>Destination</dt><dd>City or campus</dd></div>
        <div><dt>Travel dates</dt><dd>Arrival and departure</dd></div>
        <div><dt>Budget</dt><dd>Price range and currency</dd></div>
      </dl>
      ${whatsappLink('Ask on WhatsApp', accommodationWhatsApp, 'accommodation')}
      </aside>
    </div>
  </div>
</section>`
const accommodationService = `<section id="accommodation-booking" class="service-entry">
  ${kicker('Accommodation booking across Europe')}
  <h2>Find a place to stay before you travel.</h2>
  <p>Ropex helps you compare and book accommodation in Europe. If you’re studying, start with your campus and move-in date. If you’re visiting, tell us where you need to be and how long you’ll stay.</p>
  <details class="reader-work" open><summary>What to send us</summary><p>Share your destination city, arrival and departure dates, how many people need accommodation and your budget. Tell us if you need a private room, a short commute or any accessibility features.</p></details>
  <details class="reader-work"><summary>What to compare before booking</summary><p>Check the total cost, including deposits, utilities or local charges where applicable. Compare the journey to your campus or destination and confirm payment, cancellation and check-in terms before you pay.</p></details>
  <details class="reader-work"><summary>What happens after you enquire?</summary><p>Once we have your dates and budget, we can help you compare available places. When you choose one, we’ll help you check the payment terms and booking confirmation.</p></details>
  <p>${whatsappLink('Ask about accommodation on WhatsApp', accommodationWhatsApp, 'accommodation', 'button whatsapp')}</p>
  ${link('Send an accommodation enquiry','/contact/')}
</section>`
const visitVisaService = `<section id="visit-visa" class="service-entry">
  <h2>Visit visa support</h2>
  <p>Tell us where you plan to travel, when you expect to go and why you’re visiting. We’ll help you work out what you need to check for that trip.</p>
  ${whatsappLink('Ask about a visit visa on WhatsApp', visaWhatsApp, 'visit_visa', 'button whatsapp')}
</section>`
const services = [
  ['course-selection','Course selection','Which course fits the work you want to do?','Bring two subjects you enjoy and an example of work you would like to do after graduation. Compare the modules, assessments and practical work in each degree.','A shortlist with the modules and entry requirements for each course.'],
  ['study-budget','Study budgets','What will your family need to pay, and when?','Work through an academic year together. Separate tuition from rent and travel, deposits from later payments, and confirmed funding from scholarships you still need to apply for.','A cost comparison and a list of figures to confirm.'],
  ['application-preparation','Application preparation','What needs to be ready for your intake?','Match the course requirements to the documents you already hold. Identify results still to come, references to request and questions only the admissions office can answer.','A document checklist with deadlines beside each item.'],
  ['offer-comparison','Offer comparisons','What changes if you accept one offer over another?','Bring the offer letters. Read the conditions, deposit terms and reply dates together, then check how the courses differ on the things you care about.','A side-by-side view of your options before you reply.'],
  ['agency-referrals','Agency referrals','Who is handling the next step for your student?','Introduce the student’s intended course, academic background and intake. Agree with a representative on what information to share, who contacts the student and when to follow up.','A clear handover and an agreed point of contact.']
]
const serviceSymbols = [
  '<path d="m3 7 9-4 9 4-9 4zM6 9v6c3 3 9 3 12 0V9m3-2v9"/>',
  '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8m-8 4h2m3 0h3m-8 4h2m3 0h3"/>',
  '<path d="M6 3h9l4 4v14H6zM14 3v5h5m-10 6 2 2 4-5"/>',
  '<path d="M4 5h6v14H4zm10 0h6v14h-6zM6 9h2m8 0h2M6 12h2m8 0h2"/>',
  '<circle cx="7" cy="8" r="3"/><path d="M2 20v-2a5 5 0 0 1 10 0v2m1-12h8m-3-3 3 3-3 3"/>'
]
const serviceNotes = ['Compare modules, assessment and placements.','Budget for tuition, housing and travel.','Check which results and references you’ll need.','Check deposits, deadlines and offer conditions.','Agree who contacts the student and when.']
const serviceIcon = i => `<svg class="service-symbol" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${serviceSymbols[i]}</svg>`
const servicePreview = `<section class="wrap section service-shelf" id="services"><header>${kicker('Our services')}<div><h2>How we help you apply</h2>${link('View all services','/services/')}</div></header><div class="service-tiles">
  ${services.map(([id,name],i)=>`<a class="service-tile" href="/services/#${id}">${i===0 ? photo('galway-engineering.jpg','University of Galway') : ''}
    <div class="tile-top">${serviceIcon(i)}<span aria-hidden="true">↗</span></div>
    <div class="tile-copy"><h3>${name}</h3><p>${serviceNotes[i]}</p></div></a>`).join('')}
  </div></section>`
page('/services/','Study Abroad Services in Westlands, Nairobi',`<header class="service-cover"><div class="wrap"><div>${kicker('Ropex International · Westlands, Nairobi')}<h1>Study abroad<br>guidance.</h1><p>Our team in Westlands helps students and families compare courses, plan study costs, prepare applications and review university offers. We also help book accommodation across Europe.</p>${link('Explore the free online consultation','/contact/#consultation','button citron')}</div>
  ${photo('lethbridge-campus.jpg','University of Lethbridge, Canada',true)}</div></header>
  <div class="wrap section service-manual"><nav aria-label="On this page">${kicker('On this page')}<a href="#accommodation-booking">Accommodation booking</a><a href="#visit-visa">Visit visa support</a>${services.map(([id,name],i)=>`<a href="#${id}">${serviceIcon(i)}${name}</a>`).join('')}</nav>
  <div>${accommodationService}${visitVisaService}${services.map(([id,name,question,copy,outcome],i)=>`<section id="${id}" class="service-entry">${kicker(serviceIcon(i)+name)}<h2>${question}</h2><p>${copy}</p>
  <aside><strong>What you’ll leave with</strong><p>${outcome}</p></aside>${link('Discuss '+name.toLowerCase(),id==='agency-referrals'?'/contact/?audience=agency':'/contact/')}${id==='course-selection' ? `<p>${whatsappLink('Ask about studying abroad on WhatsApp', whatsappUrl, 'study_abroad')}</p>` : ''}</section>`).join('')}</div></div>`)
const steps = `<section id="application-route" class="section wrap route" aria-labelledby="route-title">
  <header><h2 id="route-title">From first call<br>to application.</h2>${link('Book a free online consultation',bookingHref,'button navy')}</header>
  <ol role="list">
    <li><details name="application-step"><summary><span>01</span><strong>Tell us what you want to study</strong></summary><p>Bring your grades, your budget and a subject you’d like to study.</p></details></li>
    <li><details name="application-step"><summary><span>02</span><strong>Compare your options</strong></summary><p>Put courses side by side. Compare the modules, tuition and cost of living near each campus.</p></details></li>
    <li><details name="application-step"><summary><span>03</span><strong>Prepare to apply</strong></summary><p>Check entry requirements, list the documents you need and mark each course deadline.</p></details></li>
  </ol></section>`
page('/','Study abroad from Nairobi',`${cover()}${accommodationPreview}${carousel}<section class="section paper"><div class="wrap"><div class="section-top"><div>${kicker('Destination guides')}<h2>Featured study <em>destinations.</em></h2></div>${link('All destinations','/destinations/')}</div>${destinationCards()}</div></section>${metricsSection}${servicePreview}${storiesSection}${testimonialSection()}${fieldnotesPreview}${steps}${band('Referring a student?','Discuss your student’s shortlist and how you’d like to handle referrals and application updates.','/contact/?audience=agency')}`)
const filters = [...directoryDestinations].sort((a,b)=>country(a).localeCompare(country(b)))
page('/destinations/','Destinations',`${intro('Study abroad','Where to <em>study.</em>','Start with a campus guide, or choose a country to see its universities.')}<section class="wrap destination-feature"><h2>Featured destinations</h2>${destinationCards()}</section><section class="wrap section country-index"><div>${kicker('University directory')}<h2>Browse by <em>country.</em></h2></div><ul>${filters.map(code=>{
  const count=universities.filter(u=>u.country===code).length
  return `<li><a href="/universities/?country=${encodeURIComponent(code)}">${country(code)}<span>${count} ${count===1?'university':'universities'}</span></a></li>`
}).join('')}</ul></section>${band('Comparing two countries?','Send us the courses you’re considering and we’ll help you compare entry routes and first-year costs.')}`)

function institutionLinks(items) {
  return `<ul class="related-list">${items.map(u=>`<li><a href="/universities/${slug(u.name)}/"><img src="${media[u.mark].file}" alt="" loading="lazy"><span>${escape(u.name)}</span></a></li>`).join('')}</ul>`
}
for (const c of countries) {
  const institutions = universities.filter(u => u.country === (c.short || c.name))
  page(`/destinations/${c.slug}/`,c.name,`<section class="destination-cover">${photo(c.image,c.campus,true)}<div class="wrap">${kicker(link('Destinations','/destinations/'))}<h1>Study in <em>${c.name}.</em></h1><p>${c.intro}</p></div></section>
    <section class="wrap section journey"><div>${kicker('Before you apply')}<h2>What to <em>consider.</em></h2></div><ol>${c.questions.map(q=>`<li><h3>${q}</h3></li>`).join('')}</ol></section>
    <section class="paper section"><div class="wrap journey"><h2>Universities in <em>${c.name}.</em></h2>${institutionLinks(institutions)}</div></section>
    ${band(`Talk through studying in ${c.name}`,'Tell us what you want to compare.')}`)
}
page('/universities/','Universities',`${intro('University directory','Find your <em>university.</em>',`Explore ${universities.length} institutions across ${filters.length} countries. Search by name or narrow your shortlist by destination.`)}<section class="wrap directory"><div class="filters"><label>Search universities<input id="university-search" type="search" placeholder="Enter a university name"></label><label>Destination<select id="country-filter"><option value="">All destinations</option>${filters.map(c=>`<option value="${c}">${country(c)}</option>`).join('')}</select></label><button type="button" id="clear-filters">Clear filters</button></div><p id="results" role="status"></p><div class="university-grid">${universities.map(u=>`<a data-university data-country="${u.country}" href="/universities/${slug(u.name)}/"><img src="${media[u.mark].file}" alt="" loading="lazy"><h2>${escape(u.name)}</h2><p>${country(u.country)} <span aria-hidden="true">↗</span></p></a>`).join('')}</div><p id="no-results" hidden>Try another name or clear the destination filter.</p></section>`)
function readerNav(entries) {
  return `<nav class="reader-nav" aria-label="On this page">${kicker('On this page')}<ol>${entries.map(([id,label])=>`<li><a href="#${id}">${escape(label)}</a></li>`).join('')}</ol></nav>`
}
function comparisonTable(table) {
  const rows = table.rows.map(([label,...values])=>`<tr><th scope="row">${escape(label)}</th>${values.map(v=>`<td>${escape(v)}</td>`).join('')}</tr>`).join('')
  return `<div class="reader-comparison"><table><caption>${escape(table.caption)}</caption><thead><tr>${table.columns.map(v=>`<th scope="col">${escape(v)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table><p>${escape(table.takeaway)}</p></div>`
}
function applicationNotes(name) {
  return `<section class="reader-chapter" id="application-notes"><h2>Prepare your application notes</h2><p>Keep the course link, the intake and the date you checked them at the top of one page. Use the notes below when you contact ${escape(name)}.</p>
    <details class="reader-work"><summary>What to send with an entry question</summary><p>Give the full qualification name, your results or expected result date, and the exact programme title. If you took KCSE, include the subjects relevant to that course. For a postgraduate application, give your degree classification and the modules that fulfil any prerequisites. Ask which route the department would assess and where to submit formal evidence.</p></details>
    <details class="reader-work"><summary>Work out your first payment in shillings</summary><p>Copy the first tuition instalment, housing deposit and housing payment into separate rows. Add a due date and currency to each. Check whether the tuition deposit counts towards the instalment. Convert each amount to KSh with a dated exchange rate, add any quoted transfer charge, then compare the total with what your family can release by that date.</p></details>
    <details class="reader-work"><summary>Turn an unanswered question into a useful reply</summary><p>“I’m considering [programme] for [intake] at ${escape(name)}. I have [qualification] and I’m comparing [two options]. Could you confirm [one detail] and point me to the written terms for my intake?” Keep the response with your shortlist and note when any answer needs checking again.</p></details></section>`
}
function referenceList(sources) {
  return `<section id="sources" class="reader-sources"><h2>Sources and further reading</h2><ul>${sources.map(([title,url])=>`<li>${link(escape(title),escape(url))}</li>`).join('')}</ul></section>`
}
function askRopex(title, detail, prompt) {
  const chat = 'https://wa.me/254784115454?text='+encodeURIComponent('Hello Ropex International, '+prompt)
  return `<section class="reader-help"><div class="wrap"><div><h2>${escape(title)}</h2><p>${escape(detail)}</p></div><div class="actions"><a class="button whatsapp" href="${escape(chat)}" data-whatsapp-service="study_abroad"><img src="/whatsapp.svg" width="18" height="18" alt="">Ask on WhatsApp</a>${link('Book a free online consultation',bookingHref,'button navy reader-book')}</div></div></section>`
}
const campusImages = {'University of Galway':'galway-hardiman.jpg','University of British Columbia':'ubc-vancouver.jpg','University of Manitoba':'manitoba-fort-garry.jpg','Rowan University':'rowan-autumn.jpg','University of Lethbridge':'lethbridge-campus.jpg','Abu Dhabi University':'abu-dhabi-campus.jpg'}
for (const u of universities) {
  const { sections, sources } = institutionGuides[u.name]
  const image = campusImages[u.name]
  const guide = countries.find(c => (c.short || c.name) === u.country)
  const student = studentStories.find(story => story.university===u.name)
  const chapters = sections.map(([title,body])=>({title,body,id:slug(title)}))
  const nav = [...chapters.map(ch => [ch.id,ch.title]),['application-notes','Application worksheet'],['sources','Official resources']]
  const related = universities.filter(other=>other.country===u.country && other!==u).slice(0,3)
  const resources = [...sources]
  if (!resources.some(([,href])=>href===profiles[u.name].source)) resources.push(['University reference for this campus profile',profiles[u.name].source])
  page(`/universities/${slug(u.name)}/`,u.name,`<header class="profile-cover"><div class="wrap"><div>${link('← University directory','/universities/')}${kicker(country(u.country)+' / University guide')}<h1>${escape(u.name)}</h1><p>${escape(profiles[u.name].overview)}</p></div><div class="profile-art${image?' has-photo':''}">${image?photo(image,u.name,true):''}<div class="profile-logo"><img src="${media[u.mark].file}" alt="${escape(u.name)} logo"></div></div></div></header>
    <div class="wrap reader-grid">${readerNav(nav)}<article class="reader-prose">${chapters.map((ch,i)=>`<section class="reader-chapter" id="${ch.id}"><div class="chapter-heading"><span aria-hidden="true">${pad(i+1)}</span><h2>${escape(ch.title)}</h2></div>${ch.body.split(/\n\s*\n/).map(p=>`<p>${escape(p)}</p>`).join('')}</section>`).join('')}${applicationNotes(u.name)}${referenceList(resources)}</article></div>
    ${askRopex('Considering '+u.name+'?', 'Send us the course link and intake you’re considering. We can help you check entry requirements and what you’ll need to budget for.', 'I’m considering '+u.name+'. Could we discuss my course choice, entry requirements and first-term costs?')}
    <section class="wrap reader-related"><h2>Related university and application guides</h2><div>${guide?link('Study in '+guide.name,'/destinations/'+guide.slug+'/'):''}${student?link('Read '+escape(student.name)+'’s student story',escape(student.source)):''}${related.map(o=>link(escape(o.name),'/universities/'+slug(o.name)+'/')).join('')}${link('Compare two university offers','/fieldnotes/comparing-offers/')}</div></section>`)
}
function minutes(guide) {
  const text = [guide.lead,...guide.chapters.flatMap(ch=>[ch.title,...ch.paragraphs,ch.exercise.title,...ch.exercise.items])].join(' ')
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200))
}
const guideCards = articles.map((a,i)=>`<article class="library-entry"><a href="/fieldnotes/${a.slug}/">${photo(a.image,a.campus,i===0)}<div><p class="read-meta">${escape(topics[i])} <span>${minutes(readingGuides[a.slug])} min read</span></p><h2>${escape(a.title)}</h2><p>${escape(a.summary)}</p><span class="guide-open">Read guide <span aria-hidden="true">↗</span></span></div></a></article>`).join('')
page('/fieldnotes/','Fieldnotes',`<header class="library-head"><div class="wrap">${kicker('The Ropex reading room')}<h1>Fieldnotes<span>.</span></h1><p>Use these guides to prepare for your first consultation, compare university offers or plan a campus visit.</p></div></header><section class="wrap library-shelf" aria-label="Study abroad guides">${guideCards}</section>${askRopex('Have a question about applying?','Send us a course link or offer letter and tell us what you’d like to check.', 'I’ve been reading Fieldnotes and would like to ask about my study plans.')}`)
for (const [i,a] of articles.entries()) {
  const g = readingGuides[a.slug]
  const nav = [...g.chapters.map(ch=>[slug(ch.title),ch.title]),['sources','Further reading']]
  page(`/fieldnotes/${a.slug}/`,a.title,`<header class="feature-head"><div class="wrap"><div>${link('← Fieldnotes','/fieldnotes/')}<p class="read-meta">${escape(topics[i])} <span>${minutes(g)} min read</span></p><h1>${escape(a.title)}</h1><p>${escape(g.lead)}</p></div>${photo(a.image,a.campus,true)}</div></header><div class="wrap reader-grid">${readerNav(nav)}<article class="reader-prose">${g.chapters.map((ch,n)=>`<section class="reader-chapter" id="${slug(ch.title)}"><div class="chapter-heading"><span aria-hidden="true">${pad(n+1)}</span><h2>${escape(ch.title)}</h2></div>${ch.paragraphs.map(p=>`<p>${escape(p)}</p>`).join('')}${ch.comparison ? comparisonTable(ch.comparison) : ''}<details class="reader-work"><summary>${escape(ch.exercise.title)}</summary><ul>${ch.exercise.items.map(item=>`<li>${escape(item)}</li>`).join('')}</ul></details></section>`).join('')}${referenceList(g.sources)}</article></div>${askRopex('Want help with your application?','Tell us which course you’re considering and what you’d like to check before you apply.','I’ve read “'+a.title+'” and would like to work through a question about my own plans.')}<section class="wrap reader-related"><h2>More Fieldnotes</h2><div>${articles.filter(other=>other!==a).map(o=>link(escape(o.title),'/fieldnotes/'+o.slug+'/')).join('')}</div></section>`)
}
page('/about/','About',`<section class="about-cover"><div class="about-copy">${kicker(globe+' About Ropex International')}<h1>Study abroad advice<br><em>from Westlands.</em></h1><p>We work with students, parents and education agencies on university applications. We also help students and visitors book accommodation across Europe.</p>${link('Book a free online consultation',bookingHref,'button navy')}</div>${photo('galway-hardiman.jpg','Hardiman Research Building · University of Galway, Ireland',true)}</section>
  <section class="wrap section journey about-audiences"><div>${kicker('Our work')}<h2>Who we <em>work with.</em></h2></div><ol><li><h3>Students</h3><p>Bring a subject you enjoy or a course you’re considering. We’ll help you compare what you’d study and where it could take you.</p></li><li><h3>Parents and guardians</h3><p>Work through the costs beyond tuition, from a housing deposit to the journey between home and campus.</p></li><li><h3>Education agencies</h3><p>Discuss a student referral, the information needed and who will keep your team updated.</p></li></ol></section>${band('Talk to our Nairobi team','Tell us what you want to study, when you want to start and what your family can budget for.')}`)

const destinationOptions = [...new Set(universities.map(u => country(u.country)))].sort()
const selectOptions = values => '<option value="">Select an answer</option>' + values.map(value => `<option>${escape(value)}</option>`).join('')
const enquiryForm = `<p id="form-note">${formspreeUrl ? 'Send your enquiry to Ropex. We’ll reply to the email address you provide.' : 'Your answers open in an email draft for you to review and send.'}</p>
  <form id="inquiry" aria-describedby="form-note" action="${escape(formspreeUrl || 'mailto:' + email)}" method="post"${formspreeUrl ? ' data-direct-submit' : ' enctype="text/plain"'}>
    ${formspreeUrl ? '<input type="hidden" name="subject" value="Ropex website enquiry - Study abroad">' : ''}
    <label data-answer="Enquiring as">I am a<select name="audience" id="audience"><option value="student">Student</option><option value="parent">Parent or guardian</option><option value="agency">Agency representative</option></select></label>
    <label data-answer="Full name">What’s your full name?<input name="name" autocomplete="name" maxlength="120" required></label>
    <label data-answer="Organisation" id="organisation" hidden>Which organisation do you represent?<input name="organisation" autocomplete="organization" maxlength="160" disabled></label>
    <label data-answer="Phone">Which number can we call?<input type="tel" name="phone" autocomplete="tel" maxlength="32" placeholder="e.g. +254 712 345 678" required></label>
    <label data-answer="Email">What’s your email address?<input type="email" name="email" autocomplete="email" required></label>
    <label data-answer="Preferred destination">Where would you like to study?<input name="destination" list="destinations" placeholder="Choose or type a destination" maxlength="160" required></label>
    <datalist id="destinations">${[...destinationOptions,'Still exploring'].map(value => `<option value="${escape(value)}"></option>`).join('')}</datalist>
    <label data-answer="Level of study">What level of study are you considering?<select name="level" required>${selectOptions(['Foundation or pathway','Diploma or certificate','Undergraduate degree','Postgraduate taught degree','Research degree or doctorate','Still exploring'])}</select></label>
    <label data-answer="Preferred intake">When would you like to start?<input name="intake" maxlength="80" placeholder="Month and year, or “Undecided”" required></label>
    <label data-answer="Scholarship interest">Are you looking for a scholarship?<select name="scholarship" required>${selectOptions(['Yes','No','I’d like to explore this'])}</select></label>
    <label data-answer="Latest grades">What are your latest grades? (optional)<input name="grades" maxlength="160" placeholder="e.g. KCSE B+, Second Class Upper or results pending"></label>
    <label data-answer="Question">What would you like to ask us? (optional)<textarea name="question" rows="4" maxlength="1200"></textarea></label>
    <button class="button navy" type="submit">${formspreeUrl ? 'Send enquiry' : 'Review email draft ↗'}</button>
  </form>${formspreeUrl ? `<p id="inquiry-status" role="status"></p>
  <div class="enquiry-receipt" id="enquiry-receipt" hidden>
    <span class="enquiry-receipt-mark" aria-hidden="true">✓</span>
    <h2 tabindex="-1">We’ve received your enquiry.</h2>
    <p>A Ropex adviser will reply to the email address you provided.</p>
    <div class="enquiry-receipt-next">
      <h3>University directory</h3>
      <p>Compare universities by destination while you wait for a reply.</p>
      ${link('Explore universities','/universities/','button citron')}
    </div>
  </div>` : ''}`
const consultationCard = `<section id="consultation" class="consultation-card" aria-labelledby="consultation-title">
  <h2 id="consultation-title">Book a free online consultation</h2>
  <p>Bring a course link, your latest grades or a rough budget. In the 15-minute call we can help you check an entry requirement, compare courses or work out when you need to apply.</p>
  ${link(consultationUrl ? 'Choose a time <span aria-hidden="true">↗</span>' : 'Request a time by email',consultationUrl ? bookingHref : `mailto:${email}?subject=Free%20consultation`,'button navy')}
</section>`
page('/contact/','Free Study Abroad Consultation in Nairobi',`${intro('Ropex International · Westlands, Nairobi','Free online study abroad consultation.','Speak with a Ropex adviser about studying abroad. Choose a time for a 15-minute video call below or send an enquiry if you’d prefer a reply by email.')}<div class="wrap contact-grid section">${consultationCard}<section class="contact-form"><h2>Your enquiry</h2>${inquiryUrl && !formspreeUrl ? `<p>Tell us what you’d like to discuss.</p>${link('Open inquiry form',escape(inquiryUrl),'button navy')}` : enquiryForm}</section><aside class="contact-details"><section><h2>Call Westlands</h2><a href="tel:+254792131719">+254 792 131 719</a></section><section id="whatsapp"><h2>Message on WhatsApp</h2><ul role="list" style="list-style:none;padding:0;margin:.4rem 0 0;display:grid;gap:.4rem">
    <li>${whatsappLink('Study abroad', whatsappUrl, 'study_abroad')}</li>
    <li>${whatsappLink('Accommodation in Europe', accommodationWhatsApp, 'accommodation')}</li>
    <li>${whatsappLink('Visit visa support', visaWhatsApp, 'visit_visa')}</li>
  </ul></section>${agencyUrl ? `<section><h2>Agency call</h2>${link('Book a call',escape(agencyUrl))}</section>` : ''}<section><h2>Email</h2><a href="mailto:${email}">${email}</a></section></aside></div>`)
page('/image-credits/','Image credits',`${intro('Sources','Image credits','Campus photographs and university marks identify the institutions shown.') }
  <section class="wrap reading section">
    <h2>Campus photography</h2>
    <ul>${Object.entries(media).filter(([path])=>path.startsWith('photos/')).map(([path,{source}])=>`<li><a href="${escape(source)}">${escape(path.split('/')[1].replace('.jpg','').replaceAll('-',' '))}</a></li>`).join('')}</ul>
    <h2>University marks</h2>
    <p>Marks identify institutions in the directory. Their inclusion does not indicate a partnership with, or endorsement of, Ropex.</p>
  </section>`)
page('/privacy/','Privacy and cookies',`${intro('Ropex International','Privacy and cookies','How this website handles enquiries, bookings and optional analytics.')}
  <section class="wrap reading section">
    <h2>Enquiries and bookings</h2>
    <p>When you send an enquiry, Ropex uses your contact details and answers to respond. The website form uses Formspree to deliver your enquiry to Ropex. Consultation bookings open Cal.com. WhatsApp and email links open the relevant service so you can choose what to send.</p>
    <h2>Optional cookies and session recordings</h2>
    <p>If you accept optional cookies, PostHog records page views, page exits, section views and enquiry progress. It can replay activity such as clicks and scrolling. Recordings exclude the enquiry form and its answers. You can accept or reject optional cookies, or change your choice later using Cookie settings in the footer. Your browser remembers your preference.</p>
    <h2>Contact Ropex</h2>
    <p>For questions about information you have shared with Ropex, email <a href="mailto:${email}">${email}</a>.</p>
  </section>`)
writeFileSync(join(output,'404.html'),layout('Page not found',`${intro('Ropex International','Page not found','The address may have changed. Use the links below to find your way back.') }<section class="wrap section"><div class="actions">${link('Go to homepage','/','button navy')}${link('Browse universities','/universities/')}</div></section>`,'/404/'))
cpSync('public',output,{recursive:true,filter: source=>!source.split('/').includes('reference')})
writeFileSync(join(output, siteScriptName), siteScript)
writeFileSync(join(output, siteStylesName), siteStyles)

if (!preview) {
  const urls = indexablePaths.map(path => `  <url><loc>${escape(siteOrigin + path)}</loc></url>`).join('\n')
  writeFileSync(join(output,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  writeFileSync(join(output,'robots.txt'),`User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`)
}

import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { countries, articles, testimonials, studentStories } from './content.mjs'

const profiles = JSON.parse(readFileSync("profile-notes.json","utf8"))
const universities = JSON.parse(readFileSync('universities.json', 'utf8'))
const preview = process.argv.includes('--reference')
const media = JSON.parse(readFileSync('media.json', 'utf8'))
const email = 'ropexcolimited@outlook.com'
function httpsSetting(name) {
  const value = process.env[name]?.trim()
  if (!value) return ''
  const url = new URL(value)
  if (url.protocol !== 'https:' || url.username || url.password) {
    throw new Error(`${name} must be a public HTTPS URL.`)
  }
  return url.href
}
const inquiryUrl = httpsSetting('ROMPEX_TYPEFORM_URL')
const consultationUrl = httpsSetting('ROMPEX_CAL_STUDENT_URL')
const agencyUrl = httpsSetting('ROMPEX_CAL_AGENCY_URL')
const nav = [['Destinations','/destinations/'],['Universities','/universities/'],['Services','/services/'],['Fieldnotes','/fieldnotes/'],['About','/about/'],['Contact','/contact/']]
const output = preview ? 'dist-reference' : 'dist'
const escape = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]))
const slug = value => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
const country = name => ({UK:'United Kingdom',US:'United States',UAE:'United Arab Emirates'}[name] || name)
const photo = (file, caption, eager = false) => `<figure><img src="${media[`photos/${file}`].file}" alt="${escape(caption)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}><figcaption>${escape(caption)}</figcaption></figure>`
const wordmark = '<a class="wordmark" href="/" aria-label="Ropex International home"><b>Ropex<span>.</span></b><small>International</small></a>'
const link = (text, href, style = 'text-link') => `<a class="${style}" href="${href}">${text}</a>`
const pad = value => String(value).padStart(2, '0')
const globe = '<svg class="globe" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><circle cx="12" cy="12" r="9.4"/><ellipse cx="12" cy="12" rx="4.3" ry="9.4"/><path d="M3 9h18M3 15h18"/></svg>'
const kicker = label => `<p class="kicker">${label}</p>`

const whatsappUrl = 'https://wa.me/254784115454?text='+encodeURIComponent('Hello Ropex International, I’m putting together my university shortlist. Could I speak with a representative about courses, costs and the next intake?')
const socialGlyphs = {
  Instagram:'<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.7" r="1.2"/>',
  LinkedIn:'<circle cx="4.5" cy="5" r="2"/><path d="M3 9h3v12H3zm6 0h3v1.6c1-1.5 2.4-2 4-2 3.5 0 5 2.1 5 5.6V21h-3.5v-6.4c0-2-.6-3-2.1-3-1.7 0-2.9 1.1-2.9 3.4v6H9z"/>',
  Facebook:'<path d="M14.5 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.8 1.8-1.8H18V2.3a23 23 0 0 0-2.7-.2c-2.8 0-4.6 1.7-4.6 4.8v2.6H8v3.5h2.7v9z"/>'
}
const socials = ['Instagram','LinkedIn','Facebook'].map(name=>{
  const url = httpsSetting('ROMPEX_'+name.toUpperCase()+'_URL')
  const icon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${socialGlyphs[name]}</svg>`
  return url ? `<a href="${escape(url)}" aria-label="${name}">${icon}</a>` : `<span role="img" aria-label="${name}" title="${name}">${icon}</span>`
}).join('')
function layout(title, content, path) {
  const links = nav.map(([label,href]) => `<a href="${href}" ${path.startsWith(href) ? 'aria-current="true"' : ''}>${label}</a>`).join('')
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Study-abroad guidance for students, families and agencies from Ropex in Westlands, Nairobi."><title>${escape(title)} - Ropex International</title><link rel="icon" sizes="96x96" type="image/png" href="/favicon-96.png"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"><link rel="icon" sizes="any" type="image/svg+xml" href="/favicon.svg"><link rel="stylesheet" href="/style.css"><script defer src="/site.js"></script></head><body><a class="skip" href="#main">Skip to content</a><header class="top"><div class="wrap header">${wordmark}<button class="menu" aria-expanded="false" aria-controls="navigation">Menu <span aria-hidden="true">☰</span></button><nav id="navigation" aria-label="Main navigation">${links}</nav><div class="header-actions"><a class="button navy" href="/contact/#consultation">Free consultation</a><a class="button whatsapp" href="${whatsappUrl}"><img src="/whatsapp.svg" width="18" height="18" alt="">WhatsApp</a></div></div></header><main id="main" data-area="${path.split('/')[1] || 'home'}">${content}</main><footer><div class="wrap footer-grid"><div>${wordmark}<p>Study-abroad guidance<br>Westlands, Nairobi, Kenya</p></div><nav aria-label="Footer navigation"><h2>Explore</h2>${links}</nav><div class="footer-contact"><h2>Contact</h2><a href="tel:+254792131719">Call +254 792 131 719</a><a href="${whatsappUrl}">WhatsApp +254 784 115 454</a><a href="mailto:${email}">${email}</a><a href="/contact/?audience=agency">Agency enquiries</a></div><div><h2>Social</h2><div class="social-row" aria-label="Social channels">${socials}</div></div></div><div class="wrap footer-base"><small>© 2026 Ropex International Ltd. All Rights Reserved.</small><a href="#main">Back to top ↑</a></div></footer></body></html>`
}
function page(path,title,body) {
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
    <h1>Where will<br><em>you study?</em></h1>
    <p>Find a course, a campus and a city that fit. Start your shortlist with Ropex in Westlands.</p>
    <div class="actions">${link('Explore universities','/universities/','button citron')}${link('Let’s talk','/contact/')}</div>
  </div><div class="campus-view" aria-label="Featured campuses">${slides}
    <div class="slide-controls" hidden><button type="button" data-cover-step="-1" aria-label="Previous campus">←</button><output aria-live="polite" aria-atomic="true">01 / ${pad(campusCover.length)}</output><button type="button" data-cover-step="1" aria-label="Next campus">→</button></div>
  </div></section>`
}

const markItems = universities.map(u => `<a href="/universities/${slug(u.name)}/"><img src="${media[u.mark].file}" alt="${escape(u.name)}" width="220" height="56" loading="lazy"></a>`).join('')
const carousel = `<section class="wrap logo-section" aria-label="University logos">
  <div class="section-top"><div><h2>In the university directory</h2></div><button id="motion" hidden aria-label="Pause university logos" aria-pressed="false">Ⅱ</button></div>
  <div class="marquee"><div class="track"><div class="marks">${markItems}</div><div class="marks duplicate" aria-hidden="true" inert>${markItems}</div></div></div>
</section>`
const topics = ['Application prep','Offer decisions','Campus life']
function articleCards() {
  return `<div class="journal-grid">${articles.map((a,i)=>`<article class="journal-card"><a href="/fieldnotes/${a.slug}/">${photo(a.image,a.campus)}<div>${kicker(topics[i])}<h3>${a.title}</h3><p>${a.summary}</p></div></a></article>`).join('')}</div>`
}
const fieldnotesPreview = `<section class="journal section"><div class="wrap"><div class="section-top"><div>${kicker('The reading room')}<h2>Fieldnotes<span class="blue-dot">.</span></h2></div>${link('All guides','/fieldnotes/')}</div>${articleCards()}</div></section>`

const directoryDestinations = new Set(universities.map(u=>u.country))
const metrics = [
  [universities.length, 'Universities to explore', '/universities/'],
  [directoryDestinations.size, 'Countries in the directory', '/universities/#country-filter'],
  [articles.length, 'Fieldnotes guides', '/fieldnotes/'],
]
const metricsSection = `<section class="numbers" aria-label="Ropex website at a glance">
  <div class="wrap numbers-grid">${metrics.map(([count,label,href])=>`
    <a href="${href}"><strong>${pad(count)}</strong><span>${label}</span></a>`).join('')}</div>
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
const sampleRatings = [5,4,5,5,4]
function sampleStars(score) {
  const icons = Array.from({length:5},(_,i)=>`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="${i<score?'#f5bc23':'none'}" stroke="#a67508" stroke-width="1.4"><path d="m12 2 3 6.3 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1z"/></svg>`).join('')
  return `<span class="rating-status" role="img" aria-label="Illustrative rating: ${score} out of 5" style="gap:2px">${icons}</span>`
}
const storiesSection = `<section class="section wrap student-stories" aria-labelledby="student-stories-heading" data-card-carousel>
  <div class="section-top"><div>${kicker('Student perspectives')}<h2 id="student-stories-heading">African students <em>abroad.</em></h2>
  <p class="story-intro">University and Study Australia profiles. Stars are design samples, not ratings submitted by these graduates.</p></div>${carouselControls('student story')}</div>
  <div class="quotes" tabindex="0" aria-label="Student stories">
    ${homepageStories.map((story,i)=>`<article class="story">
      <img src="${portraits[story.image] || `/media/students/${story.photo}.webp`}" alt="" loading="lazy" width="560" height="340">
      <div class="story-body">
        <p class="eyebrow">${escape(story.origin)} · ${escape(story.university)}</p>
        <h3>${escape(story.name)}</h3>${sampleStars(sampleRatings[i])}<p class="story-topic">${escape(story.title)}</p>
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
const services = [
  ['course-selection','Course selection','Which course fits the work you want to do?','Bring two subjects you enjoy and an example of work you would like to do after graduation. Compare the modules, assessments and practical work in each degree.','A shortlist you can explain in your own words.'],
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
const serviceNotes = ['Compare degrees by what you’ll learn.','Plan for the costs beyond tuition.','Get your documents in order.','Read the fine print before you accept.','Coordinate a student handover.']
const serviceIcon = i => `<svg class="service-symbol" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${serviceSymbols[i]}</svg>`
const servicePreview = `<section class="wrap section service-shelf" id="services"><header>${kicker('Our services')}<div><h2>What would you like help with?</h2>${link('View all services','/services/')}</div></header><div class="service-tiles">
  ${services.map(([id,name],i)=>`<a class="service-tile" href="/services/#${id}">${i===0 ? photo('galway-engineering.jpg','University of Galway') : ''}
    <div class="tile-top">${serviceIcon(i)}<span aria-hidden="true">↗</span></div>
    <div class="tile-copy"><h3>${name}</h3><p>${serviceNotes[i]}</p></div></a>`).join('')}
  </div></section>`
page('/services/','Services',`<header class="service-cover"><div class="wrap"><div>${kicker('Ropex International')}<h1>Study abroad<br>services.</h1><p>Bring the decision you’re working on. We’ll help you compare the options and work out what comes next.</p>${link('Book a free consultation','/contact/#consultation','button citron')}</div>
  ${photo('lethbridge-campus.jpg','University of Lethbridge, Canada',true)}</div></header>
  <div class="wrap section service-manual"><nav aria-label="On this page">${kicker('On this page')}${services.map(([id,name],i)=>`<a href="#${id}">${serviceIcon(i)}${name}</a>`).join('')}</nav>
  <div>${services.map(([id,name,question,copy,outcome],i)=>`<section id="${id}" class="service-entry">${kicker(serviceIcon(i)+name)}<h2>${question}</h2><p>${copy}</p>
  <aside><strong>What you’ll leave with</strong><p>${outcome}</p></aside>${link('Discuss '+name.toLowerCase(),id==='agency-referrals'?'/contact/?audience=agency':'/contact/')}</section>`).join('')}</div></div>`)
const steps = `<section id="application-route" class="section wrap route" aria-labelledby="route-title">
  <header><h2 id="route-title">From first call<br>to application.</h2>${link('Book a free consultation','/contact/#consultation','button navy')}</header>
  <ol role="list">
    <li><details name="application-step"><summary><span>01</span><strong>Set your brief</strong></summary><p>Bring your grades, your budget and a subject you’d like to study.</p></details></li>
    <li><details name="application-step"><summary><span>02</span><strong>Compare your options</strong></summary><p>Put courses side by side. Compare the modules, tuition and cost of living near each campus.</p></details></li>
    <li><details name="application-step"><summary><span>03</span><strong>Prepare to apply</strong></summary><p>Check entry requirements, list the documents you need and mark each course deadline.</p></details></li>
  </ol></section>`
page('/','Study abroad from Nairobi',`${cover()}${carousel}<section class="section paper"><div class="wrap"><div class="section-top"><div>${kicker('Destination guides')}<h2>Around the <em>world.</em></h2></div>${link('All destinations','/destinations/')}</div>${destinationCards()}</div></section>${metricsSection}${servicePreview}${storiesSection}${testimonialSection()}${fieldnotesPreview}${steps}${band('Referring a student?','Discuss your student’s shortlist and how you’d like to handle referrals and application updates.','/contact/?audience=agency')}`)
const filters = [...directoryDestinations].sort((a,b)=>country(a).localeCompare(country(b)))
page('/destinations/','Destinations',`${intro('The destination atlas','Where to <em>study.</em>','Start with a campus guide, or choose a country to see its universities.')}<section class="wrap destination-feature"><h2>Featured destinations</h2>${destinationCards()}</section><section class="wrap section country-index"><div>${kicker('University directory')}<h2>Browse by <em>country.</em></h2></div><ul>${filters.map(code=>{
  const count=universities.filter(u=>u.country===code).length
  return `<li><a href="/universities/?country=${encodeURIComponent(code)}">${country(code)}<span>${count} ${count===1?'university':'universities'}</span></a></li>`
}).join('')}</ul></section>${band('Still weighing your options?','Bring your shortlist to a Ropex representative.')}`)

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
for (const u of universities) {
  const img = {'University of Galway':'galway-hardiman.jpg','University of British Columbia':'ubc-vancouver.jpg','University of Manitoba':'manitoba-fort-garry.jpg','Rowan University':'rowan-autumn.jpg','University of Lethbridge':'lethbridge-campus.jpg','Abu Dhabi University':'abu-dhabi-campus.jpg'}[u.name]
  const neighbours = universities.filter(other => other.country === u.country && other !== u)
  const guide = countries.find(c => (c.short || c.name) === u.country)
  const more = neighbours.length
    ? institutionLinks(neighbours.slice(0,3))
    : link('Explore all universities','/universities/')
  const student = studentStories.find(story=>story.university===u.name)
  page(`/universities/${slug(u.name)}/`,u.name,`<header class="institution"><div class="wrap institution-head"><div>${link('University directory','/universities/')}${kicker(country(u.country))}<h1>${escape(u.name)}</h1></div><div class="institution-mark"><img src="${media[u.mark].file}" alt="${escape(u.name)} logo"></div></div></header>${img ? `<div class="wrap wide-image">${photo(img,u.name,true)}</div>` : ''}<section class="section wrap journey"><div><h2>Planning your studies</h2><p class="profile-overview">${escape(profiles[u.name].overview)}</p>${link('University source',escape(profiles[u.name].source))}</div><div class="study-tools">
<details open><summary>Match the course to your plans</summary><p>Find the current course outline for your intake. Pick one required module and one elective you would want to take. Check their prerequisites, assessment methods and teaching locations. Save the course link alongside the date you checked it.</p></details>
<details><summary>Build a first-term budget</summary><p>Make two columns: amounts due before arrival and costs paid during term. Include the tuition deposit, housing deposit, equipment and local travel. Ask which deposits count toward the final bill so you avoid counting them twice.</p></details>
<details><summary>Prepare a question for admissions</summary><p>Include your qualification, intended course and start date. Ask which documents can be submitted now and which may follow final results. Keep the reply with your offer so you can return to the exact conditions.</p></details></div></section><section class="paper section"><div class="wrap journey"><div>${kicker('Continue your shortlist')}<h2>Explore <em>further.</em></h2></div><div class="related-content">
    ${student ? `<p>${link('Student perspective · '+escape(student.name),escape(student.source))}</p>` : ''}
    ${guide ? `<p>${link('Study in '+guide.name,'/destinations/'+guide.slug+'/')}</p>` : ''}
    ${neighbours.length ? `<h3>Also in ${country(u.country)}</h3>` : ''}${more}</div></div></section>${band('Want to discuss this university?','Bring the course you’re considering and what you want to know.','/contact/')}`)
}
page('/fieldnotes/','Fieldnotes',`${intro('The Ropex reading room','Fieldnotes<span class="blue-dot">.</span>','Practical reading for the decisions between choosing a course and arriving on campus.')}<section class="wrap journal-index" aria-label="All Fieldnotes guides">${articleCards()}</section>`)

const exercises = {
 'first-consultation': [
 ['Prepare a one-page academic summary','List your qualification, subjects and grades. Mark predicted results separately and note when final results are due. Pick a subject you enjoyed and one assignment that explains why. That gives the representative something concrete to use when comparing courses.'],
 ['Work backwards from your preferred intake','Put your last exam, results release and earliest travel date on a calendar. If the dates overlap an application deadline, ask which documents the university accepts provisionally. Leave the call with a named action and a date for following up.'],
 ['Agree on a spending limit','Write down what your family can pay before departure and what is available per term. Separate confirmed funds from a scholarship you intend to apply for. Ask for two courses that work within the confirmed amount.']],
 'comparing-offers': [
 ['Build an offer comparison sheet','Give each offer its own column. Copy the exact condition, evidence required, acceptance deadline and deposit terms from the letter. If a condition refers to a final grade, ask admissions what happens if results arrive after the reply deadline.'],
 ['Compare like with like','For example, an illustrative annual tuition of 18,000 plus housing of 700 for ten months totals 25,000 in the same currency before other costs. Repeat for the second offer using the same time period. Check whether any scholarship renews each year and whether the deposit is credited toward tuition.'],
 ['Test the difference between two similar degrees','Choose a skill you want to graduate with. Find the module that teaches it in each degree, its assessment and whether entry is guaranteed or competitive. If a placement is advertised, ask who arranges it and what happens if a place is unavailable.']],
 'campus-visit': [
 ['Rehearse a weekday','Start at a realistic housing option and trace the route to a morning class. Include the walk from the bus stop and the return trip after an evening lab. On a virtual visit, use the campus map and ask a student how the route feels after dark.'],
 ['Visit a room you would actually use','Choose a studio, lab or library connected to your subject. Ask about booking, induction, opening hours and equipment loans. Write down one example of what a first-year student can do independently in that space.'],
 ['Leave with two contacts','Find the academic support desk and the housing contact. Ask how a new student would arrange help in their first week. After the visit, list one thing you saw, one thing someone told you and one point you still need confirmed.']]
}
for (const a of articles) {
  page(`/fieldnotes/${a.slug}/`,a.title,`${intro(link('Fieldnotes','/fieldnotes/')+' / '+topics[articles.indexOf(a)],a.title,a.summary)}<div class="wrap wide-image">${photo(a.image,a.campus,true)}</div><div class="wrap article-layout section"><nav aria-label="In this guide">${kicker('In this guide')}<ol>${a.sections.map(([heading])=>`<li><a href="#${slug(heading)}">${heading}</a></li>`).join('')}</ol></nav><article class="reading">${a.sections.map(([heading,copy],i)=>`<section id="${slug(heading)}"><h2>${heading}</h2><p>${copy}</p><details class="guide-exercise"><summary>${exercises[a.slug][i][0]}</summary><p>${exercises[a.slug][i][1]}</p></details></section>`).join('')}<p>${link('Back to Fieldnotes','/fieldnotes/')}</p></article></div>`)
}
page('/about/','About',`<section class="about-cover"><div class="about-copy">${kicker(globe+' About Ropex International')}<h1>Based in Nairobi.<br><em>Looking abroad.</em></h1><p>We help students and families work out where to study, what it will cost and what they need to apply.</p>${link('Meet with a representative','/contact/#consultation','button navy')}</div>${photo('galway-hardiman.jpg','Hardiman Research Building · University of Galway, Ireland',true)}</section>
  <section class="wrap section journey about-audiences"><div>${kicker('Our work')}<h2>Who we <em>work with.</em></h2></div><ol><li><h3>Students</h3><p>Bring a subject you enjoy or a course you’re considering. We’ll help you compare what you’d study and where it could take you.</p></li><li><h3>Parents and guardians</h3><p>Work through the costs beyond tuition, from a housing deposit to the journey between home and campus.</p></li><li><h3>Education agencies</h3><p>Discuss a student referral, the information needed and who will keep your team updated.</p></li></ol></section>${band('Start in Westlands.','Speak to a Ropex representative about your next step.')}`)

page('/contact/','Contact',`${intro('Contact Ropex International','What’s on your shortlist?','Tell us where you are in the process. A representative in Westlands can help you work through the next decision.')}<div class="wrap contact-grid section"><section class="contact-form"><h2>Your enquiry</h2>${inquiryUrl ? `<p>Tell us what you’d like to discuss.</p>${link('Open inquiry form',escape(inquiryUrl),'button navy')}` : `<p id="form-note">Opens a draft in your email app.</p><form id="inquiry" aria-describedby="form-note"><label>I am a<select id="audience" name="audience"><option value="student">Student</option><option value="parent">Parent or guardian</option><option value="agency">Agency representative</option></select></label><label>Full name<input name="name" autocomplete="name" required></label><label id="organisation" hidden>Organisation<input name="organisation" autocomplete="organization"></label><label>Email address<input type="email" name="email" autocomplete="email" required></label><label>Your question<textarea name="question" rows="4" required></textarea></label><button class="button navy" type="submit">Continue to email ↗</button></form><noscript><p><a href="mailto:${email}">Email your inquiry</a></p></noscript>`}</section><aside><section id="consultation"><h2>Free consultation</h2><p>Request a time to speak to a Ropex representative.</p>${link(consultationUrl ? 'Book a time' : 'Request a time',consultationUrl ? escape(consultationUrl) : `mailto:${email}?subject=Free%20consultation`)}</section><section><h2>Call Westlands</h2><a href="tel:+254792131719">+254 792 131 719</a></section><section id="whatsapp"><h2>Message on WhatsApp</h2><a href="${whatsappUrl}">+254 784 115 454</a></section>${agencyUrl ? `<section><h2>Agency call</h2>${link('Book a call',escape(agencyUrl))}</section>` : ''}<section><h2>Email</h2><a href="mailto:${email}">${email}</a></section></aside></div>`)
page('/image-credits/','Image credits',`${intro('Sources','Image credits','Campus photographs and university marks identify the institutions shown.') }
  <section class="wrap reading section">
    <h2>Campus photography</h2>
    <ul>${Object.entries(media).filter(([path])=>path.startsWith('photos/')).map(([path,{source}])=>`<li><a href="${escape(source)}">${escape(path.split('/')[1].replace('.jpg','').replaceAll('-',' '))}</a></li>`).join('')}</ul>
    <h2>University marks</h2>
    <p>Marks identify institutions in the directory. Their inclusion does not indicate a partnership with, or endorsement of, Ropex.</p>
  </section>`)
cpSync('public',output,{recursive:true,filter: source=>!source.split('/').includes('reference')})

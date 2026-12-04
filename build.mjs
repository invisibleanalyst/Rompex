import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { countries, articles, testimonials, studentStories } from './content.mjs'

const universities = JSON.parse(readFileSync('universities.json', 'utf8'))
const preview = process.argv.includes('--reference')
const media = JSON.parse(readFileSync('media.json', 'utf8'))
const email = 'ropexcolimited@outlook.com'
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
const consultationUrl = httpsSetting('ROPEX_CAL_STUDENT_URL')
const agencyUrl = httpsSetting('ROPEX_CAL_AGENCY_URL')
const nav = [['Destinations','/destinations/'],['Universities','/universities/'],['Fieldnotes','/fieldnotes/'],['About','/about/'],['Contact','/contact/']]
const output = preview ? 'dist-reference' : 'dist'
const escape = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]))
const slug = value => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
const country = name => ({UK:'United Kingdom',US:'United States',UAE:'United Arab Emirates'}[name] || name)
const photo = (file, caption, eager = false) => `<figure><img src="${media[`photos/${file}`].file}" alt="${escape(caption)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}><figcaption>${escape(caption)}</figcaption></figure>`
const wordmark = '<a class="wordmark" href="/" aria-label="Ropex home">Ropex<span>.</span></a>'
const link = (text, href, style = 'text-link') => `<a class="${style}" href="${href}">${text} <span aria-hidden="true">↗</span></a>`
function whatsapp(audience = 'student') {
  const greeting = audience === 'agency' ? 'Hello Ropex, I represent an education agency and would like to discuss working together.' : 'Hello Ropex, I’d like to discuss my study-abroad options.'
  return ['254792131719','254784115454'].map((number,i) => link(['+254 792 131 719','+254 784 115 454'][i],`https://wa.me/${number}?text=${encodeURIComponent(greeting)}`)).join('')
}
function layout(title, content, path) {
  const links = nav.map(([label,href]) => `<a href="${href}" ${path.startsWith(href) ? 'aria-current="true"' : ''}>${label}</a>`).join('')
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Study-abroad guidance for students, families and agencies from Ropex in Westlands, Nairobi."><title>${escape(title)} · Ropex</title><link rel="stylesheet" href="/style.css"><script defer src="/site.js"></script></head><body><a class="skip" href="#main">Skip to content</a><header class="top"><div class="wrap header">${wordmark}<button class="menu" aria-expanded="false" aria-controls="navigation">Menu</button><nav id="navigation" aria-label="Main navigation">${links}</nav><div class="header-actions"><a class="button navy" href="/contact/#consultation">Free consultation</a><a class="button whatsapp" href="/contact/#whatsapp" data-chat><img src="/whatsapp.svg" width="18" height="18" alt="">WhatsApp</a></div></div></header><main id="main">${content}</main><footer><div class="wrap footer-grid"><div>${wordmark}<p>Study-abroad guidance<br>Westlands, Nairobi, Kenya</p></div><nav aria-label="Footer navigation">${links}</nav><div><a href="/contact/?audience=agency">For education agencies</a><p><a href="mailto:${email}">${email}</a></p><small>Ropex International Ltd</small><br><a class="media-credit" href="/image-credits/">Image credits</a></div></div></footer><dialog id="chat" aria-labelledby="chat-title"><form method="dialog"><button class="close" aria-label="Close">×</button></form><h2 id="chat-title">WhatsApp Ropex</h2><p>Choose a Ropex representative.</p><div class="dialog-links">${whatsapp(path.includes('audience=agency') ? 'agency':'student')}</div></dialog></body></html>`
}
function page(path,title,body) {
  const file = join(output,path,'index.html')
  mkdirSync(dirname(file),{recursive:true})
  writeFileSync(file,layout(title,body,path))
}
const intro = (section,title,summary) => `<div class="wrap page-intro"><p class="eyebrow">${section}</p><h1>${title}</h1><p class="lead">${summary}</p></div>`
const band = (title,copy,href='/contact/',label='Let’s talk') => `<section class="band"><div class="wrap band-inner"><h2>${title}</h2><div><p>${copy}</p>${link(label,href,'button citron')}</div></div></section>`
const markItems = universities.map(u => `<a href="/universities/${slug(u.name)}/"><img src="${media[u.mark].file}" alt="${escape(u.name)}" width="220" height="56" loading="lazy"></a>`).join('')
const carousel = `<section class="wrap logo-section" aria-label="University logos">
  <div class="section-top"><div><h2>Universities to explore</h2><p>Browse institutions by destination.</p></div><button id="motion" hidden aria-pressed="false">Pause motion</button></div>
  <div class="marquee"><div class="track"><div class="marks">${markItems}</div><div class="marks duplicate" aria-hidden="true" inert>${markItems}</div></div></div>
</section>`
const fieldnotesPreview = `<section class="section paper"><div class="wrap">
  <div class="section-top"><h2>Fieldnotes</h2>${link('All guides','/fieldnotes/')}</div>
  <div class="fieldnotes-preview">${articles.slice(0,3).map(article=>`<article>
    <a href="/fieldnotes/${article.slug}/">
      ${photo(article.image,article.campus)}
      <h3>${escape(article.title)}</h3>
      <p>${escape(article.summary)}</p>
      <span aria-hidden="true">↗</span>
    </a>
  </article>`).join('')}</div>
</div></section>`
const directoryDestinations = new Set(universities.map(u=>u.country))
const metrics = [
  [universities.length, 'Universities in the directory', '/universities/'],
  [directoryDestinations.size, 'Study destinations in the directory', '/universities/#country-filter'],
  [articles.length, 'Fieldnotes guides', '/fieldnotes/'],
]
const metricsSection = `<section class="numbers" aria-label="Ropex website at a glance">
  <div class="wrap numbers-grid">${metrics.map(([count,label,href])=>`
    <a href="${href}"><strong>${count}</strong><span>${label} <span aria-hidden="true">↗</span></span></a>`).join('')}</div>
</section>`
function carouselControls(label) {
  return `<div class="quote-controls" hidden>
    <button type="button" data-quote-step="-1" aria-label="Previous ${label}">←</button>
    <button type="button" data-quote-step="1" aria-label="Next ${label}">→</button>
  </div>`
}
const storiesSection = `<section class="section wrap student-stories" aria-labelledby="student-stories-heading" data-card-carousel>
  <div class="section-top"><div><h2 id="student-stories-heading">African students abroad</h2>
  <p class="story-intro">Five perspectives, drawn from university-published profiles.</p></div>${carouselControls('student story')}</div>
  <div class="quotes" tabindex="0" aria-label="Student stories">
    ${studentStories.map(story=>`<article class="story">
      <img src="/media/students/${story.photo}.webp" alt="" loading="lazy" width="560" height="340">
      <div class="story-body">
        <p class="eyebrow">${escape(story.origin)} · ${escape(story.university)}</p>
        <h3>${escape(story.title)}</h3>
        <p>${escape(story.summary)}</p>
        <strong>${escape(story.name)}</strong>
        ${link('Read university profile',escape(story.source))}
      </div>
    </article>`).join('')}
  </div>
</section>`
function testimonialSection() {
  const approved = testimonials.slice(0,5)
  if (!approved.length) return ''
  const cards = approved.map(({quote,name,context})=>`<figure>
    <blockquote><p>“${escape(quote)}”</p></blockquote>
    <figcaption><strong>${escape(name)}</strong>${context ? `<small>${escape(context)}</small>` : ''}</figcaption>
  </figure>`).join('')
  const controls = approved.length > 1 ? carouselControls('testimonial') : ''
  return `<section class="section wrap" aria-labelledby="testimonial-heading" data-card-carousel>
    <div class="section-top"><h2 id="testimonial-heading">In their words</h2>${controls}</div>
    <div class="quotes" tabindex="0" aria-label="Testimonials">${cards}</div>
  </section>`
}
page('/','Study abroad with Ropex',`<section class="hero hero-photo">${photo('manitoba-fort-garry.jpg','Fort Garry campus · University of Manitoba, Canada',true)}<div class="wrap hero-content"><h1>Where will<br>you study?</h1><p>Study-abroad guidance from Westlands, Nairobi.</p><div class="actions">${link('Explore universities','/universities/','button citron')}${link('Let’s talk','/contact/')}</div></div></section>${carousel}${metricsSection}
<section class="section paper"><div class="wrap"><div class="section-top"><h2>A look around campus</h2>${link('Explore destinations','/destinations/')}</div><div class="campus-spread">
${[['University of British Columbia','Vancouver, Canada','ubc-vancouver.jpg'],['University of Galway','Galway, Ireland','galway-quadrangle.jpg']].map(([name,place,img])=>`<article><a href="/universities/${slug(name)}/">${photo(img,name)}<h3>${name}</h3><p>${place} <span aria-hidden="true">↗</span></p></a></article>`).join('')}
</div></div></section><section class="wrap section journey steps"><div><h2>Your next steps</h2></div><ol role="list"><li><span class="step-index" aria-hidden="true">01</span><h3>Tell us your plans</h3><p>Share your interests, budget and preferred start date.</p></li><li><span class="step-index" aria-hidden="true">02</span><h3>Build a shortlist</h3><p>Compare courses, campuses and costs.</p></li><li><span class="step-index" aria-hidden="true">03</span><h3>Prepare to apply</h3><p>Review what each university asks for.</p></li></ol></section>${storiesSection}${testimonialSection()}${fieldnotesPreview}${band('Referring students?','Talk to us about referrals and application updates.','/contact/?audience=agency')}`)
page('/destinations/','Destinations',`${intro('Plan your studies','Destinations','Compare courses, campuses and living costs.')}<section class="wrap section index-list">${countries.map(c=>`<article><a href="/destinations/${c.slug}/">${photo(c.image,c.campus)}<div><h2>${c.name}</h2><p>${c.intro}</p><span class="text-link">Explore ${c.name} ↗</span></div></a></article>`).join('')}</section>${band('Still weighing your options?','Bring your shortlist to a Ropex representative.')}`)
for (const c of countries) {
  page(`/destinations/${c.slug}/`,c.name,`${intro('Destinations',`Study in ${c.name}`,c.intro)}<div class="wrap wide-image">${photo(c.image,c.campus,true)}</div><section class="wrap section journey"><h2>What to consider</h2><ol>${c.questions.map(q=>`<li><h3>${q}</h3></li>`).join('')}</ol></section><section class="paper section"><div class="wrap"><h2>Universities in ${c.name}</h2>${link('See the directory',`/universities/?country=${encodeURIComponent(c.short || c.name)}`)}</div></section>${band(`Talk through studying in ${c.name}`,'Tell us what you want to compare.')}`)
}
const filters = [...new Set(universities.map(u=>u.country))].sort((a,b)=>country(a).localeCompare(country(b)))
page('/universities/','Universities',`${intro('Build your shortlist','Explore universities','Search by university or destination.')}<section class="wrap directory"><div class="filters"><label>Search universities<input id="university-search" type="search" placeholder="Enter a university name"></label><label>Destination<select id="country-filter"><option value="">All destinations</option>${filters.map(c=>`<option value="${c}">${country(c)}</option>`).join('')}</select></label><button type="button" id="clear-filters">Clear filters</button></div><p id="results" role="status"></p><div class="university-grid">${universities.map(u=>`<a data-university data-country="${u.country}" href="/universities/${slug(u.name)}/"><img src="${media[u.mark].file}" alt="" loading="lazy"><h2>${escape(u.name)}</h2><p>${country(u.country)} <span aria-hidden="true">↗</span></p></a>`).join('')}</div><p id="no-results" hidden>Try another name or clear the destination filter.</p></section>`)
for (const u of universities) {
  const img = {'University of Galway':'galway-hardiman.jpg','University of British Columbia':'ubc-vancouver.jpg','University of Manitoba':'manitoba-fort-garry.jpg','Rowan University':'rowan-autumn.jpg','University of Lethbridge':'lethbridge-campus.jpg','Abu Dhabi University':'abu-dhabi-campus.jpg'}[u.name]
  page(`/universities/${slug(u.name)}/`,u.name,`${intro(country(u.country),escape(u.name),'What to check before applying.')}<div class="wrap wide-image">${img ? photo(img,u.name,true) : ''}</div><section class="section wrap journey"><h2>Questions worth asking</h2><ol><li><h3>Which campus delivers the course?</h3></li><li><h3>What are the fees and entry requirements?</h3></li><li><h3>What accommodation and student support are available?</h3></li></ol></section>${band('Want to discuss this university?','Bring the course you’re considering and what you want to know.','/contact/')}`)
}
page('/fieldnotes/','Fieldnotes',`${intro('Advice for students and families','Fieldnotes','Practical guides for studying abroad.')}<section class="wrap section editorial">${articles.map(a=>`<article><a href="/fieldnotes/${a.slug}/">${photo(a.image,a.campus)}<div><h2>${a.title}</h2><p>${a.summary}</p><span class="text-link">Read the guide ↗</span></div></a></article>`).join('')}</section>`)
for (const a of articles) {
  page(`/fieldnotes/${a.slug}/`,a.title,`${intro('Fieldnotes',a.title,a.summary)}<div class="wrap wide-image">${photo(a.image,a.campus,true)}</div><article class="reading section">${a.sections.map(([heading,copy])=>`<h2>${heading}</h2><p>${copy}</p>`).join('')}<p>${link('Back to Fieldnotes','/fieldnotes/')}</p></article>`)
}
page('/about/','About',`${intro('Westlands, Nairobi','Ropex International','We help students and families compare study options and prepare to apply.')}<div class="wrap wide-image">${photo('galway-hardiman.jpg','Hardiman Research Building · University of Galway, Ireland',true)}</div><section class="wrap section journey"><h2>Who we work with</h2><ol><li><h3>Students</h3><p>Compare courses and campuses and decide what to ask next.</p></li><li><h3>Parents and guardians</h3><p>Bring questions about costs, accommodation and the application process.</p></li><li><h3>Education agencies</h3><p>Speak with a representative about referrals and how we could work together.</p></li></ol></section>${band('Speak to a representative','Westlands, Nairobi, Kenya.')}`)
page('/contact/','Contact',`${intro('Westlands, Nairobi','Let’s talk','Ask about study options, applications or referrals.')}<div class="wrap contact-grid section"><section class="contact-form"><h2>Send an inquiry</h2>${inquiryUrl ? `<p>Tell us what you’d like to discuss.</p>${link('Open inquiry form',escape(inquiryUrl),'button navy')}` : `<p id="form-note">Opens a draft in your email app.</p><form id="inquiry" aria-describedby="form-note"><label>I am a<select id="audience" name="audience"><option value="student">Student</option><option value="parent">Parent or guardian</option><option value="agency">Agency representative</option></select></label><label>Full name<input name="name" autocomplete="name" required></label><label id="organisation" hidden>Organisation<input name="organisation" autocomplete="organization"></label><label>Email address<input type="email" name="email" autocomplete="email" required></label><label>Your question<textarea name="question" rows="4" required></textarea></label><button class="button navy" type="submit">Continue to email ↗</button></form><noscript><p><a href="mailto:${email}">Email your inquiry</a></p></noscript>`}</section><aside><section id="consultation"><h2>Free consultation</h2><p>Request a time to speak to a Ropex representative.</p>${link(consultationUrl ? 'Book a time' : 'Request a time',consultationUrl ? escape(consultationUrl) : `mailto:${email}?subject=Free%20consultation`)}</section><section id="whatsapp"><h2>WhatsApp</h2><div class="dialog-links">${whatsapp()}</div></section>${agencyUrl ? `<section><h2>Agency call</h2>${link('Book a call',escape(agencyUrl))}</section>` : ''}<section><h2>Email</h2><a href="mailto:${email}">${email}</a></section></aside></div>`)
page('/image-credits/','Image credits',`${intro('Sources','Image credits','Campus photographs and university marks identify the institutions shown.') }
  <section class="wrap reading section">
    <h2>Campus photography</h2>
    <ul>${Object.entries(media).filter(([path])=>path.startsWith('photos/')).map(([path,{source}])=>`<li><a href="${escape(source)}">${escape(path.split('/')[1].replace('.jpg','').replaceAll('-',' '))}</a></li>`).join('')}</ul>
    <h2>University marks</h2>
    <p>Marks identify institutions in the directory. Their inclusion does not indicate a partnership with, or endorsement of, Ropex.</p>
  </section>`)
cpSync('public',output,{recursive:true,filter: source=>!source.split('/').includes('reference')})

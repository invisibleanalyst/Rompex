export const countries = [
  { name:'Canada', slug:'canada', image:'lethbridge-campus.jpg', campus:'University of Lethbridge', intro:'Start with the course, then compare the cities and campuses where you could study.', questions:['Which campus offers your course?','What are the tuition and living costs together?','How will you get to campus from where you live?'] },
  { name:'Ireland', slug:'ireland', image:'galway-quadrangle.jpg', campus:'University of Galway', intro:'Look closely at course content, campus life and where you would live during term.', questions:['Which modules are required and which can you choose?','Is accommodation available near campus?','What should you have ready for the application?'] },
  { name:'United Arab Emirates', short:'UAE', slug:'united-arab-emirates', image:'abu-dhabi-campus.jpg', campus:'Abu Dhabi University', intro:'Compare the specific campus, programme and cost before narrowing your shortlist.', questions:['Where is the programme taught?','What is included in the tuition fee?','Where could you live and how would you commute?'] },
]
export const articles = [
  { slug:'first-consultation', title:'What to bring to your first study-abroad consultation', image:'rowan-autumn.jpg', campus:'Rowan University', summary:'A short list of things to prepare before you speak to a representative.', sections:[['Your academic background','Bring a summary of what you’ve studied, your most recent grades and any results you’re still waiting for. You can discuss the basics before sharing documents.'],['Your preferred timeline','Write down when you want to start and how flexible you can be. Note any exam dates or commitments that affect when you could travel.'],['Your budget and priorities','Sketch what you can spend on tuition and living costs. Pick two or three things that matter most to you, such as course content, location or accommodation.']] },
  { slug:'comparing-offers', title:'How to compare two university offers', image:'galway-engineering.jpg', campus:'University of Galway', summary:'Look beyond tuition and compare what each offer actually includes.', sections:[['Start with the terms','Identify the conditions, deposit amount and reply deadline on each offer. Write down what happens if you miss a deadline or cannot meet a condition.'],['Compare the full cost','List tuition, housing, transport and other fees on the same basis. Separate confirmed costs from estimates.'],['Read the course structure','Compare core modules, assessment and any placement arrangements. Ask the university for clarification on anything that affects your decision.']] },
  { slug:'campus-visit', title:'What a campus visit can tell you', image:'galway-hardiman.jpg', campus:'University of Galway', summary:'Use a visit or virtual tour to picture a normal week.', sections:[['Walk your likely routine','Look at the distance between accommodation, teaching buildings and places you would use regularly.'],['Find the spaces you need','Ask where workshops, studios or labs for your programme are located and when students can use them.'],['Ask about day-to-day support','Find out how to reach advisers and how new students get help in the first weeks.']] },
]

// Add up to five testimonials with permission to publish.
// Each record needs quote, name, and an optional context (for example, "Parent").
export const testimonials = []

export const studentStories = [
  {
    name: 'Lilian Atieno Odera', university: 'University of British Columbia', origin: 'Kenya',
    photo: 'ubc', title: 'Making space for African perspectives',
    summary: 'Lilian organised workshops at UBC’s Global Lounge and worked with faculty to build an Afrocentrism initiative. Her media studies also led to an Arts Co-op placement helping students find campus career resources.',
    source: 'https://mediastudies.arts.ubc.ca/news/lilian-atieno/',
  },
  {
    name: 'Blessing Obinwa', university: 'University of Galway', origin: 'Nigeria',
    photo: 'galway', title: 'Studying while raising a family',
    summary: 'Blessing studied Community and Family Studies while working part-time and raising three young children. She credits patient tutors with helping her stay the course.',
    source: 'https://www.universityofgalway.ie/global-galway/studyinireland/yourcountry/nigeria/',
  },
  {
    name: 'Taiwo Bamidele-Sanni', university: 'Rowan University', origin: 'Nigeria',
    photo: 'rowan', title: 'From Lagos to a career in finance',
    summary: 'Taiwo arrived in New Jersey at 17 and had to build a community after her twin chose a different university. She graduated with honours, two degrees and a role waiting in finance.',
    source: 'https://today.rowan.edu/news/2025/05/from-nigeria-to-n.j-business-students-next-stop-is-world-of-finance.html',
  },
  {
    name: 'Samuel Ehalaiye', university: 'Massey University', origin: 'Nigeria',
    photo: 'massey', title: 'Accountancy and a first paid photo shoot',
    summary: 'While studying accountancy in Palmerston North, Samuel balanced classes with casual work and volunteering. The student association gave him his first paid photography assignment.',
    source: 'https://alumnionline.massey.ac.nz/alumni-profiles/samuel-ehalaiye',
  },
  {
    name: 'Tolulope Blessing Omosefunmi', university: 'University of Lethbridge', origin: 'Nigeria',
    photo: 'leth', title: 'Researching investment in West Africa',
    summary: 'Tolulope started her economics master’s online, went on to teach econometrics labs and studied what attracts foreign investment to West Africa.',
    source: 'https://stories.ulethbridge.ca/convocation-tolulope-blessing-omosefunmi/',
  },
]

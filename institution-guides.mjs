// Each profile pairs a specific academic or campus decision with an official source.
const profile = (sources, ...sections) => ({ sources, sections })

export const institutionGuides = {
  'Nottingham Trent University': profile([
    ['NTU guidance for applicants from Kenya', 'https://www.ntu.ac.uk/international/countries/africa/kenya'],
    ['International entry requirements', 'https://www.ntu.ac.uk/international/your-application/entry-requirements']
  ],
    ['Start with the qualification you actually hold', 'NTU publishes a Kenya-specific admissions guide and identifies an adviser for Kenyan applicants. Have your KCSE results, any subsequent diploma or degree, and the exact NTU course open together. Look up the entry route for your qualification and then check the course for required subjects, a portfolio or other selection steps.'],
    ['Ask a question admissions can answer', 'If you have a diploma after KCSE, give its full title, awarding institution and subjects. Ask two separate questions: whether it meets the course entry requirements and whether any previous study could count towards the degree. Keep the written answers alongside the course link so you can compare the actual length of each option.'],
    ['Compare the work you would produce', 'Find a compulsory module in your preferred NTU course and one in your alternative. Write down a piece of work each asks you to complete. If one course emphasises presentations and the other assessed projects, consider which would give you a stronger example to show a future employer.']
  ),
  'Arden University': profile([
    ['Arden guide to blended and distance learning', 'https://startsmart.arden.ac.uk/bl-dl'],
    ['Arden study locations', 'https://arden.ac.uk/where-to-study']
  ],
    ['Choose a study pattern before choosing a city', 'Arden distinguishes blended study, which combines scheduled teaching at a centre with online work, from distance learning. Write the mode and centre beside the exact degree title. If you expect to attend in person, ask for a representative timetable for that centre and intake before arranging work or housing.'],
    ['Make a realistic trial timetable', 'Block out a sample week that includes the journey to the centre, face-to-face sessions, independent reading and assessment preparation. A day with no class can still carry hours of work. For distance study from Kenya, ask which sessions need live attendance and convert their times to Nairobi time.'],
    ['Test the costs of both formats', 'Compare the same qualification across the delivery options available to you. Include travel, reliable internet, a suitable computer and any software the course expects. If living abroad is important to your plans, get written confirmation that the format and location on the proposed offer match that intention.']
  ),
  'University of Lethbridge': profile([
    ['Co-operative Education at Lethbridge', 'https://www.ulethbridge.ca/career-bridge/co-operative-education'],
    ['International student questions', 'https://www.ulethbridge.ca/international/frequently-asked-questions']
  ],
    ['Put co-op on your degree timeline', 'Lethbridge offers co-operative education through Career Bridge. If you want time in a workplace as part of the degree, ask which co-op route is available in your major, when you can apply and what academic progress you need first. Put a possible work term between the relevant teaching terms on your plan.'],
    ['Separate access to co-op from a job offer', 'Ask the co-op team how students find roles, what the selection process looks like and when to begin preparing a CV. Work out how you would continue your degree if a suitable position did not come through in your preferred term. Keep prospective earnings separate from the money already available for tuition.'],
    ['Price the campus named on the offer', 'The university’s international FAQ is a good place to check the campus options open to international applicants. Record the teaching location, ask whether any work term could be elsewhere, and compare the cost of staying in one rental with the cost of moving for a term.']
  ),
  'University of Newcastle Australia': profile([
    ['Newcastle guide to planning your degree', 'https://www.newcastle.edu.au/study/new-students/plan-your-program'],
    ['Campuses and teaching facilities', 'https://www.newcastle.edu.au/our-uni/campuses-and-locations'],
    ['NUspace shuttle timetable', 'https://www.newcastle.edu.au/our-uni/campuses-and-locations/transport/callaghan-campus/shuttles']
  ],
    ['Read the handbook for your starting year', 'At Newcastle the program is the degree, while courses are the individual units you take. Start with the Program Handbook for your intake, then use the university’s program-planning guidance to see how those units fit together. Mark the compulsory first-year courses and identify any prerequisite that controls when you can start a later subject.'],
    ['Work out where your lectures and practicals happen', 'Callaghan and Newcastle City have different facilities. The city’s NUspace includes moot courts and collaborative teaching spaces, while Callaghan has science and engineering facilities. Locate the buildings relevant to your actual degree. Compare the same morning journey from two possible homes and check the return trip after an evening class.'],
    ['Make a change-of-intake plan', 'Draw two versions of the first year if you are undecided between starting dates. A later start can change the order in which courses are available. Send the course codes and your proposed start date to the programme adviser and ask where the published sequence would need to change.'],
    ['Plan the trip between Callaghan and the city', 'Students and staff can use the free NUspace shuttle linking Callaghan and Newcastle City on weekdays. Open the timetable beside a sample class schedule. Count the walk to the stop, the wait and the journey at your actual class time. Check the service for teaching weeks and breaks separately, and price a public transport alternative for weekends or a late finish.']
  ),
  'University of Chichester': profile([
    ['Bognor Regis campus and Tech Park', 'https://www.chi.ac.uk/about-us/how-to-find-us/bognor-regis-campus/'],
    ['Country representatives', 'https://www.chi.ac.uk/study/international/your-country-representatives/']
  ],
    ['Match the campus to your subject', 'The Tech Park at Bognor Regis houses Engineering and Design and Creative Digital Technologies. If those facilities attract you, find a module that actually uses them. Ask a tutor what a first-year student makes there, how often sessions run and which equipment students can book for independent projects.'],
    ['Walk through a practical teaching day', 'For a studio or workshop course, work backwards from an early session. Where would you collect equipment, store materials or finish an edit after teaching hours? Put travel, consumables and any personal equipment into your budget, then ask the department which items it supplies.'],
    ['Check who is handling the application', 'Chichester publishes international representatives by country, including Kenya. If someone offers to handle your application, cross-check their details through that directory and independently confirm where documents and payments go. Keep your own copy of the submitted portfolio and the course version it was prepared for.']
  ),
  'Kwantlen Polytechnic University': profile([
    ['KPU campus guide', 'https://www.kpu.ca/international/partnerships/short-term-programs/resources/campus'],
    ['KPU international viewbook', 'https://www.kpu.ca/sites/default/files/international/KPU-INT-Viewbook-2025-26-Digital.pdf']
  ],
    ['Start with the campus that has your facilities', 'KPU spans several campuses. Richmond houses the Wilson School of Design, while Langley has horticulture facilities. If you are comparing two programmes, first mark where each one teaches its specialist classes. A room close to one KPU site may leave you with a long trip to your actual studio or lab.'],
    ['Build a timetable from course sections', 'Pick several likely first-term courses and check their locations as well as their times. Two classes can look compatible until you add the journey between campuses. Ask an adviser whether an alternate section lets you group classes by site, and whether a later course depends on taking a specific section now.'],
    ['Ask what you can make or test', 'Applied study is easier to judge through examples. For design, ask to see an assessment brief and how much studio time a student can book. For horticulture, ask which practicals run in a particular season. Compare time in the facilities, project costs and the work you could take away.']
  ),
  'University of Manitoba': profile([
    ['University 1 and first-year options', 'https://umanitoba.ca/explore/programs-of-study/university-1'],
    ['Fort Garry and Bannatyne campuses', 'https://www.umanitoba.ca/about-um/our-campuses']
  ],
    ['Understand the University 1 route', 'Manitoba’s University 1 is a first-year option for students working towards a degree. Compare it with direct entry to the faculty you want. Start with that faculty’s requirements and identify courses you can take in University 1 that move you towards them. Ask what decision or application you must make after the first year.'],
    ['Keep two realistic degree plans open', 'If you have yet to settle on a subject, draw up two first-year course lists and highlight the courses they share. Then identify a prerequisite unique to each route. Ask an adviser which can wait without delaying later courses and which you should take now to preserve both choices.'],
    ['Budget for the right part of Winnipeg', 'Fort Garry and Bannatyne are different campuses. Check where your initial teaching happens and whether that changes after faculty admission. When comparing rooms, price the trip for the current year first. Keep a second estimate for a possible change in teaching location rather than committing to housing on that assumption.']
  ),
  'Dublin City University': profile([
    ['DCU programmes with INTRA placements', 'https://www.dcu.ie/intra/courses-intra'],
    ['How INTRA works', 'https://www.dcu.ie/studentrecruitment/intra']
  ],
    ['Check how INTRA fits your course', 'DCU calls its structured work-placement programme INTRA. Its list of participating courses is a better starting point than a general promise of industry experience. Find the exact course title, then look up the year and length of its placement. Check whether it is required, optional or an alternative to another academic activity.'],
    ['Compare what happens before the placement', 'Work backwards from the proposed placement term. Identify a project that would demonstrate your skills to an employer and ask when applications usually begin. For a computing degree, for example, a small working application with a clear explanation of your own contribution can be more useful than a long list of technologies.'],
    ['Keep room for a different commute', 'A teaching campus and a workplace can sit on different transport routes. Before choosing a lengthy rental contract, ask whether previous students in your course have travelled elsewhere for INTRA. Build a budget for the teaching term and another for the placement period, excluding any earnings that have yet to be confirmed.']
  ),
  'University of Galway': profile([
    ['Galway Accommodation Advisory Service', 'https://universityofgalway.ie/student-life/accommodation/'],
    ['Galway pre-arrival guide', 'https://www.universityofgalway.ie/global-galway/studyinireland/courses/downloads/Pre-ArrivalGuide2026_v1.pdf']
  ],
    ['Keep more than one housing option open', 'Galway’s Accommodation Advisory Service describes high demand and points students to Studentpad for private housing. Compare a university residence, a private rental and a room in an owner-occupied home. For each, record the address, contract dates, deposit, bills and whether the room is available over weekends and holidays.'],
    ['Work out the journey to your building', 'Use the pre-arrival guide to locate the building where your course meets. Check a weekday morning route from each shortlisted room, including the walk from the stop. For lab, studio or placement-based study, check whether early starts or evening finishes still work with that route.'],
    ['Prepare for the gap between arrival and move-in', 'Note your arrival time, who holds the keys and the earliest time you can enter your room. Price a short stay if those dates differ. Before sending a deposit, follow the university’s advice on avoiding accommodation scams and ask the advisory service about any request that you cannot independently verify.']
  ),
  'University of Nicosia': profile([
    ['Computer Science curriculum and semester plan', 'https://www.unic.ac.cy/computer-science-bsc-4-years/'],
    ['Discover the university and its campus', 'https://www.unic.ac.cy/discover/']
  ],
    ['Read across a semester, not just down the course title', 'UNIC publishes a semester-by-semester breakdown for Computer Science. Its opening semester pairs programming and software development with mathematics, logic, calculus and English composition. If computing is on your shortlist, decide whether you want that mix of coding, quantitative work and writing. For another subject, carry out the same check on its own programme page.'],
    ['Use the course codes to ask better questions', 'When an interesting option appears late in the curriculum, follow its prerequisites back to the first year. Note any choice that would open or close a later option. If you already have relevant college study, send admissions the matching syllabuses and ask which, if any, could be considered for credit.'],
    ['Choose housing around the teaching location', 'The university’s home campus is in Engomi in Nicosia. Check the campus and delivery mode shown for your particular programme. Map two housing options to the named site and compare the total monthly cost once travel and utilities are included.']
  ),
  'Birmingham City University': profile([
    ['BCU teaching facilities', 'https://www.bcu.ac.uk/student-info/why-study-at-bcu/our-facilities'],
    ['BCU maps and campuses', 'https://www.bcu.ac.uk/about-us/maps-and-campuses']
  ],
    ['Choose the facilities your course actually uses', 'BCU’s Parkside Building at City Centre Campus hosts arts, design and media teaching. At City South, simulated wards and an operating theatre support health education. Use the facilities listing to locate a specific room, then ask your course team for an example of an assignment or practical you would complete there.'],
    ['Investigate how practical sessions work', 'For a media course, ask when you can book a studio, what induction you need and how a group project is assessed. For a healthcare course, distinguish time in simulation from time on external placements. Ask who arranges those placements and what travelling to them might involve.'],
    ['Trace an ordinary week through Birmingham', 'Look up the building on BCU’s campus map before shortlisting accommodation. Plot the morning journey, a return after practical teaching and a trip to any second site on the timetable. Keep travel costs alongside your housing figures so a cheaper distant room does not disguise a more expensive week.']
  ),
  'Atlantic Technological University': profile([
    ['ATU application portal', 'https://apply.atu.ie/'],
    ['ATU international campus guide', 'https://www.atu.ie/sites/default/files/2023-09/ATU%20International%20Quick%20Guide%20August%2023.pdf']
  ],
    ['Treat the town as part of the course choice', 'ATU has locations across the west and northwest of Ireland, including Galway, Sligo and Donegal. Put the town, campus and award title on every entry in your shortlist. Two similarly named courses can lead to different teaching settings, rental markets and journeys home.'],
    ['Use the exact course reference', 'Open the ATU application portal from the official course listing and check that the award level, location and intake match. If you already hold a diploma, contact the programme with its syllabus and transcripts. Ask whether you should apply for the first year or request a separate assessment for a later entry point.'],
    ['Make a local cost comparison', 'For each campus, find a plausible room, a route to the building and the nearest place to buy groceries. Then add a realistic journey from your arrival airport. This exercise is particularly useful if you are comparing a city campus with a smaller town where listings look cheaper but suitable transport might run less often.']
  ),
  'European University of Lefke': profile([
    ['English Preparatory School', 'https://www.eul.edu.tr/en/academic/graduate-programs/english-preparatory-school-eps/'],
    ['International Office', 'https://www.eul.edu.tr/en/international-office/']
  ],
    ['Confirm the language route for your programme', 'Lefke runs an English Preparatory School. Before accepting, ask which language your specific degree uses for teaching and assessment, which evidence of proficiency is accepted and what happens if you need preparatory study. A conditional offer should leave you clear about the date degree teaching would begin.'],
    ['Budget the preparation period separately', 'Request a timeline showing any language preparation, the first faculty term and the expected end of the course. If preparation is required, price the additional months of housing, food and tuition. Ask which fees or awards continue into the degree and which apply only to the first stage.'],
    ['Check the award against your intended career', 'If your goal is a regulated profession back in Kenya or elsewhere, send the exact degree title, awarding institution and study location to the relevant professional body for a written answer about recognition. The university’s International Office can direct questions about the syllabus or supervised practical training to the right faculty.']
  ),
  'Sabanci University': profile([
    ['Starting undergraduate study at Sabancı', 'https://www.sabanciuniv.edu/en/academic/faculties-and-programs/starting-out'],
    ['Declaring an undergraduate major', 'https://www.sabanciuniv.edu/en/node/886']
  ],
    ['Use the foundation curriculum to explore deliberately', 'Sabancı’s undergraduate model introduces students to different disciplines through the Foundations Development Program before they declare a major. It suits a student who wants to investigate more than one subject. Choose two possible majors and identify one early course that would genuinely help you decide between them.'],
    ['Make the point of choice explicit', 'Ask an academic adviser when you can declare each major and whether specific courses or results are needed. Draw a short timeline showing shared study, the declaration point and the first subject that differs between your two routes. That makes it easier to see how long both options can remain open.'],
    ['Separate academic foundations and language preparation', 'If your offer mentions preparatory English, ask how that stage relates to the undergraduate foundations curriculum. Confirm its length, progression conditions and fee coverage in your own case. Use the answers when comparing Sabancı with a degree that places you in a named major from the first semester.']
  ),
  'Suffolk University': profile([
    ['Suffolk Madrid academic viewbook', 'https://www.suffolk.edu/-/media/suffolk/documents/madrid/academics/viewbook_pdfdsgn.pdf'],
    ['Suffolk Madrid campus information', 'https://www.suffolk.edu/-/media/suffolk/documents/madrid/academics/faculty/faculty-handbook-sumc.pdf']
  ],
    ['Decide whether Boston is the whole plan', 'Suffolk has a Madrid campus as well as its Boston base. Its Madrid viewbook describes routes that start in Spain and continue in Boston. If this interests you, ask which years of your intended major can be taken at each site and which required course would trigger a move.'],
    ['Price each city in its own currency', 'Build one budget for the Madrid stage and another for Boston. Add contract dates, any period of overlapping rent, travel between the cities and the cost of setting up a second home. Compare that with the cost and academic timetable of spending all the relevant terms at one campus.'],
    ['Get a written sequence for the major', 'Ask an adviser for a course-by-course example for your intended intake, including any language requirements or local electives. If you later change major, find out who reviews whether your completed courses still count. Keep the plan with your offer so every family member is budgeting for the same route.']
  ),
  'University of Europe for Applied Sciences': profile([
    ['UE portfolio coaching and creative work', 'https://www.ue-germany.com/study-with-us/our-events/portfolio-coaching-ue'],
    ['UE programme and application questions', 'https://www.ue-germany.com/study-with-us/faq']
  ],
    ['Build a portfolio around decisions you made', 'UE publishes portfolio guidance and offers feedback opportunities for creative applicants. Start with the brief for your exact degree. Select projects that show different abilities, then include a draft, the decision it helped you make and the finished piece. For group work, identify what you personally designed or produced.'],
    ['Make the portfolio easy to review remotely', 'Test your submission on a device other than the one you used to make it. Check that type is legible, videos open without a login and the order makes sense without a spoken explanation. Ask admissions to confirm the file format and size limit for your particular route before you submit.'],
    ['Choose the city where the work will happen', 'If comparing UE programmes across locations, take the campus, teaching language and study format from each individual listing. Ask how much supervised studio time a typical project gets and which equipment students borrow. Put software, printing or production costs into the same budget as tuition and housing.']
  ),
  'University of Ottawa': profile([
    ['French Immersion Stream at uOttawa', 'https://www.uottawa.ca/study/immersion/french'],
    ['uOttawa pre-arrival checklist and campuses', 'https://www.uottawa.ca/study/new-students/pre-arrival-checklist']
  ],
    ['Decide how much of your subject to study in French', 'Ottawa offers a French Immersion Stream in selected undergraduate programmes for eligible students whose first language is not French. It involves studying part of the degree subject itself in French. Compare the regular degree and immersion route, including which subject courses you could follow in French during your first year.'],
    ['Try the academic vocabulary in advance', 'Pick a topic you know in English, such as cell division or inflation. Read an introductory French explanation and summarise it aloud. Note which difficulty comes from language and which comes from the subject itself. Use that example when asking the immersion team about eligibility, assessment and language support.'],
    ['Locate labs and seminars before picking a room', 'The pre-arrival checklist distinguishes the main, Lees and Roger Guindon campuses and describes connecting transport. Record where compulsory practicals are taught and test the journey from one possible home. If a course moves between sites, leave time for the transfer when building a sample timetable.']
  ),
  'Northumbria University': profile([
    ['Northumbria placement structure', 'https://www.northumbria.ac.uk/study-at-northumbria/planning-your-career/services-for-employers/recruit-our-students/placements/'],
    ['Northumbria campuses', 'https://corp.northumbria.ac.uk/about-us/our-campuses/']
  ],
    ['Decide what a placement year must achieve', 'Northumbria describes a placement as work experience linked to academic credit. Its typical year-long undergraduate arrangement sits between the second and final years. Check whether your exact course supports this option. Write down the kind of work you hope to do and ask for recent examples specific to that subject.'],
    ['Compare the three-year and extended budgets', 'Draw one timeline for the standard degree and another with the placement included. Add the university’s published fees for each stage, any relocation cost and an extra year of living expenses where relevant. Ask what happens academically if you do not secure a placement and keep any potential wages outside the confirmed funding total.'],
    ['Check the campus before comparing rents', 'Northumbria has Newcastle and London locations, and London teaching is near Liverpool Street. Start with the location stated on your course listing or offer. Use that address to estimate a weekly commute and compare housing. Listings in the other city say little about your actual cost of attendance.']
  ),
  'University of Pecs': profile([
    ['International applications at Pécs', 'https://international.pte.hu/admission/how-apply'],
    ['Humanities and social sciences campus map', 'https://btk.pte.hu/en/city-and-campus-map']
  ],
    ['Plan for selection after submission', 'Pécs describes an international application sequence that can include an entrance examination or interview after the initial document review. Start on the programme page and identify which selection method applies to you. Write down the subject areas, format, time zone and documents you must have available on the day.'],
    ['Read each stage of acceptance carefully', 'The university distinguishes conditional acceptance from a subsequent admission letter. If you receive a conditional letter, highlight each outstanding item, its deadline and who must confirm it. Before making a payment, reconcile its amount and instructions with the official portal and keep the receipt alongside the application reference.'],
    ['Map your faculty within the city', 'Humanities and social sciences teaching at Pécs includes sites in the Zsolnay Cultural Quarter. Use your own faculty’s map to identify the buildings for your programme. Compare a room near the faculty with one on a reliable transport route, and ask how late seminars or practical sessions typically finish.']
  ),
  'BPP University': profile([
    ['Compare BPP law and SQE preparation courses', 'https://www.bpp.com/law/sqe/courses'],
    ['BPP study locations', 'https://www.bpp.com/about-bpp/locations']
  ],
    ['Identify the course and the professional goal separately', 'BPP offers different law courses, including conversion study and preparation for the Solicitors Qualifying Examination. Start with your previous degree and the jurisdiction where you want to practise. Identify the academic award, teaching included and external assessments attached to each route. Ask the relevant professional body about recognition if you intend to return to Kenya.'],
    ['Compare the full assessment bill', 'Request an itemised description of what the quoted tuition provides. Ask whether external examination registration, assessment fees, preparation materials or resit costs are billed separately. Put the teaching schedule beside likely assessment dates so you can see when payments, revision and travel would fall.'],
    ['Check the named centre and delivery pattern', 'BPP lists multiple study centres, including London Central in Holborn. Match the centre and delivery mode to your exact offer. If an employer or family member is helping fund the course, share the dated schedule and itemised bill so they can see what the academic payment covers.']
  ),
  'Schiller International University Tampa': profile([
    ['Schiller intercampus mobility', 'https://www.schiller.edu/study-with-us/intercampus-mobility/'],
    ['International Business programme and campus options', 'https://www.schiller.edu/programs/bachelor-of-science-in-international-business/']
  ],
    ['Make Tampa the starting point of a real plan', 'Schiller links Tampa with Madrid, Paris and Heidelberg through its intercampus mobility programme. The International Business degree page, for example, describes the opportunity to move after year one. Check the timing on your own degree page and ask which courses the proposed destination will actually offer that term.'],
    ['Test the move against graduation requirements', 'List the courses you would take if you stayed in Tampa and match each one to an option at the other campus. Ask academic advising to check which choices fulfil requirements and which count only as electives. Keep a workable Tampa sequence in case a move no longer fits your studies.'],
    ['Add the costs of changing country', 'A second campus means another housing search, journey and arrival period. Check contract end dates at both ends and account for deposits, luggage and temporary accommodation. Request destination-specific guidance before making travel commitments, especially if the academic calendar overlaps with a rental agreement.']
  ),
  'Illinois State University': profile([
    ['International admission requirements', 'https://illinoisstate.edu/admissions/international/requirements/'],
    ['Official documents and admissions holds', 'https://isss.illinoisstate.edu/new-students/admissions-hold/']
  ],
    ['Pick the route that matches your education history', 'Illinois State separates admission requirements by applicant type, including first-year and transfer applicants. If you have taken courses at a college after secondary school, describe that history even if you did not finish a qualification. Ask which route to use and whether the department needs material in addition to the university application.'],
    ['Plan for official records before you leave Kenya', 'Illinois State explains that admitted students may need attested or official documents before enrolment and sets out how to deliver them. Ask your school or registrar how long the accepted process takes. A personal scan can serve as a working copy, but check whether it satisfies the university’s final document requirement.'],
    ['Check that an admissions hold has cleared', 'Keep a short log with the record requested, who sent it, the delivery date and your student reference. If the item still shows as outstanding, send the log to the official admissions team. Allow time before course registration in case a document has to be resent in a different format.']
  ),
  'SRH University': profile([
    ['How the SRH CORE teaching model works', 'https://www.srh-university.de/en/you-want-to-study/core/'],
    ['SRH courses and campuses', 'https://www.srh-university.de/en/']
  ],
    ['Try studying in a five-week block', 'SRH describes its CORE approach as a series of five-week blocks, with a small number of subjects studied in parallel and practical tasks completed in teams. Read one module description and identify its expected output. Decide whether sustained concentration on that work appeals more than switching subjects several times a day.'],
    ['Ask how the work is assessed', 'Pick a module closest to the work you hope to do. Ask what one individual submission looks like, what a team produces and when you receive feedback. If you have outside commitments, put the assessment dates on a sample calendar to see how much flexibility the final week of a block allows.'],
    ['Check the campus for the course version you choose', 'SRH lists different places and formats to study. When you save a course, save its campus, language, qualification and intake too. Compare housing near the actual teaching site and ask what equipment you need for the practical work before making a budget around tuition alone.']
  ),
  'Constructor University': profile([
    ['Constructor undergraduate major and minor combinations', 'https://constructor.university/programs/undergraduate-education/major-minor'],
    ['About Constructor University', 'https://constructor.university/about']
  ],
    ['Design a major and minor that make sense together', 'Constructor University in Bremen publishes guidance on undergraduate major and minor combinations. Start with a problem you want to work on, then identify the two sets of skills it needs. A student interested in analysing experiments, for example, might look for a way to combine subject knowledge with quantitative methods. Check the permitted combinations for your own major.'],
    ['Check the first-year consequences', 'Put the required modules for the major and proposed minor onto one calendar. Identify any prerequisites you would miss by choosing a different introductory module. Ask the study adviser whether the combination fits the standard timetable and what room remains for electives or practical work.'],
    ['Compare academic and workplace languages', 'Constructor describes itself as an English-language university. If you hope to gain experience in Bremen, examine several relevant local role descriptions and note the language expected in day-to-day work. That can help you decide whether to make time for German alongside your degree and how to prioritise electives.']
  ),
  'University of Wolverhampton': profile([
    ['International Foundation Programme and degree streams', 'https://isc.wlv.ac.uk/our-programmes/international-foundation-programme/'],
    ['International Study Centre programme guide', 'https://isc.wlv.ac.uk/wp-content/uploads/sites/17/2026/11/University-of-Wolverhampton-ISC-Brochure-2026-27-Spreads-LR.pdf']
  ],
    ['Work backwards from the degree you want', 'Wolverhampton’s International Foundation Programme combines shared modules with subjects linked to a progression stream. Start with the undergraduate degree you want to enter and check that it appears in the current progression list. Ask which stream leads to it and what result is needed in each relevant subject.'],
    ['Compare foundation and direct entry on the same timeline', 'If you might qualify for direct entry, ask admissions to assess that route using your actual grades. Put both possible paths on a calendar from first registration to expected graduation. Include the cost of the foundation stage, the following degree and living expenses for the entire period.'],
    ['Know where the handover happens', 'The International Study Centre and your future degree department handle different stages of study. Ask who verifies progression, when you receive confirmation and where your degree classes will meet. If housing covers both stages, check that it works for both locations before you sign.']
  ),
  'Bahcesehir University': profile([
    ['BAU CO-OP branded courses', 'https://coop.bau.edu.tr/en/branded-courses/'],
    ['BAU Abroad', 'https://exchange.bau.edu.tr/bau-abroad/about-bau-abroad/']
  ],
    ['Read what an industry course actually offers', 'Bahçeşehir’s CO-OP model includes branded courses offered by companies in their areas of expertise. Find one that relates to your intended department. Ask whether the current intake can take it, what students submit and whether it counts as an elective. A company-taught course and a job placement are different experiences to evaluate separately.'],
    ['Look for work you could show afterwards', 'Ask for an example of a project brief and the kind of feedback students receive. Check the language used for teaching and presentations. If you hope to build a portfolio, ask whether students may share their work publicly or whether the project uses confidential company material.'],
    ['Fit an overseas term around the main degree', 'BAU Abroad advertises international academic opportunities. Before pricing an overseas term, confirm which options your department accepts, what selection applies and how the credits would count. Keep a locally available course sequence in your plan in case the preferred opportunity does not run in your term.']
  ),
  'University of British Columbia': profile([
    ['UBC campuses', 'https://www.ubc.ca/our-campuses/index.html'],
    ['UBC personal profile guidance', 'https://you.ubc.ca/applying-ubc/how-to-apply/personal-profile/'],
    ['UBC undergraduate student guide', 'https://you.ubc.ca/wp-content/uploads/2025/07/2026_UBCStudentGuide_web.pdf']
  ],
    ['Compare a degree and a campus together', 'UBC’s two main campuses are Vancouver and Okanagan. Its undergraduate guide describes selecting first and second degree choices. Treat each choice as a real combination of campus and degree. Check its subject prerequisites, intended specialisation and housing options separately. Only put down a second choice you would genuinely be willing to attend.'],
    ['Build your personal profile from specific experiences', 'Where your application requires a personal profile, use UBC’s prompts to choose experiences you remember in detail. A family responsibility, an unsuccessful project or regular community work can each supply evidence. Write what happened, what you did yourself, what changed and what you learned. Keep examples that still sound like you when read aloud.'],
    ['Compare daily life before ranking the options', 'For each campus, choose a likely first-year teaching building and a realistic place to live. Add the whole journey from Kenya, including onward travel, and price a normal week after arrival. If a specialisation attracts you, confirm when students can enter it and whether there is another selection step after first-year admission.']
  ),
  'Massey University': profile([
    ['Distance study and contact workshops', 'https://www.massey.ac.nz/study/planning-your-study/contact-workshops-for-distance-students/'],
    ['Massey campuses', 'https://www.massey.ac.nz/study/study-on-campus/'],
    ['Graduate Diploma of Learning and Teaching delivery example', 'https://www.massey.ac.nz/study/all-qualifications-and-degrees/graduate-diploma-of-learning-and-teaching-GDLRT/']
  ],
    ['Check what distance study means for your qualification', 'Massey explains that distance courses can have contact workshops. Its Graduate Diploma of Learning and Teaching is a useful example: the distance option requires students to be in New Zealand and includes compulsory workshops. Check the delivery requirements of your specific qualification before making plans to complete it from Nairobi.'],
    ['Budget for the parts you must attend', 'For each course, note whether a contact workshop is required, where it takes place and when it runs. Add travel, overnight accommodation and time away from work. Ask the programme whether placement dates or practical assessments extend beyond the published teaching weeks.'],
    ['Choose a campus using the qualification listing', 'Massey has Auckland, Manawatū and Wellington campuses. Find the location named on the qualification and confirm where its specialist teaching happens. A programme offered in several formats may have different attendance patterns in each one. Use those differences when deciding where to live and how much mobility you need.']
  ),
  'Abu Dhabi University': profile([
    ['ADU Al Ain campus and teaching facilities', 'https://www.adu.ac.ae/campus-life/our-campuses/al-ain'],
    ['ADU undergraduate business programme guide', 'https://cdn.adu.ac.ae/images-container/docs/default-source/program-brochures/cob-ug-publication_revised-wording.pdf']
  ],
    ['Pin down the emirate and the site', 'Abu Dhabi University has more than one teaching location. Its Al Ain campus is in the Asharej district and includes scientific laboratories and a moot courtroom. Ask whether the course and intake on your shortlist are taught there or elsewhere. Save the official map for that site alongside the offer.'],
    ['Find out how you will use specialist spaces', 'If a facility is important to your choice, ask for an example of how an undergraduate uses it. For a lab, ask which required module meets there and how practical work is assessed. For a moot courtroom, ask when students first prepare and argue a case and in which language.'],
    ['Compare two first-term budgets', 'Make one budget for accommodation close to the selected campus and another for commuting. Include the initial deposit, transport at the hours classes actually run, supplies and any laboratory or course charges listed for your degree. Separate the first cash payment from the recurring monthly cost when discussing affordability with family.']
  ),
  'Rowan University': profile([
    ['Rowan Engineering Clinic and curriculum', 'https://engineering.rowan.edu/programs/exeed/'],
    ['Rowan campuses and locations', 'https://www.rowan.edu/about/fast-facts/']
  ],
    ['Look for the progression in practical work', 'Rowan Engineering describes an Engineering Clinic in each of the eight semesters of its undergraduate sequence. Early clinics build core skills, the second year adds design and communication, and later students work in small project teams. If engineering is your subject, compare that sequence with the timing of practical work at your other choices.'],
    ['Ask what an individual student contributes', 'Ask for one example of a first-year clinic brief and one final-year project. What did the team make, how was it tested and how was individual work assessed? If you plan to show projects to employers, ask what reports, code or designs students can keep. For another major, look for an equivalent project sequence in its own department.'],
    ['Distinguish Glassboro from other Rowan sites', 'Rowan’s main campus is in Glassboro, with education, research and clinical sites elsewhere in the region. Confirm the teaching location for your own degree and whether practical sessions take place elsewhere. Put a realistic journey to each regular site into your housing comparison.']
  )
}

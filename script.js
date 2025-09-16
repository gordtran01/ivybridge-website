// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    if (hamburger && navMenu) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
}));

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav ul');
    
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const mobileNavLinks = document.querySelectorAll('nav ul li a');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (nav) {
                nav.classList.remove('active');
            }
        });
    });

    // Mobile dropdown functionality
    const servicesNavItem = document.querySelector('.nav-item:has(.dropdown-menu)');
    
    if (servicesNavItem && window.innerWidth <= 768) {
        const servicesLink = servicesNavItem.querySelector('.nav-link');
        const dropdownMenu = servicesNavItem.querySelector('.dropdown-menu');
        
        servicesLink.addEventListener('click', function(e) {
            e.preventDefault();
            servicesNavItem.classList.toggle('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!servicesNavItem.contains(e.target)) {
                servicesNavItem.classList.remove('active');
            }
        });
    }

    // Expandable testimonial card functionality
    document.querySelectorAll('.testimonial-card.expandable').forEach(function(card) {
        var link = card.querySelector('.expand-link');
        var shortText = card.querySelector('.short-text');
        var longText = card.querySelector('.long-text');
        if (link && shortText && longText) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                var expanded = link.getAttribute('aria-expanded') === 'true';
                if (!expanded) {
                    longText.style.display = '';
                    link.textContent = 'Show Less';
                } else {
                    longText.style.display = 'none';
                    link.textContent = 'Read More';
                }
                link.setAttribute('aria-expanded', !expanded);
            });
        }
    });

    // Expandable mentor card functionality
    document.querySelectorAll('.mentor-card.expandable').forEach(function(card) {
        var link = card.querySelector('.expand-link');
        var shortText = card.querySelector('.short-text');
        var longText = card.querySelector('.long-text');
        var testimonial = card.querySelector('.mentor-testimonial.long-text');
        var testimonials = card.querySelector('.mentor-testimonials.long-text');
        if (link && shortText && longText) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                var expanded = link.getAttribute('aria-expanded') === 'true';
                if (!expanded) {
                    longText.style.display = '';
                    if (testimonial) testimonial.style.display = '';
                    if (testimonials) testimonials.style.display = '';
                    link.textContent = 'Show Less';
                } else {
                    longText.style.display = 'none';
                    if (testimonial) testimonial.style.display = 'none';
                    if (testimonials) testimonials.style.display = 'none';
                    link.textContent = 'Read More';
                }
                link.setAttribute('aria-expanded', !expanded);
            });
        }
    });
});

// Download button functionality (only for actual download links)
document.querySelectorAll('.download-btn').forEach(btn => {
    if (btn.tagName === 'A' && btn.href === '#') {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Downloading...';
            this.disabled = true;
            
            // Simulate download
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
                this.style.background = '#10b981';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.style.background = '';
                    this.disabled = false;
                }, 2000);
            }, 1500);
        });
    }
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .testimonial-card, .service-card, .mentor-card, .guide-card, .pricing-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar && window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else if (navbar) {
        navbar.style.background = '#fff';
        navbar.style.backdropFilter = 'none';
    }
});

// FAQ accordion functionality
document.querySelectorAll('.faq-item h3').forEach(faq => {
    faq.addEventListener('click', () => {
        const faqItem = faq.parentElement;
        const answer = faq.nextElementSibling;
        
        if (faqItem && answer) {
            // Toggle active state
            faqItem.classList.toggle('active');
            
            if (faqItem.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = '0';
            }
        }
    });
});

// Service card hover effects
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Mentor card hover effects
document.querySelectorAll('.mentor-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
        card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    });
});

// Pricing card hover effects
document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        if (!card.classList.contains('featured')) {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        if (!card.classList.contains('featured')) {
            card.style.transform = 'translateY(0) scale(1)';
        }
    });
});

// Testimonial carousel functionality removed - cards will remain static

// Back to top button
const backToTopBtn = document.createElement('button');
backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTopBtn.className = 'back-to-top';
backToTopBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
    font-size: 1.2rem;
`;

document.body.appendChild(backToTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.visibility = 'visible';
    } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.visibility = 'hidden';
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Translation system
const translations = {
    en: {
        // Navigation
        'Home': 'Home',
        'About': 'About',
        'Services': 'Services',
        'College Advising': 'College Advising',
        'Pre-Med Advising': 'Pre-Med Advising',
        'Pre-Dental Advising': 'Pre-Dental Advising',
        'Mentors': 'Mentors',
        'Resources': 'Resources',
        'Contact': 'Contact',
        
        // About page
        'About ivyBRIDGE': 'About ivyBRIDGE',
        'Ivy League and Top 25 schools academic admissions consulting': 'Ivy League and Top 25 schools academic admissions consulting',
        'Discover our mission and holistic approach to academic advising': 'Discover our mission and holistic approach to academic advising',
        'Our Holistic Advising Approach': 'Our Holistic Advising Approach',
        'Unlike traditional tutoring and college advising services, ivyBRIDGE takes a holistic view of each student\'s unique background, goals, and challenges. We believe that every student is more than just test scores and grades—they are individuals with distinct aspirations, experiences, and potential.': 'Unlike traditional tutoring and college advising services, ivyBRIDGE takes a holistic view of each student\'s unique background, goals, and challenges. We believe that every student is more than just test scores and grades—they are individuals with distinct aspirations, experiences, and potential.',
        'Before beginning their journey with us, every student completes a detailed intake form, allowing us to fully understand their needs—whether related to college applications or medical/dental school admissions. This comprehensive assessment helps us create a personalized roadmap for success.': 'Before beginning their journey with us, every student completes a detailed intake form, allowing us to fully understand their needs—whether related to college applications or medical/dental school admissions. This comprehensive assessment helps us create a personalized roadmap for success.',
        
        // About page additional content
        'Our Philosophy': 'Our Philosophy',
        'At IvyBridge, we believe in empowering students by fostering deep, personal mentorships and offering holistic support. Our goal is to meet students where they are—academically, personally, and financially—and help them develop the skills and confidence to thrive in higher education and beyond.': 'At IvyBridge, we believe in empowering students by fostering deep, personal mentorships and offering holistic support. Our goal is to meet students where they are—academically, personally, and financially—and help them develop the skills and confidence to thrive in higher education and beyond.',
        'Our Mission': 'Our Mission',
        'To bridge the gap between students\' potential and their academic dreams by providing personalized, comprehensive guidance that considers the whole person—not just their academic profile.': 'To bridge the gap between students\' potential and their academic dreams by providing personalized, comprehensive guidance that considers the whole person—not just their academic profile.',
        'Our Vision': 'Our Vision',
        'To become the leading holistic advising service that empowers students to discover their authentic selves while achieving their highest academic and professional aspirations.': 'To become the leading holistic advising service that empowers students to discover their authentic selves while achieving their highest academic and professional aspirations.',
        'How Our Holistic Approach Works': 'How Our Holistic Approach Works',
        'Comprehensive Assessment': 'Comprehensive Assessment',
        'We begin with an in-depth intake process that explores your academic history, extracurricular activities, personal interests, career goals, and unique challenges.': 'We begin with an in-depth intake process that explores your academic history, extracurricular activities, personal interests, career goals, and unique challenges.',
        'Personalized Strategy': 'Personalized Strategy',
        'Based on your assessment, we develop a customized plan that addresses your specific needs and leverages your unique strengths and experiences.': 'Based on your assessment, we develop a customized plan that addresses your specific needs and leverages your unique strengths and experiences.',
        'Ongoing Support': 'Ongoing Support',
        'Throughout your journey, we provide continuous guidance, mentorship, and support, adapting our approach as your goals and circumstances evolve.': 'Throughout your journey, we provide continuous guidance, mentorship, and support, adapting our approach as your goals and circumstances evolve.',
        'Success Achievement': 'Success Achievement',
        'We celebrate your achievements and continue to support you as you transition to your chosen academic or professional path.': 'We celebrate your achievements and continue to support you as you transition to your chosen academic or professional path.',
        'Meet Our Founder': 'Meet Our Founder',
        'Anna - Founder & CEO': 'Anna - Founder & CEO',
        'First-Generation College Student & Harvard Dental Student': 'First-Generation College Student & Harvard Dental Student',
        'Anna is a first-generation college student who graduated from Cornell University in 2022 with a degree in Biology and is now attending the Harvard School of Dental Medicine. Her parents immigrated from China as teenagers and ran a small family restaurant, where Anna worked during her childhood. At the time, she imagined herself taking over the family business and never envisioned pursuing a path in higher education or dentistry.': 'Anna is a first-generation college student who graduated from Cornell University in 2022 with a degree in Biology and is now attending the Harvard School of Dental Medicine. Her parents immigrated from China as teenagers and ran a small family restaurant, where Anna worked during her childhood. At the time, she imagined herself taking over the family business and never envisioned pursuing a path in higher education or dentistry.',
        'However, with the guidance of mentors she met in high school and college, Anna\'s aspirations and confidence grew. Navigating the college application process on her own as a first-generation student, she experienced feelings of uncertainty and doubt. She was fortunate to connect with a student from NYU through a free online advising platform who reviewed her essays and answered her many questions. That mentorship had a profound impact on her future.': 'However, with the guidance of mentors she met in high school and college, Anna\'s aspirations and confidence grew. Navigating the college application process on her own as a first-generation student, she experienced feelings of uncertainty and doubt. She was fortunate to connect with a student from NYU through a free online advising platform who reviewed her essays and answered her many questions. That mentorship had a profound impact on her future.',
        'Motivated by that experience, Anna began working as a tutor and college advisor during her sophomore year at Cornell. She focused on helping other first-generation students gain admission into prestigious programs and universities, including Columbia\'s HK Maker Lab and NYU\'s ARISE program. Her mentees have gone on to receive admissions offers from top schools such as Yale, Duke, Cornell, and the University of Michigan, with two of her students securing full scholarships to Yale and Duke through QuestBridge.': 'Motivated by that experience, Anna began working as a tutor and college advisor during her sophomore year at Cornell. She focused on helping other first-generation students gain admission into prestigious programs and universities, including Columbia\'s HK Maker Lab and NYU\'s ARISE program. Her mentees have gone on to receive admissions offers from top schools such as Yale, Duke, Cornell, and the University of Michigan, with two of her students securing full scholarships to Yale and Duke through QuestBridge.',
        'Now, as a dental student who has successfully navigated the dental school admissions process—earning acceptances to top programs including Harvard, Columbia, Penn (with a $200K merit scholarship), and Michigan—Anna is expanding her mission. Alongside peers from top dental and medical schools, she is committed to supporting the next generation of pre-dental and pre-med students through mentorship, application coaching, and academic guidance.': 'Now, as a dental student who has successfully navigated the dental school admissions process—earning acceptances to top programs including Harvard, Columbia, Penn (with a $200K merit scholarship), and Michigan—Anna is expanding her mission. Alongside peers from top dental and medical schools, she is committed to supporting the next generation of pre-dental and pre-med students through mentorship, application coaching, and academic guidance.',
        
        // Services page additional content
        'Specialized guidance for students preparing for medical school applications, including MCAT preparation and clinical experience planning.': 'Specialized guidance for students preparing for medical school applications, including MCAT preparation and clinical experience planning.',
        'Medical school application strategy': 'Medical school application strategy',
        'MCAT preparation planning': 'MCAT preparation planning',
        'Clinical and research experience guidance': 'Clinical and research experience guidance',
        'Personal statement development': 'Personal statement development',
        'Secondary application support': 'Secondary application support',
        'Interview preparation': 'Interview preparation',
        'Letters of recommendation strategy': 'Letters of recommendation strategy',
        'Medical school-specific guidance': 'Medical school-specific guidance',
        'MCAT and application timeline': 'MCAT and application timeline',
        'Clinical experience planning': 'Clinical experience planning',
        'Comprehensive support for students pursuing dental school, including DAT preparation and dental experience planning.': 'Comprehensive support for students pursuing dental school, including DAT preparation and dental experience planning.',
        'Dental school application strategy': 'Dental school application strategy',
        'DAT preparation planning': 'DAT preparation planning',
        'Dental shadowing and experience guidance': 'Dental shadowing and experience guidance',
        'Dental school-specific guidance': 'Dental school-specific guidance',
        'DAT and application timeline': 'DAT and application timeline',
        'Dental experience planning': 'Dental experience planning',
        'Our Service Process': 'Our Service Process',
        'Initial Consultation': 'Initial Consultation',
        'We begin with a comprehensive assessment to understand your goals, background, and specific needs.': 'We begin with a comprehensive assessment to understand your goals, background, and specific needs.',
        'Customized Plan': 'Customized Plan',
        'Based on your assessment, we create a personalized roadmap tailored to your academic and career objectives.': 'Based on your assessment, we create a personalized roadmap tailored to your academic and career objectives.',
        'Mentor Matching': 'Mentor Matching',
        'We connect you with experienced mentors who have successfully navigated the same path you\'re pursuing.': 'We connect you with experienced mentors who have successfully navigated the same path you\'re pursuing.',
        'Implementation & Support': 'Implementation & Support',
        'Throughout your journey, we provide ongoing guidance, feedback, and support to ensure your success.': 'Throughout your journey, we provide ongoing guidance, feedback, and support to ensure your success.',
        'Ready to Start Your Academic Journey?': 'Ready to Start Your Academic Journey?',
        'Choose the service that best fits your needs and let us guide you to success.': 'Choose the service that best fits your needs and let us guide you to success.',
        'Schedule Your Consultation': 'Schedule Your Consultation',
        
        // College Advising page - localized content
        'CA 9-10 H3': '9th-10th Grade: Early Planning & Foundation Building',
        'CA 9-10 P1': 'We begin working with students early in their high school journey to develop a personalized academic and extracurricular plan that positions them for long-term success. After an initial consultation to understand their goals and interests, we help students identify 2–4 passion areas—such as science, finance, law, or engineering—and guide them in selecting appropriate honors or advanced-level coursework.',
        'CA 9-10 P2': 'We encourage participation in relevant school clubs (e.g., Science Olympiad, Robotics, Debate, Model UN) and assist with applications to selective summer programs hosted by universities. Beyond academics, we also support students in developing one or two personal hobbies or creative pursuits that showcase their individuality (e.g., sketching, music, sports, or crafts).',
        'CA 9-10 P3': 'With our mentorship, students will enter the college application process with a strong, well-rounded profile. We also provide guidance on class scheduling, summer planning, standardized testing strategy, and any other needs that arise.',
        'CA GPA H4': 'GPA Maintenance: Academic Excellence Foundation',
        'CA GPA P1': "A strong GPA is foundational to gaining admission into top colleges—it's often the key that unlocks the door for deeper consideration of a student's application. At IvyBridge, we closely monitor our students' academic performance from the start of high school.",
        'CA GPA P2': "If a student begins to struggle in a class, their mentor will proactively provide academic guidance and tutoring support. If the subject falls outside of the mentor's area of expertise, we will refer the student to another qualified mentor from our team to ensure they receive targeted help and stay on track.",
        'CA 9-10 Key H4': 'Key Focus Areas:',
        'CA 9-10 Key L1': 'Early planning and course selection',
        'CA 9-10 Key L2': 'Extracurricular development and passion identification',
        'CA 9-10 Key L3': 'Summer program applications',
        'CA 9-10 Key L4': 'Academic foundation building',
        'CA 9-10 Key L5': 'Personal hobby and creative pursuit development',
        'CA 9-10 Key L6': 'GPA maintenance and academic support',
        'CA 12 H3': '12th Grade: Application Excellence & Final Preparation',
        'CA 12 P1': 'Senior year is the culmination of years of academic and extracurricular preparation. At IvyBridge, we provide intensive, highly personalized support to guide students through every aspect of the college application process—ensuring their final submissions reflect the strongest version of their story and potential.',
        'CA CL H4': 'College List Generation',
        'CA CL P1': "We begin by assessing each student's academic profile—GPA, standardized test scores, extracurriculars—as well as their academic interests, hobbies, and long-term career goals. Based on this comprehensive evaluation, we help the student develop a well-balanced college list tailored to reach, match, and safety schools.",
        'CA CL P2': 'We also work with families to determine the most strategic application route: Early Decision (ED), Early Action (EA), or Regular Decision (RD). If a student is financially eligible and on track with application timelines, we will guide them through the QuestBridge application process in place of the Common Application.',
        'CA PS H4': 'Personal Statement Development',
        'CA PS P1': 'Over the course of 10+ hours of one-on-one conversation and brainstorming, we work with students to uncover meaningful themes, experiences, and insights from their life story. These discussions explore their passions, personal challenges, growth moments, fears, unique memories, and more.',
        'CA PS P2': 'From there, we help brainstorm multiple personal statement topics and select the one that most powerfully reflects their voice and values. Once the topic is chosen, we create a paragraph-by-paragraph outline to guide their writing process, and co-develop the opening \'hook\' to set the tone for the essay. We provide detailed feedback and multiple rounds of revisions to ensure the final product is compelling, authentic, and memorable.',
        'CA Supplemental H4': 'Supplemental Essays',
        'CA Supplemental P1': "For each college's supplemental essays, we guide students through a structured process of research and writing. We work together to explore specific details about each school's academic programs, research opportunities, student organizations, community service ethos, and career support systems.",
        'CA Supplemental P2': 'Students then use these insights to craft compelling and personalized responses. As with the personal statement, we provide detailed outlines, brainstorm sessions, and comprehensive feedback on drafts until the essays are refined and ready for submission.',
        'CA Extracurricular H4': 'Extracurricular Descriptions & Letters of Recommendation Strategy',
        'CA Extracurricular P1': "We help students revise and elevate the activity descriptions on their Common App to highlight their impact, leadership, and initiative. This ensures that every line of their application communicates value and purpose.",
        'CA LOR P1': "We advise students on which teachers or mentors to request letters of recommendation from—ideally individuals who can speak deeply to their academic growth or extracurricular engagement. We also support students in requesting letters from non-school mentors (e.g., research supervisors, volunteer coordinators, or employers) when applicable.",
        'CA SAT H4': 'SAT/ACT Services (Integrated into the College Advising Process)',
        'CA SAT P1': 'Our comprehensive SAT/ACT preparation is seamlessly integrated into the college advising process, ensuring students achieve their target scores while maintaining focus on their overall application strategy.',
        'CA SAT L1': "<strong>Diagnostic Testing & Personalized Test Prep Plan:</strong> We begin with comprehensive diagnostic testing to identify strengths and areas for improvement, then develop a customized study plan tailored to each student's goals and timeline.",
        'CA SAT L2': '<strong>One-on-One Coaching:</strong> Students receive personalized coaching sessions with experienced test prep mentors who understand the nuances of both exams and can provide targeted strategies for improvement.',
        'CA SAT L3': '<strong>Group Sessions Available:</strong> For students who benefit from collaborative learning, we offer group sessions that provide peer support while maintaining focused instruction on key concepts.',
        'CA SAT L4': '<strong>Strategy-Based Instruction:</strong> Our approach goes beyond content review to focus on proven test-taking strategies, time management techniques, and question-answering methodologies.',
        'CA SAT L5': '<strong>Test Anxiety & Timing Techniques:</strong> We provide specialized support for managing test anxiety and developing effective timing strategies to ensure students perform their best under pressure.',
        'CA 11 Key H4': 'Key Focus Areas:',
        'CA 11 Key L1': 'Leadership cultivation and club participation',
        'CA 11 Key L2': 'Community involvement and service opportunities',
        'CA 11 Key L3': 'Academic and summer college programs',
        'CA 11 Key L4': 'SAT/ACT testing guidance and preparation',
        'CA 11 Key L5': 'College-level coursework opportunities',
        'CA 12 Key H4': 'Key Focus Areas:',
        'CA 12 Key L1': 'Application strategies and college list development',
        'CA 12 Key L2': 'Personal statement and essay feedback',
        'CA 12 Key L3': 'Interview preparation and mock sessions',
        'CA 12 Key L4': 'Final selection guidance and decision support',
        'CA 12 Key L5': 'Extracurricular description optimization',
        'CA 12 Key L6': 'Letters of recommendation strategy',
        
        // Pre-Med Advising page - English content
        'PM Build H3': 'Pre-Med Advising: Building Your Foundation',
        'PM Build P1': 'Our Pre-Med Advising service is designed to help undergraduate and post-baccalaureate students build a strong foundation for medical school admissions. We provide long-term, personalized guidance that supports students in every area of their pre-medical journey—from academic performance to meaningful extracurriculars.',
        'PM Academic H4': 'Academic Planning & Course Selection',
        'PM Academic P1': 'We comprehensively review your academic record, goals, and timeline to provide personalized pre-med course recommendations and develop a multi-year plan that balances academic rigor with research, volunteering, and leadership opportunities.',
        'PM MCAT H4': 'MCAT Study Guidance',
        'PM MCAT P1': 'We provide MCAT preparation resources and timeline planning, tailoring study schedules to your availability, learning preferences, and target score. We help you select reliable resources, track progress through full-length practice exams, and focus on high-yield content areas. Whether you choose self-study or commercial courses, we offer supervision and ongoing support.',
        'PM Research H4': 'Research Experience',
        'PM Research P1': 'Research is a crucial component of competitive applications. We help you identify research opportunities aligned with your interests (basic science, public health, or clinical research) and guide you in reaching out to mentors, applying to programs, and producing meaningful outcomes such as abstracts, posters, or publications.',
        'PM Clinical H4': 'Clinical Experience',
        'PM Clinical P1': 'Medical schools expect applicants to understand real clinical work. We help you find shadowing, scribing, hospital volunteering, or other clinical work opportunities, emphasizing reflection on experiences to deepen your understanding of medicine.',
        'PM Volunteer H4': 'Volunteering',
        'PM Volunteer P1': 'We encourage students to engage in long-term volunteer projects aligned with their values and interests. Whether teaching underserved populations, organizing health screenings, or supporting community organizations, we help you transform these experiences into stories of leadership, empathy, and social responsibility.',
        'PM Hobbies H4': 'Unique Interests & Skills',
        'PM Hobbies P1': 'We believe individuality is an asset. We support students in pursuing personal interests like music, writing, sports, or crafts, and guide them in weaving these into their application narrative to present a well-rounded and authentic future physician.',
        'PM Build P2': 'Our goal is to help students build a complete profile that combines academic excellence with personal authenticity. Many of our mentors are medical students themselves, providing firsthand insights to help you navigate the application process with confidence.',
        'PM Consult H3': 'Medical School Application Consulting: Application Refinement',
        'PM Consult P1': 'We provide comprehensive, step-by-step expert guidance for medical school applications. Whether you\'re a first-time applicant or strategically reapplying, our mentor team will help you craft an authentic and compelling application that showcases your academic journey, growth, and long-term aspirations.',
        'PM Strategy H4': 'Strategic Positioning & School Selection',
        'PM Strategy P1': 'We comprehensively evaluate your GPA, MCAT, activities, and personal background to develop a strategic positioning that highlights your strengths. Based on mission fit, geographic preferences, competitiveness, and success probability, we create a personalized school list.',
        'PM AMCAS H4': 'AMCAS Application Guidance & Activity Descriptions',
        'PM AMCAS P1': 'AMCAS is the primary platform for presenting your achievements. We guide you through platform completion, from course entry to activity listings, and help you write clear, structured activity descriptions. We help you select "most meaningful" experiences and organize themes to create a cohesive application narrative.',
        'PM PS H4': 'Personal Statement Writing',
        'PM PS P1': 'Through in-depth conversations, we help you explore your growth experiences, values, and key turning points. We brainstorm multiple approaches, determine themes, and build clear structures. We guide you in crafting compelling openings, weaving reflection throughout, and creating clear conclusions, with multiple rounds of revision to ensure authenticity and conciseness.',
        'PM Secondary H4': 'Secondary Application Guidance',
        'PM Secondary P1': 'Facing numerous essays in a short time, we use school-by-school planning to help you stay organized, schedule reasonably, and brainstorm and outline for each prompt. We combine each school\'s programs and mission to write specific, in-depth essays, with multiple rounds of revision to improve clarity and impact.',
        'PM Interview H4': 'Mock Interview Preparation (MMI & Traditional)',
        'PM Interview P1': 'We simulate traditional and MMI interviews and provide personalized feedback, including strategies for behavioral questions, ethical scenarios, "tell me about yourself," and school-specific questions to help you respond confidently and clearly.',
        'PM LOR H4': 'Letters of Recommendation Strategy',
        'PM LOR P1': 'We guide you in selecting appropriate recommenders such as professors, research mentors, supervisors, or physicians, provide email communication and material preparation advice, and assist with submission through Interfolio or AMCAS when needed.',
        'PM Consult P2': 'IvyBridge emphasizes strategic applications centered on self-reflection and authenticity. We\'ll walk with you every step from first draft to acceptance.',
        'PM CTA H2': 'Ready to Pursue Your Medical Dreams?',
        'PM CTA P': 'Many students have successfully entered top medical schools with ivyBRIDGE guidance.',
        
        // Pre-Dental Advising page - English content
        'PD Build H3': 'Pre-Dental Advising: Building Your Foundation',
        'PD Build P1': 'Our Pre-Dental Advising service is designed for undergraduate and post-baccalaureate students preparing for dental school. We provide individualized, long-term guidance that helps students build a competitive and authentic application profile.',
        'PD Academic H4': 'Academic & Course Planning',
        'PD Academic P1': 'We assist in planning courses to efficiently meet prerequisites while maintaining a strong GPA, and guide students in balancing research, shadowing, and volunteering.',
        'PD DAT H4': 'DAT Study Guidance',
        'PD DAT P1': 'We develop personalized DAT study plans, recommend reliable resources and strategies, provide regular follow-up, and guide improvement in spatial perception, biology, general chemistry, and reading comprehension.',
        'PD Shadow H4': 'Dental Shadowing & Assisting',
        'PD Shadow P1': 'We help students gain shadowing or assisting experience in various clinical settings and guide them in effectively presenting these experiences in their applications.',
        'PD Research H4': 'Research & Community Volunteering',
        'PD Research P1': 'We help students find research opportunities in dental-related or broader health science fields, and encourage long-term community service to demonstrate empathy and leadership.',
        'PD Hobbies H4': 'Unique Interests & Manual Dexterity',
        'PD Hobbies P1': 'We encourage students to develop interests that enhance manual dexterity (such as sculpture, painting, sewing, or musical instruments) to strengthen their personal narrative.',
        'PD Consult H3': 'Dental School Consulting: Application Refinement',
        'PD Consult P1': 'Our dental application consulting covers the entire process, providing strategic insights and practical tools from mentors with firsthand experience.',
        'PD Strategy H4': 'Strategic Positioning & School Selection',
        'PD Strategy P1': 'We develop positioning strategies based on GPA, DAT, experiences, and personal story, and create a balanced school list aligned with your goals.',
        'PD AADSAS H4': 'AADSAS Application Guidance & Activity Descriptions',
        'PD AADSAS P1': 'We guide you through AADSAS completion and activity descriptions, making your experiences more clear and compelling while highlighting initiative and impact.',
        'PD PS H4': 'Personal Statement Writing',
        'PD PS P1': 'Through in-depth conversations and multiple rounds of revision, we help applicants write personal statements that authentically reflect their motivation and preparation for dental school.',
        'PD Secondary H4': 'Secondary Applications & Supplemental Essays',
        'PD Secondary P1': 'We assist in writing and revising supplemental essays tailored to each school\'s mission and program characteristics.',
        'PD Interview H4': 'Mock Interview Preparation',
        'PD Interview P1': 'We provide mock interviews in both traditional and MMI formats, offering detailed feedback on expression, content, and professionalism.',
        'PD LOR H4': 'Letters of Recommendation',
        'PD LOR P1': 'We help identify appropriate recommenders and develop strategies to obtain strong, personalized letters of recommendation.',
        'PD CTA H2': 'Ready to Pursue Your Dental Dreams?',
        'PD CTA P': 'Many students have successfully entered top dental schools with ivyBRIDGE guidance.',
        
        // Resources page additional content
        'Free SAT Tests': 'Free SAT Tests',
        'Access to free SAT practice tests and study materials to help prepare for college admissions.': 'Access to free SAT practice tests and study materials to help prepare for college admissions.',
        'Access Tests': 'Access Tests',
        'Free ACT Tests': 'Free ACT Tests',
        'Access to free ACT practice tests, sample questions, and study materials to help prepare for college admissions.': 'Access to free ACT practice tests, sample questions, and study materials to help prepare for college admissions.',
        'College Personal Statement Guide': 'College Personal Statement Guide',
        'Comprehensive guide for writing compelling personal statements for college applications, including examples and strategies.': 'Comprehensive guide for writing compelling personal statements for college applications, including examples and strategies.',
        'View Guide': 'View Guide',
        'Dental School Resources': 'Dental School Resources',
        'Personal Dental School Statement Examples': 'Personal Dental School Statement Examples',
        'A comprehensive collection of successful personal statements and dental school application essays for reference and inspiration.': 'A comprehensive collection of successful personal statements and dental school application essays for reference and inspiration.',
        'View Examples': 'View Examples',
        'Dental School Personal Statement Guide': 'Dental School Personal Statement Guide',
        'Comprehensive guide for writing compelling personal statements for dental school applications, including tips and strategies.': 'Comprehensive guide for writing compelling personal statements for dental school applications, including tips and strategies.',
        'Dental School Application Process Basics': 'Dental School Application Process Basics',
        'Essential guide covering the fundamentals of the dental school application process, including timelines and requirements.': 'Essential guide covering the fundamentals of the dental school application process, including timelines and requirements.',
        'Medical School Resources': 'Medical School Resources',
        'Preparing for MCAT': 'Preparing for MCAT',
        'Official AAMC resources and practice products to help you prepare for the MCAT exam, including study plans and practice tests.': 'Official AAMC resources and practice products to help you prepare for the MCAT exam, including study plans and practice tests.',
        'View Resources': 'View Resources',
        'Med School Application Process Basics': 'Med School Application Process Basics',
        'Essential guide covering the fundamentals of the medical school application process, including timelines and requirements.': 'Essential guide covering the fundamentals of the medical school application process, including timelines and requirements.',
        'Recommended Reading Lists': 'Recommended Reading Lists',
        'College Admissions': 'College Admissions',
        'Pre-Medical': 'Pre-Medical',
        'Pre-Dental': 'Pre-Dental',
        
        // Contact page additional content
        'Frequently Asked Questions': 'Frequently Asked Questions',
        'How much do your services cost?': 'How much do your services cost?',
        'Our services range from $2,500 for essential packages to $8,000 for premium packages. We offer flexible payment plans and a free initial consultation to discuss your needs and budget.': 'Our services range from $2,500 for essential packages to $8,000 for premium packages. We offer flexible payment plans and a free initial consultation to discuss your needs and budget.',
        'How long does the application process take?': 'How long does the application process take?',
        'The timeline varies depending on your goals and current stage. We recommend starting at least 12-18 months before your target application date for the best results.': 'The timeline varies depending on your goals and current stage. We recommend starting at least 12-18 months before your target application date for the best results.',
        'Do you work with international students?': 'Do you work with international students?',
        'Yes! We have experience working with international students and can help navigate the unique challenges of applying to U.S. institutions from abroad.': 'Yes! We have experience working with international students and can help navigate the unique challenges of applying to U.S. institutions from abroad.',
        'What makes ivyBRIDGE different from other services?': 'What makes ivyBRIDGE different from other services?',
        'Our holistic approach considers your complete profile, not just test scores. We provide personalized guidance, expert mentor matching, and ongoing support throughout your journey.': 'Our holistic approach considers your complete profile, not just test scores. We provide personalized guidance, expert mentor matching, and ongoing support throughout your journey.',
        'Can I change mentors if needed?': 'Can I change mentors if needed?',
        'Absolutely! We want to ensure you have the best possible mentoring relationship. If you need to change mentors for any reason, we\'re happy to facilitate that transition.': 'Absolutely! We want to ensure you have the best possible mentoring relationship. If you need to change mentors for any reason, we\'re happy to facilitate that transition.',
        'Do you offer refunds?': 'Do you offer refunds?',
        'We offer a satisfaction guarantee. If you\'re not completely satisfied with our services within the first 30 days, we\'ll work with you to address your concerns or provide a partial refund.': 'We offer a satisfaction guarantee. If you\'re not completely satisfied with our services within the first 30 days, we\'ll work with you to address your concerns or provide a partial refund.',
        
        // College advising page additional content
        '11th Grade: Leadership & Advanced Preparation': '11th Grade: Leadership & Advanced Preparation',
        'For students beginning their college advising journey in 11th grade, we start with a one-on-one consultation to identify target universities and clarify their intended field of study. We assist students in selecting or refining extracurricular activities that align with their academic interests and help them secure leadership positions within school clubs.': 'For students beginning their college advising journey in 11th grade, we start with a one-on-one consultation to identify target universities and clarify their intended field of study. We assist students in selecting or refining extracurricular activities that align with their academic interests and help them secure leadership positions within school clubs.',
        'Our team provides support in preparing for and applying to executive board roles to demonstrate initiative and responsibility. We also recommend academic-year college-level coursework (e.g., Columbia Edge Program - taking introductory level courses such as General Chemistry I and Calculus I alongside undergraduates at the university), allowing students to gain exposure to college-level material and earn credits.': 'Our team provides support in preparing for and applying to executive board roles to demonstrate initiative and responsibility. We also recommend academic-year college-level coursework (e.g., Columbia Edge Program - taking introductory level courses such as General Chemistry I and Calculus I alongside undergraduates at the university), allowing students to gain exposure to college-level material and earn credits.',
        'We emphasize the importance of community engagement and help students find service opportunities aligned with their interests. Whether it\'s teaching art or music to younger students or volunteering in a hospital, we help students identify meaningful experiences that enhance their personal narrative.': 'We emphasize the importance of community engagement and help students find service opportunities aligned with their interests. Whether it\'s teaching art or music to younger students or volunteering in a hospital, we help students identify meaningful experiences that enhance their personal narrative.',
        'For the critical summer between junior and senior year, we guide students in applying to highly selective programs that provide valuable research, design, or pre-professional experience. Previous mentees have attended Columbia HK Maker Lab, NYU ARISE, UMich Stamps School of Art pre-college, and Cooper Union Summer STEM, completing projects such as research proposals, video games, and art portfolios.': 'For the critical summer between junior and senior year, we guide students in applying to highly selective programs that provide valuable research, design, or pre-professional experience. Previous mentees have attended Columbia HK Maker Lab, NYU ARISE, UMich Stamps School of Art pre-college, and Cooper Union Summer STEM, completing projects such as research proposals, video games, and art portfolios.',
        'SAT/ACT Preparation & Testing Strategy': 'SAT/ACT Preparation & Testing Strategy',
        'SAT/ACT preparation is a key focus this year. We provide a diagnostic assessment and develop a timeline and study schedule tailored to the student\'s goals. During the fall semester of junior year, students will meet with their mentor bi-weekly to ensure consistent progress and adjust strategies as needed.': 'SAT/ACT preparation is a key focus this year. We provide a diagnostic assessment and develop a timeline and study schedule tailored to the student\'s goals. During the fall semester of junior year, students will meet with their mentor bi-weekly to ensure consistent progress and adjust strategies as needed.',
        'In the spring semester, meetings will increase to weekly check-ins for closer support leading up to their official test dates. Mentors will monitor score improvements, review practice exams, and provide strategies for time management and question breakdowns. For students struggling with specific topics, our SAT/ACT team offers live sessions covering complex concepts across math and verbal sections, including statistics, permutations, subject-verb agreement, and vocabulary enhancement.': 'In the spring semester, meetings will increase to weekly check-ins for closer support leading up to their official test dates. Mentors will monitor score improvements, review practice exams, and provide strategies for time management and question breakdowns. For students struggling with specific topics, our SAT/ACT team offers live sessions covering complex concepts across math and verbal sections, including statistics, permutations, subject-verb agreement, and vocabulary enhancement.',
        'Ready to Start Your College Journey?': 'Ready to Start Your College Journey?',
        'Join hundreds of successful students who have achieved their college dreams with ivyBRIDGE guidance.': 'Join hundreds of successful students who have achieved their college dreams with ivyBRIDGE guidance.',
        'Schedule a Consultation': 'Schedule a Consultation',
        
        // Services page
        'Our Services': 'Our Services',
        'Specialized Advising for Your Academic Journey': 'Specialized Advising for Your Academic Journey',
        'At ivyBRIDGE, we offer three core services designed to meet the unique needs of students pursuing different academic paths. Each service is delivered through our holistic approach, ensuring personalized guidance that considers your complete profile.': 'At ivyBRIDGE, we offer three core services designed to meet the unique needs of students pursuing different academic paths. Each service is delivered through our holistic approach, ensuring personalized guidance that considers your complete profile.',
        'Comprehensive guidance for students applying to undergraduate programs at colleges and universities across the United States and internationally.': 'Comprehensive guidance for students applying to undergraduate programs at colleges and universities across the United States and internationally.',
        'What\'s Included:': 'What\'s Included:',
        'College list development and research': 'College list development and research',
        'Application strategy and timeline planning': 'Application strategy and timeline planning',
        'Personal statement and essay development': 'Personal statement and essay development',
        'Extracurricular activity planning': 'Extracurricular activity planning',
        'Interview preparation': 'Interview preparation',
        'Financial aid and scholarship guidance': 'Financial aid and scholarship guidance',
        'Application review and feedback': 'Application review and feedback',
        'Personalized college matching': 'Personalized college matching',
        'Holistic application review': 'Holistic application review',
        'Ongoing support throughout the process': 'Ongoing support throughout the process',
        'Learn More': 'Learn More',
        
        // Mentors page
        'Meet Our Mentors': 'Meet Our Mentors',
        'Learn from professionals who have successfully navigated the same path you\'re pursuing': 'Learn from professionals who have successfully navigated the same path you\'re pursuing',
        'Our mentors are accomplished professionals who have successfully navigated the challenging paths of college admissions, medical school, and dental school. They bring real-world experience, insider knowledge, and proven strategies to help you achieve your academic goals.': 'Our mentors are accomplished professionals who have successfully navigated the challenging paths of college admissions, medical school, and dental school. They bring real-world experience, insider knowledge, and proven strategies to help you achieve your academic goals.',
        'Services Offered:': 'Services Offered:',
        'College Advising Packages': 'College Advising Packages',
        'College Advising Hourly Services': 'College Advising Hourly Services',
        'Pre-Dental Advising Packages': 'Pre-Dental Advising Packages',
        'Dental School Admissions Consulting/Application Hourly Support': 'Dental School Admissions Consulting/Application Hourly Support',
        'DAT Tutoring': 'DAT Tutoring',
        'Pre-Med Advising Packages': 'Pre-Med Advising Packages',
        'Medical School Admissions Consulting/Application Hourly Support': 'Medical School Admissions Consulting/Application Hourly Support',
        'SAT Tutoring': 'SAT Tutoring',
        
        // Resources page
        'Free tools and guides to help you on your academic journey': 'Free tools and guides to help you on your academic journey',
        'Free Downloadable Guides': 'Free Downloadable Guides',
        'College Application Resources': 'College Application Resources',
        'College 101': 'College 101',
        'Essential guides covering fundamental college application concepts including ACT vs SAT comparison and Early Decision vs Early Action vs Regular Decision strategies.': 'Essential guides covering fundamental college application concepts including ACT vs SAT comparison and Early Decision vs Early Action vs Regular Decision strategies.',
        'View Guides': 'View Guides',
        
        // Service-specific pages
        'Comprehensive guidance for your college application journey': 'Comprehensive guidance for your college application journey',
        'Comprehensive College Advising by Grade Level': 'Comprehensive College Advising by Grade Level',
        'Comprehensive guidance for your medical school application journey': 'Comprehensive guidance for your medical school application journey',
        'Comprehensive Pre-Med Advising Services': 'Comprehensive Pre-Med Advising Services',
        'Comprehensive guidance for your dental school application journey': 'Comprehensive guidance for your dental school application journey',
        'Comprehensive Pre-Dental Advising Services': 'Comprehensive Pre-Dental Advising Services',
        
        // Contact page
        'Get in touch to start your academic journey with ivyBRIDGE': '联系我们开始您在 ivyBRIDGE 的学术之旅',
        'Ready to Begin Your Journey?': '准备开始您的旅程了吗？',
        'Whether you\'re just starting to explore your options or ready to dive into the application process, we\'re here to help. Reach out to us and let\'s discuss how ivyBRIDGE can support your academic and professional goals.': '无论您刚刚开始探索选择还是准备深入申请过程，我们都在这里帮助您。联系我们，让我们讨论 ivyBRIDGE 如何支持您的学术和职业目标。',
        'Get in Touch': '联系我们',
        
        // Hero section
        'Your Bridge to Academic Excellence': 'Your Bridge to Academic Excellence',
        'Holistic advising for college applications and pre-professional programs. We understand your unique journey and guide you to success.': 'Holistic advising for college applications and pre-professional programs. We understand your unique journey and guide you to success.',
        'Explore Services': 'Explore Services',
        'Get Started': 'Get Started',
        
        // Features section
        'Why Choose ivyBRIDGE?': 'Why Choose ivyBRIDGE?',
        'Holistic Approach': 'Holistic Approach',
        'We consider your complete background, goals, and challenges to create a personalized strategy.': 'We consider your complete background, goals, and challenges to create a personalized strategy.',
        'Proven Results': 'Proven Results',
        'Our students consistently gain admission to top-tier universities and professional programs.': 'Our students consistently gain admission to top-tier universities and professional programs.',
        'Expert Mentors': 'Expert Mentors',
        'Learn from professionals who have successfully navigated the same path you\'re on.': 'Learn from professionals who have successfully navigated the same path you\'re on.',
        
        // CTA section
        'Ready to Start Your Journey?': 'Ready to Start Your Journey?',
        'Join hundreds of successful students who have achieved their academic dreams with ivyBRIDGE.': 'Join hundreds of successful students who have achieved their academic dreams with ivyBRIDGE.',
        'Schedule Your Consultation': 'Schedule Your Consultation',
        
        // Testimonials
        'Success Stories': 'Success Stories',
        'Read More': 'Read More',
        'Show Less': 'Show Less',
        'Questbridge Duke Recipient': 'Questbridge Duke Recipient',
        'Questbridge Yale Recipient': 'Questbridge Yale Recipient',
        'Cornell University': 'Cornell University',
        'University of Michigan': 'University of Michigan',
        
        // Contact form
        'Contact Us': 'Contact Us',
        'Ready to start your journey? Fill out the form below and our team will get in touch with you soon.': 'Ready to start your journey? Fill out the form below and our team will get in touch with you soon.',
        'Full Name *': 'Full Name *',
        'Email Address *': 'Email Address *',
        'Phone Number': 'Phone Number',
        'Service of Interest': 'Service of Interest',
        'Select a service': 'Select a service',
        'college-advising': 'College Advising',
        'pre-med-advising': 'Pre-Med Advising',
        'pre-dental-advising': 'Pre-Dental Advising',
        'not-sure': 'Not sure yet',
        'Message *': 'Message *',
        'Tell us about your goals and how we can help you...': 'Tell us about your goals and how we can help you...',
        'Send Message': 'Send Message',
        'Sending...': 'Sending...',
        'Error!': 'Error!',
        'Message Sent Successfully!': 'Message Sent Successfully!',
        'Thank you for reaching out to ivyBRIDGE. We\'ve received your message and will get back to you within 24 hours.': 'Thank you for reaching out to ivyBRIDGE. We\'ve received your message and will get back to you within 24 hours.',
        'Send Another Message': 'Send Another Message',
        
        // Contact methods
        'Email': 'Email',
        'We typically respond within 24 hours': 'We typically respond within 24 hours',
        'Instagram': 'Instagram',
        'Follow us for updates and insights': 'Follow us for updates and insights',
        'WeChat': 'WeChat',
        'Add us on WeChat for quick support': 'Add us on WeChat for quick support',
        
        // Footer
        'Your bridge to academic excellence and professional success.': 'Your bridge to academic excellence and professional success.',
        'Quick Links': 'Quick Links',
        'About Us': 'About Us',
        'All rights reserved.': 'All rights reserved.',
        
        // Mentor titles and credentials
        'Founder - College & Pre-Dental Advising Specialist': 'Founder - College & Pre-Dental Advising Specialist',
        'B.A., Cornell University, 2022 | D.M.D. Candidate, Harvard University': 'B.A., Cornell University, 2022 | D.M.D. Candidate, Harvard University',
        'Pre-Med and Pre-College Mentor': 'Pre-Med and Pre-College Mentor',
        'B.A. in Biology and Computer Science from Columbia University, 2022 | M.D. Candidate, Harvard University': 'B.A. in Biology and Computer Science from Columbia University, 2022 | M.D. Candidate, Harvard University',
        'Pre-Dental Mentor and Personal Statement Specialist': 'Pre-Dental Mentor and Personal Statement Specialist',
        'BPH, University of Florida, 2023 | D.M.D. Candidate, Harvard University': 'BPH, University of Florida, 2023 | D.M.D. Candidate, Harvard University',
        'Medical School and College Consulting Specialist': 'Medical School and College Consulting Specialist',
        'B.A. English & B.S. Molecular, Cellular, Developmental Biology, Yale University, 2024 | M.D. Candidate, Harvard Medical School': 'B.A. English & B.S. Molecular, Cellular, Developmental Biology, Yale University, 2024 | M.D. Candidate, Harvard Medical School',
        'Pre-Dental Advising and DAT Specialist': 'Pre-Dental Advising and DAT Specialist',
        'BS in Biological Sciences, Cornell University 2021 | DMD Candidate, Harvard School of Dental Medicine 2026': 'BS in Biological Sciences, Cornell University 2021 | DMD Candidate, Harvard School of Dental Medicine 2026',
        
        // Testimonials
        'Student Testimonials:': 'Student Testimonials:',
        '"As a scared first-year at Columbia University, I was very fortunate to have Emma assigned as my mentor through the Columbia Mentoring Initiative. Though she was only tasked to work with me for the year, she has since managed to stay an important presence in my life. Over the past four years, Emma has helped me find clarity on my professional path, make crucial academic decisions, and reach important personal realizations. During the final two years of my undergraduate career, I served as the co-chair of the Columbia Mentoring Initiative, keeping at heart everything that Emma first passed down to me. If you have a chance to work with Emma, jump at the opportunity—you won\'t regret it."': '"As a scared first-year at Columbia University, I was very fortunate to have Emma assigned as my mentor through the Columbia Mentoring Initiative. Though she was only tasked to work with me for the year, she has since managed to stay an important presence in my life. Over the past four years, Emma has helped me find clarity on my professional path, make crucial academic decisions, and reach important personal realizations. During the final two years of my undergraduate career, I served as the co-chair of the Columbia Mentoring Initiative, keeping at heart everything that Emma first passed down to me. If you have a chance to work with Emma, jump at the opportunity—you won\'t regret it."',
        '— Alan Chen, Senior at Columbia University': '— Alan Chen, Senior at Columbia University',
        
        // Mentor expanded content - English versions
        'She specializes in guiding students through the complex college and medical school application process—from developing standout personal statements to crafting compelling resumes.': 'She specializes in guiding students through the complex college and medical school application process—from developing standout personal statements to crafting compelling resumes.',
        'Emma has worked extensively with high school and college students, tutoring AP Calculus, AP Biology, SAT/ACT math, as well as college-level calculus, biology, and organic chemistry. She has also mentored pre-med and pre-health students, particularly those from underrepresented backgrounds, offering individualized support on coursework, research involvement, and application strategy. Her insights into the admissions process are grounded not only in personal experience, but also in her role as a former alumni interviewer for Columbia University.': 'Emma has worked extensively with high school and college students, tutoring AP Calculus, AP Biology, SAT/ACT math, as well as college-level calculus, biology, and organic chemistry. She has also mentored pre-med and pre-health students, particularly those from underrepresented backgrounds, offering individualized support on coursework, research involvement, and application strategy. Her insights into the admissions process are grounded not only in personal experience, but also in her role as a former alumni interviewer for Columbia University.',
        'In addition to her work with students, Emma has over eight years of research experience. She began her academic journey investigating neurodegenerative disease and spatial navigation using cell and mouse models, and later shifted her focus to health policy, poverty, and social inequality. At Columbia, Emma was a researcher at The Center on Poverty and Social Policy, contributing to projects published in top journals including Nature Human Behaviour and The Lancet Regional Health. Before medical school, she completed a two-year health economics research fellowship at Harvard University. Since being in medical school, Emma has conducted research at the intersection of cardiology, women\'s health, and health disparities.': 'In addition to her work with students, Emma has over eight years of research experience. She began her academic journey investigating neurodegenerative disease and spatial navigation using cell and mouse models, and later shifted her focus to health policy, poverty, and social inequality. At Columbia, Emma was a researcher at The Center on Poverty and Social Policy, contributing to projects published in top journals including Nature Human Behaviour and The Lancet Regional Health. Before medical school, she completed a two-year health economics research fellowship at Harvard University. Since being in medical school, Emma has conducted research at the intersection of cardiology, women\'s health, and health disparities.',
        'Outside of academics, Emma is an avid cyclist and enjoys singing, painting, and spending time with friends. She is deeply passionate about social advocacy, mentorship, and empowering students to reach their goals with confidence.': 'Outside of academics, Emma is an avid cyclist and enjoys singing, painting, and spending time with friends. She is deeply passionate about social advocacy, mentorship, and empowering students to reach their goals with confidence.',
        
        'With several years of experience in tutoring, advising, and mentorship, Ryan brings a deep understanding of how to help you tell your story with clarity and confidence. He has worked closely with students across academic levels, supporting everything from essay structure to goal-setting, always with a focus on helping you find your voice. His background in one-on-one mentorship has taught him the importance of thoughtful, personalized guidance, especially when it comes to high-stakes writing like personal statements.': 'With several years of experience in tutoring, advising, and mentorship, Ryan brings a deep understanding of how to help you tell your story with clarity and confidence. He has worked closely with students across academic levels, supporting everything from essay structure to goal-setting, always with a focus on helping you find your voice. His background in one-on-one mentorship has taught him the importance of thoughtful, personalized guidance, especially when it comes to high-stakes writing like personal statements.',
        'Through his work, Ryan has reviewed countless drafts, prepared applicants for interviews, and helped them articulate their passions in compelling ways. Whether you\'re applying to dental or medical school, he\'s here to help you turn your experiences into a powerful and authentic narrative.': 'Through his work, Ryan has reviewed countless drafts, prepared applicants for interviews, and helped them articulate their passions in compelling ways. Whether you\'re applying to dental or medical school, he\'s here to help you turn your experiences into a powerful and authentic narrative.',
        'In addition to his mentorship work, Ryan has several years of experience tutoring organic chemistry and biochemistry as a teaching assistant, where he developed a strong ability to explain complex concepts clearly and effectively. He has also conducted research in dental public health, further strengthening his understanding of scientific communication and healthcare-related topics.': 'In addition to his mentorship work, Ryan has several years of experience tutoring organic chemistry and biochemistry as a teaching assistant, where he developed a strong ability to explain complex concepts clearly and effectively. He has also conducted research in dental public health, further strengthening his understanding of scientific communication and healthcare-related topics.',
        'Outside of academics, Ryan values activities that support both mental and physical well-being. He enjoys working out regularly as a way to stay grounded and maintain a strong mind-body connection. In his downtime, he finds creativity and relaxation in the kitchen, whether he\'s experimenting with new recipes or baking old favorites. A longtime music enthusiast, Ryan has also recently begun expanding his vinyl collection, enjoying the tactile and immersive experience of listening to records.': 'Outside of academics, Ryan values activities that support both mental and physical well-being. He enjoys working out regularly as a way to stay grounded and maintain a strong mind-body connection. In his downtime, he finds creativity and relaxation in the kitchen, whether he\'s experimenting with new recipes or baking old favorites. A longtime music enthusiast, Ryan has also recently begun expanding his vinyl collection, enjoying the tactile and immersive experience of listening to records.',
        
        '"Ryan\'s support during my medical school application process was invaluable. He provided thoughtful insight and helped me turn scattered thoughts into a cohesive and impactful personal statement. If it weren\'t for Ryan, I would\'ve given up, he was always encouraging and made me feel confident in the application I submitted. I highly recommend Ryan to anyone looking for guidance during the application process!"': '"Ryan\'s support during my medical school application process was invaluable. He provided thoughtful insight and helped me turn scattered thoughts into a cohesive and impactful personal statement. If it weren\'t for Ryan, I would\'ve given up, he was always encouraging and made me feel confident in the application I submitted. I highly recommend Ryan to anyone looking for guidance during the application process!"',
        '— K (current Med applicant)': '— K (current Med applicant)',
        
        'Since 2020, Sophia has mentored high school, undergraduate, and pre-medical students through the college and medical school admissions process (including SAT and MCAT tutoring), offering guidance on application strategy, essay writing, and interview preparation. For nearly two years, Sophia has worked with applicants to edit and refine medical school personal statements and secondary essays.': 'Since 2020, Sophia has mentored high school, undergraduate, and pre-medical students through the college and medical school admissions process (including SAT and MCAT tutoring), offering guidance on application strategy, essay writing, and interview preparation. For nearly two years, Sophia has worked with applicants to edit and refine medical school personal statements and secondary essays.',
        'In addition to mentoring, Sophia has extensive research and writing experience in both academic and clinical contexts. She has published peer-reviewed work in medical education, immunobiology, and oncology, and her writing has appeared in NPR, Cambridge Press, and SurvivorNet. She serves as an editor for Intima: A Journal of Narrative Medicine, a national medical humanities journal, and is the recipient of Yale\'s John Hersey Prize for moral and social engagement through writing.': 'In addition to mentoring, Sophia has extensive research and writing experience in both academic and clinical contexts. She has published peer-reviewed work in medical education, immunobiology, and oncology, and her writing has appeared in NPR, Cambridge Press, and SurvivorNet. She serves as an editor for Intima: A Journal of Narrative Medicine, a national medical humanities journal, and is the recipient of Yale\'s John Hersey Prize for moral and social engagement through writing.',
        'Outside of academics, Sophia enjoys pottery, running, reading, and playing volleyball.': 'Outside of academics, Sophia enjoys pottery, running, reading, and playing volleyball.',
        
        // Mentor short bios - English versions
        'Anna earned her B.A. in Biology from Cornell University and is currently pursuing her Doctor of Dental Medicine (D.M.D.) degree at Harvard School of Dental Medicine. Since 2021, she has worked closely with high school students to help them prepare for and navigate the college application process.': 'Anna earned her B.A. in Biology from Cornell University and is currently pursuing her Doctor of Dental Medicine (D.M.D.) degree at Harvard School of Dental Medicine. Since 2021, she has worked closely with high school students to help them prepare for and navigate the college application process.',
        'Robert earned his BS in Biological Sciences from Cornell University and is currently pursuing his DMD at the Harvard School of Dental Medicine. Since 2020, he has worked with high school and undergraduate pre-dental students to help them navigate the dental school admissions process with confidence, strategy, and a clear sense of purpose.': 'Robert earned his BS in Biological Sciences from Cornell University and is currently pursuing his DMD at the Harvard School of Dental Medicine. Since 2020, he has worked with high school and undergraduate pre-dental students to help them navigate the dental school admissions process with confidence, strategy, and a clear sense of purpose.',
        'Emma Lee earned her Bachelor of Arts from Columbia University and is currently pursuing her medical degree at Harvard Medical School. With over a decade of tutoring and mentorship experience, Emma has helped students of all ages succeed in subjects like mathematics, biology, chemistry, and on standardized exams including the SAT and ACT.': 'Emma Lee earned her Bachelor of Arts from Columbia University and is currently pursuing her medical degree at Harvard Medical School. With over a decade of tutoring and mentorship experience, Emma has helped students of all ages succeed in subjects like mathematics, biology, chemistry, and on standardized exams including the SAT and ACT.',
        'Ryan earned a bachelor in public health from the University of Florida and is currently a second year dental student at HSDM. Beginning in undergrad, he has worked with pre-health students to strengthen their application.': 'Ryan earned a bachelor in public health from the University of Florida and is currently a second year dental student at HSDM. Beginning in undergrad, he has worked with pre-health students to strengthen their application.',
        'Sophia Li is a first-year medical student at Harvard Medical School who loves helping students find their voice and share their story. She graduated from Yale University in 2024 with a double major in English and Molecular Biology, where she developed a passion for using storytelling to explore the illness experience and human connection.': 'Sophia Li is a first-year medical student at Harvard Medical School who loves helping students find their voice and share their story. She graduated from Yale University in 2024 with a double major in English and Molecular Biology, where she developed a passion for using storytelling to explore the illness experience and human connection.',
        
        // Mentor expanded content - English versions
        'During the early preparation phase (freshman to junior year), Anna supports students in building strong, well-rounded applications—guiding them in securing leadership roles, participating in impactful extracurriculars, and applying to prestigious STEM summer programs such as NYU ARISE, Columbia HK Maker Lab, and the University of Michigan\'s STAMPS Design Program.': 'During the early preparation phase (freshman to junior year), Anna supports students in building strong, well-rounded applications—guiding them in securing leadership roles, participating in impactful extracurriculars, and applying to prestigious STEM summer programs such as NYU ARISE, Columbia HK Maker Lab, and the University of Michigan\'s STAMPS Design Program.',
        'When it\'s time to apply, she provides individualized support on all aspects of the college application, including personal statements, supplemental essays, activity descriptions, letters of recommendation, and portfolio development. Her students have gone on to receive full-ride scholarships through QuestBridge and admissions to top-tier universities such as Yale, Duke, Cornell, University of Michigan, and NYU.': 'When it\'s time to apply, she provides individualized support on all aspects of the college application, including personal statements, supplemental essays, activity descriptions, letters of recommendation, and portfolio development. Her students have gone on to receive full-ride scholarships through QuestBridge and admissions to top-tier universities such as Yale, Duke, Cornell, University of Michigan, and NYU.',
        'In addition to her mentorship work, Anna has over four years of wet lab research experience and multiple publications in high-impact basic science journals.': 'In addition to her mentorship work, Anna has over four years of wet lab research experience and multiple publications in high-impact basic science journals.',
        'In her free time, you can find Anna running along the Charles River, working out at the gym, experimenting with new recipes, or exploring Boston\'s restaurants and cafés.': 'In her free time, you can find Anna running along the Charles River, working out at the gym, experimenting with new recipes, or exploring Boston\'s restaurants and cafés.',
        
        'At Cornell, Robert served as Head TA for Biochemistry and General Physics, where he mentored students one-on-one and led course-wide restructuring efforts during the COVID-19 pandemic. He has since tutored DAT students across academic levels and worked as an academic consultant for two national admissions consulting firms, helping students improve scores and craft compelling applications. At Harvard, he continues to advise peers as a Peer Advising Liaison and plays a leadership role in several student organizations.': 'At Cornell, Robert served as Head TA for Biochemistry and General Physics, where he mentored students one-on-one and led course-wide restructuring efforts during the COVID-19 pandemic. He has since tutored DAT students across academic levels and worked as an academic consultant for two national admissions consulting firms, helping students improve scores and craft compelling applications. At Harvard, he continues to advise peers as a Peer Advising Liaison and plays a leadership role in several student organizations.',
        'In addition to mentoring, Robert has extensive research experience in both academic and clinical settings. He has published peer-reviewed work in cancer immunology and cardiovascular pathology and currently conducts neuroimmune research on pulpal inflammation at HSDM and HMS. His work has been presented at national conferences including AAE and AADOCR.': 'In addition to mentoring, Robert has extensive research experience in both academic and clinical settings. He has published peer-reviewed work in cancer immunology and cardiovascular pathology and currently conducts neuroimmune research on pulpal inflammation at HSDM and HMS. His work has been presented at national conferences including AAE and AADOCR.',
        'Outside of academics, Robert enjoys sailing and motorsport.': 'Outside of academics, Robert enjoys sailing and motorsport.',
        
        // Mentor matching section - English versions
        'Find Your Perfect Mentor Match': 'Find Your Perfect Mentor Match',
        'We carefully match each student with a mentor who best aligns with their academic goals, background, and personality. Our matching process considers your specific needs and preferences to ensure the most effective mentoring relationship.': 'We carefully match each student with a mentor who best aligns with their academic goals, background, and personality. Our matching process considers your specific needs and preferences to ensure the most effective mentoring relationship.',
        'Comprehensive assessment to understand your needs': 'Comprehensive assessment to understand your needs',
        'Personalized mentor matching based on your profile': 'Personalized mentor matching based on your profile',
        'Initial consultation to ensure compatibility': 'Initial consultation to ensure compatibility',
        'Flexibility to change mentors if needed': 'Flexibility to change mentors if needed',
        
        // Mentor benefits section - English versions
        'Why Work with Our Mentors?': 'Why Work with Our Mentors?',
        'Insider Knowledge': 'Insider Knowledge',
        'Our mentors have firsthand experience with the application processes and can provide insights that you won\'t find in guidebooks.': 'Our mentors have firsthand experience with the application processes and can provide insights that you won\'t find in guidebooks.',
        'Proven Track Record': 'Proven Track Record',
        'With high acceptance rates and hundreds of successful students, our mentors have demonstrated their ability to guide students to success.': 'With high acceptance rates and hundreds of successful students, our mentors have demonstrated their ability to guide students to success.',
        'Personalized Approach': 'Personalized Approach',
        'Each mentor takes a personalized approach, understanding your unique background and tailoring their guidance to your specific needs.': 'Each mentor takes a personalized approach, understanding your unique background and tailoring their guidance to your specific needs.',
        'Ongoing Support': 'Ongoing Support',
        'Our mentors provide continuous support throughout your application journey, from initial planning to final decisions.': 'Our mentors provide continuous support throughout your application journey, from initial planning to final decisions.',
        
        // Mentor page CTA section - English versions
        'Ready to Connect with Your Mentor?': 'Ready to Connect with Your Mentor?',
        'Start your journey with expert guidance from professionals who have been in your shoes.': 'Start your journey with expert guidance from professionals who have been in your shoes.',
        'Schedule Your Consultation': 'Schedule Your Consultation',
        
        // Resources page CTA section - English versions
        'Need Personalized Guidance?': 'Need Personalized Guidance?',
        'While our free resources are valuable, personalized guidance from our expert mentors can make all the difference in your application success.': 'While our free resources are valuable, personalized guidance from our expert mentors can make all the difference in your application success.',
        'Schedule a Consultation': 'Schedule a Consultation',
        
        // Contact page
        'Contact Us': 'Contact Us',
        
        // Free Initial Consultation section
        'Free Initial Consultation': 'Free Initial Consultation',
        'We offer a complimentary 30-minute consultation to discuss your goals and how we can help you achieve them. This is a no-obligation session where we\'ll:': 'We offer a complimentary 30-minute consultation to discuss your goals and how we can help you achieve them. This is a no-obligation session where we\'ll:',
        'Discuss your academic and career goals': 'Discuss your academic and career goals',
        'Assess your current profile and timeline': 'Assess your current profile and timeline',
        'Explain our services and approach': 'Explain our services and approach',
        'Answer any questions you may have': 'Answer any questions you may have',
        'Schedule Your Free Consultation': 'Schedule Your Free Consultation',
        
        // Contact page additional items
        'Get in touch to start your academic journey with ivyBRIDGE': 'Get in touch to start your academic journey with ivyBRIDGE',
        'Ready to Begin Your Journey?': 'Ready to Begin Your Journey?',
        'Whether you\'re just starting to explore your options or ready to dive into the application process, we\'re here to help. Reach out to us and let\'s discuss how ivyBRIDGE can support your academic and professional goals.': 'Whether you\'re just starting to explore your options or ready to dive into the application process, we\'re here to help. Reach out to us and let\'s discuss how ivyBRIDGE can support your academic and professional goals.',
        'Get in Touch': 'Get in Touch',
        'Send Us a Message': 'Send Us a Message',
        'Full Name *': 'Full Name *',
        'Email Address *': 'Email Address *',
        'Phone Number': 'Phone Number',
        'Service of Interest': 'Service of Interest',
        'Select a service': 'Select a service',
        'college-advising': 'College Advising',
        'pre-med-advising': 'Pre-Med Advising',
        'pre-dental-advising': 'Pre-Dental Advising',
        'not-sure': 'Not sure yet',
        'Message *': 'Message *',
        'Tell us about your goals and how we can help you...': 'Tell us about your goals and how we can help you...',
        'Send Message': 'Send Message',
        'Message Sent Successfully!': 'Message Sent Successfully!',
        'Thank you for reaching out to ivyBRIDGE. We\'ve received your message and will get back to you within 24 hours.': 'Thank you for reaching out to ivyBRIDGE. We\'ve received your message and will get back to you within 24 hours.',
        'Send Another Message': 'Send Another Message',
        
        // FAQ section
        'If I do not use all the hours, do I qualify for a refund?': 'If I do not use all the hours, do I qualify for a refund?',
        'Any unused tutoring hours from a purchased package can be rolled over and applied toward another service (e.g., switching from DAT to interview prep)': 'Any unused tutoring hours from a purchased package can be rolled over and applied toward another service (e.g., switching from DAT to interview prep)',
        
        // Footer content
        'Your bridge to academic excellence and professional success.': 'Your bridge to academic excellence and professional success.',
        'Quick Links': 'Quick Links',
        'About Us': 'About Us',
        'Contact': 'Contact',
        'All rights reserved.': 'All rights reserved.'
    },
    zh: {
        // Navigation
        'Home': '首页',
        'About': '关于我们',
        'Services': '服务',
        'College Advising': '大学咨询',
        'Pre-Med Advising': '医学预科指导服务',
        'Pre-Dental Advising': '牙科预科咨询',
        'Mentors': '导师',
        'Resources': '资源',
        'Contact': '联系我们',
        
        // About page
        'About ivyBRIDGE': '关于 ivyBRIDGE',
        'Ivy League and Top 25 schools academic admissions consulting': '常春藤和前二十五名的大学',
        'Discover our mission and holistic approach to academic advising': '了解我们全面的学术咨询方法',
        'Our Holistic Advising Approach': '我们全方位的升学顾问服务',
        'Unlike traditional tutoring and college advising services, ivyBRIDGE takes a holistic view of each student\'s unique background, goals, and challenges. We believe that every student is more than just test scores and grades—they are individuals with distinct aspirations, experiences, and potential.': '与传统的课外辅导和大学申请咨询服务不同，艾桥咨询（ivyBRIDGE）注重全面审视每位学生独特的背景、目标与挑战。我们坚信，每个学生都不应被简化为分数与成绩——他们是拥有独特抱负、经历和潜力的个体。',
        'Before beginning their journey with us, every student completes a detailed intake form, allowing us to fully understand their needs—whether related to college applications or medical/dental school admissions. This comprehensive assessment helps us create a personalized roadmap for success.': '在开始服务前，每位学生需完成详尽的入学评估表，让我们能充分理解其在大学申请或医学/牙医学院申请中的个性化需求。这份综合评估将帮助我们量身定制专属的卓越成长路线图。',
        
        // About page additional content
        'Our Philosophy': '我们的理念',
        'At IvyBridge, we believe in empowering students by fostering deep, personal mentorships and offering holistic support. Our goal is to meet students where they are—academically, personally, and financially—and help them develop the skills and confidence to thrive in higher education and beyond.': '在艾桥（IvyBridge），我们致力于通过建立深厚的个性化导师制度与提供全方位支持，真正赋能每一位学生。我们的宗旨是：立足学生的学术基础、个人境遇与经济条件，帮助他们培养决胜高等教育及未来发展的能力与自信',
        'Our Mission': '我们的使命',
        'To bridge the gap between students\' potential and their academic dreams by providing personalized, comprehensive guidance that considers the whole person—not just their academic profile.': '通过提供兼顾学生整体发展（而不仅是学术表现）的个性化全面指导，架起学生潜能与学术梦想之间的桥梁。',
        'Our Vision': '我们的愿景',
        'To become the leading holistic advising service that empowers students to discover their authentic selves while achieving their highest academic and professional aspirations.': '成为领先的全方位咨询服务机构，助力学生在实现最高学术与职业理想的同时，发现真实的自我。',
        'How Our Holistic Approach Works': '我们的全面方法如何运作',
        'Comprehensive Assessment': '全方位入学评估',
        'We begin with an in-depth intake process that explores your academic history, extracurricular activities, personal interests, career goals, and unique challenges.': '我们通过深度的入学访谈流程，全面了解学生的学术背景、课外活动、个人兴趣、职业目标及特殊挑战。',
        'Personalized Strategy': '个性化战略规划',
        'Based on your assessment, we develop a customized plan that addresses your specific needs and leverages your unique strengths and experiences.': '基于评估结果，我们将制定量身定制的方案，针对您的特定需求，并充分发挥您的独特优势与经历。',
        'Ongoing Support': '全程持续支持',
        'Throughout your journey, we provide continuous guidance, mentorship, and support, adapting our approach as your goals and circumstances evolve.': '在您的整个征程中，我们将提供持续的指导、导师关怀与支持，并根据您的目标与环境变化动态调整策略',
        'Success Achievement': '成就圆满实现',
        'We celebrate your achievements and continue to support you as you transition to your chosen academic or professional path.': '我们与您共庆每项成就，并在您迈向选定学术或职业道路时持续提供支持。',
        'Meet Our Founder': '认识我们的创始人',
        'Anna - Founder & CEO': 'Anna - 创始人',
        'First-Generation College Student & Harvard Dental Student': '第一代大学生 & 哈佛牙医学院在读',
        'Anna is a first-generation college student who graduated from Cornell University in 2022 with a degree in Biology and is now attending the Harvard School of Dental Medicine. Her parents immigrated from China as teenagers and ran a small family restaurant, where Anna worked during her childhood. At the time, she imagined herself taking over the family business and never envisioned pursuing a path in higher education or dentistry.': 'Anna是家族首位大学生，2022年毕业于康奈尔大学生物学专业，现就读于哈佛大学牙医学院。她的父母少年时期从中国移民而来，经营家庭餐馆，Anna的童年就在餐馆帮忙中度过。彼时的她以为自己会继承家业，从未设想会踏上高等教育与牙医职业的道路。',
        'However, with the guidance of mentors she met in high school and college, Anna\'s aspirations and confidence grew. Navigating the college application process on her own as a first-generation student, she experienced feelings of uncertainty and doubt. She was fortunate to connect with a student from NYU through a free online advising platform who reviewed her essays and answered her many questions. That mentorship had a profound impact on her future.': '然而在中学和大学期间遇到的导师指引下，Anna逐渐拓展了视野与信心。作为第一代大学生，她独自摸索大学申请流程时曾充满迷茫与自我怀疑——幸运的是，通过免费在线咨询平台，她结识了纽约大学的学生顾问。对方不仅帮她修改文书，更耐心解答所有疑问，这段 mentorship 经历彻底改变了她的人生轨迹。',
        'Motivated by that experience, Anna began working as a tutor and college advisor during her sophomore year at Cornell. She focused on helping other first-generation students gain admission into prestigious programs and universities, including Columbia\'s HK Maker Lab and NYU\'s ARISE program. Her mentees have gone on to receive admissions offers from top schools such as Yale, Duke, Cornell, and the University of Michigan, with two of her students securing full scholarships to Yale and Duke through QuestBridge.': '受此启发，Anna在康奈尔大二时便开始担任家教和升学顾问，专注帮助其他第一代学生进入顶尖学府项目：包括哥伦比亚大学HK Maker实验室、纽约大学ARISE项目等。她指导的学生陆续获得耶鲁、杜克、康奈尔、密歇根大学等录取，其中两人更通过QuestBridge项目获得耶鲁与杜克全额奖学金。',
        'Now, as a dental student who has successfully navigated the dental school admissions process—earning acceptances to top programs including Harvard, Columbia, Penn (with a $200K merit scholarship), and Michigan—Anna is expanding her mission. Alongside peers from top dental and medical schools, she is committed to supporting the next generation of pre-dental and pre-med students through mentorship, application coaching, and academic guidance.': '如今，作为成功斩获哈佛、哥伦比亚、宾大（获20万美元卓越奖学金）、密歇根大学等顶级牙医学院录取的过来人，Anna正携手牙医与医学领域的顶尖院校同伴，致力于通过导师指导、申请教练和学术支持，助力新一代牙医/医学预科生实现梦想。',
        
        // Services page additional content
        'Specialized guidance for students preparing for medical school applications, including MCAT preparation and clinical experience planning.': '为准备医学院申请的学生提供专业指导，包括 MCAT 准备和临床经验规划。',
        'Medical school application strategy': '医学院申请策略',
        'MCAT preparation planning': 'MCAT 准备规划',
        'Clinical and research experience guidance': '临床和研究经验指导',
        'Personal statement development': '个人陈述撰写',
        'Secondary application support': '二次申请支持',
        'Interview preparation': '面试准备',
        'Letters of recommendation strategy': '推荐信策略',
        'Medical school-specific guidance': '医学院专业指导',
        'MCAT and application timeline': 'MCAT 和申请时间表',
        'Clinical experience planning': '临床经验规划',
        'Comprehensive support for students pursuing dental school, including DAT preparation and dental experience planning.': '为追求牙科学校的学生提供全面支持，包括 DAT 准备和牙科经验规划。',
        'Dental school application strategy': '牙科学校申请策略',
        'DAT preparation planning': 'DAT 准备规划',
        'Dental shadowing and experience guidance': '牙科见习和经验指导',
        'Dental school-specific guidance': '牙科学校专业指导',
        'DAT and application timeline': 'DAT 和申请时间表',
        'Dental experience planning': '牙科经验规划',
        'Our Service Process': '我们的服务流程',
        'Initial Consultation': '初步咨询',
        'We begin with a comprehensive assessment to understand your goals, background, and specific needs.': '我们从全面评估开始，了解您的目标、背景和特定需求。',
        'Customized Plan': '定制计划',
        'Based on your assessment, we create a personalized roadmap tailored to your academic and career objectives.': '基于您的评估，我们制定一个针对您学术和职业目标的个性化路线图。',
        'Mentor Matching': '导师匹配',
        'We connect you with experienced mentors who have successfully navigated the same path you\'re pursuing.': '我们将您与成功走过相同道路的经验丰富的导师联系起来。',
        'Implementation & Support': '实施与支持',
        'Throughout your journey, we provide ongoing guidance, feedback, and support to ensure your success.': '在您的整个旅程中，我们提供持续的指导、反馈和支持，确保您的成功。',
        'Ready to Start Your Academic Journey?': '准备开始您的学术之旅了吗？',
        'Choose the service that best fits your needs and let us guide you to success.': '选择最适合您需求的服务，让我们指导您走向成功。',
        'Schedule Your Consultation': '安排您的咨询',
        
        // Resources page additional content
        'Free SAT Tests': '免费 SAT 考试',
        'Access to free SAT practice tests and study materials to help prepare for college admissions.': '获取免费 SAT 练习考试和学习材料，帮助准备大学入学。',
        'Access Tests': '获取考试',
        'Free ACT Tests': '免费 ACT 考试',
        'Access to free ACT practice tests, sample questions, and study materials to help prepare for college admissions.': '获取免费 ACT 练习考试、样题和学习材料，帮助准备大学入学。',
        'College Personal Statement Guide': '大学个人陈述指南',
        'Comprehensive guide for writing compelling personal statements for college applications, including examples and strategies.': '撰写引人注目的大学申请个人陈述的综合指南，包括示例和策略。',
        'View Guide': '查看指南',
        'Dental School Resources': '牙科学校资源',
        'Personal Dental School Statement Examples': '牙科学校个人陈述示例',
        'A comprehensive collection of successful personal statements and dental school application essays for reference and inspiration.': '成功个人陈述和牙科学校申请论文的综合集合，供参考和启发。',
        'View Examples': '查看示例',
        'Dental School Personal Statement Guide': '牙科学校个人陈述指南',
        'Comprehensive guide for writing compelling personal statements for dental school applications, including tips and strategies.': '撰写引人注目的牙科学校申请个人陈述的综合指南，包括技巧和策略。',
        'Dental School Application Process Basics': '牙科学校申请流程基础',
        'Essential guide covering the fundamentals of the dental school application process, including timelines and requirements.': '涵盖牙科学校申请流程基础知识的必备指南，包括时间表和要求。',
        'Medical School Resources': '医学院资源',
        'Preparing for MCAT': '准备 MCAT',
        'Official AAMC resources and practice products to help you prepare for the MCAT exam, including study plans and practice tests.': '官方 AAMC 资源和练习产品，帮助您准备 MCAT 考试，包括学习计划和练习考试。',
        'View Resources': '查看资源',
        'Med School Application Process Basics': '医学院申请流程基础',
        'Essential guide covering the fundamentals of the medical school application process, including timelines and requirements.': '涵盖医学院申请流程基础知识的必备指南，包括时间表和要求。',
        'Recommended Reading Lists': '推荐阅读清单',
        'College Admissions': '大学入学',
        'Pre-Medical': '医学预科',
        'Pre-Dental': '牙科预科',
        
        // Contact page additional content
        'Frequently Asked Questions': '常见问题',
        'How much do your services cost?': '您的服务费用是多少？',
        'Our services range from $2,500 for essential packages to $8,000 for premium packages. We offer flexible payment plans and a free initial consultation to discuss your needs and budget.': '我们的服务范围从基本套餐的 2,500 美元到高级套餐的 8,000 美元。我们提供灵活的付款计划和免费初步咨询来讨论您的需求和预算。',
        'How long does the application process take?': '申请流程需要多长时间？',
        'The timeline varies depending on your goals and current stage. We recommend starting at least 12-18 months before your target application date for the best results.': '时间表根据您的目标和当前阶段而变化。我们建议在目标申请日期前至少 12-18 个月开始，以获得最佳结果。',
        'Do you work with international students?': '您是否与国际学生合作？',
        'Yes! We have experience working with international students and can help navigate the unique challenges of applying to U.S. institutions from abroad.': '是的！我们有与国际学生合作的经验，可以帮助应对从国外申请美国机构的独特挑战。',
        'What makes ivyBRIDGE different from other services?': '是什么让 ivyBRIDGE 与其他服务不同？',
        'Our holistic approach considers your complete profile, not just test scores. We provide personalized guidance, expert mentor matching, and ongoing support throughout your journey.': '我们的整体方法考虑您的完整档案，而不仅仅是考试成绩。我们提供个性化指导、专家导师匹配和整个旅程的持续支持。',
        'Can I change mentors if needed?': '如果需要，我可以更换导师吗？',
        'Absolutely! We want to ensure you have the best possible mentoring relationship. If you need to change mentors for any reason, we\'re happy to facilitate that transition.': '当然！我们希望确保您拥有最好的导师关系。如果您因任何原因需要更换导师，我们很乐意协助这种过渡。',
        'Do you offer refunds?': '您提供退款吗？',
        'We offer a satisfaction guarantee. If you\'re not completely satisfied with our services within the first 30 days, we\'ll work with you to address your concerns or provide a partial refund.': '我们提供满意度保证。如果您在前 30 天内对我们的服务不完全满意，我们将与您合作解决您的疑虑或提供部分退款。',
        
        // College advising page additional content
        '11th Grade: Leadership & Advanced Preparation': '11年级：领导力培养与进阶准备',
        'For students beginning their college advising journey in 11th grade, we start with a one-on-one consultation to identify target universities and clarify their intended field of study. We assist students in selecting or refining extracurricular activities that align with their academic interests and help them secure leadership positions within school clubs.': '对于从11年级开始升学指导的学生，我们通过一对一咨询确定目标院校与专业方向，协助筛选或优化课外活动，使其与学术兴趣匹配，并帮助在校内社团中获取领导职位。',
        'Our team provides support in preparing for and applying to executive board roles to demonstrate initiative and responsibility. We also recommend academic-year college-level coursework (e.g., Columbia Edge Program - taking introductory level courses such as General Chemistry I and Calculus I alongside undergraduates at the university), allowing students to gain exposure to college-level material and earn credits.': '我们团队支持学生竞选社团执行委员会职务，以展现主动性及责任感。同时推荐学年制大学课程（如哥伦比亚大学Edge项目——与本科生同步修读《通用化学I》《微积分I》等大学基础课程），让学生提前接触大学课程并获得学分。',
        'We emphasize the importance of community engagement and help students find service opportunities aligned with their interests. Whether it\'s teaching art or music to younger students or volunteering in a hospital, we help students identify meaningful experiences that enhance their personal narrative.': '我们强调社区参与的重要性，帮助学生寻找符合兴趣的服务机会：无论是向低龄学生教授艺术音乐，还是在医院担任志愿者，都能协助他们获得强化个人故事线的有意义经历。',
        'For the critical summer between junior and senior year, we guide students in applying to highly selective programs that provide valuable research, design, or pre-professional experience. Previous mentees have attended Columbia HK Maker Lab, NYU ARISE, UMich Stamps School of Art pre-college, and Cooper Union Summer STEM, completing projects such as research proposals, video games, and art portfolios.': '针对11升12年级的关键暑期，我们指导学生申请极具竞争力的项目，获取珍贵的研究、设计或职业预备经验。往届学员曾参与哥伦比亚大学HK Maker实验室、纽约大学ARISE项目、密歇根大学Stamps艺术学院预科、库珀联盟夏季STEM等项目，完成研究提案、电子游戏开发、艺术作品集等成果。',
        'SAT/ACT Preparation & Testing Strategy': 'SAT/ACT备考与考试策略',
        'SAT/ACT preparation is a key focus this year. We provide a diagnostic assessment and develop a timeline and study schedule tailored to the student\'s goals. During the fall semester of junior year, students will meet with their mentor bi-weekly to ensure consistent progress and adjust strategies as needed.': 'SAT/ACT备考是本年度重点。我们提供诊断测评，并根据学生目标制定时间线与学习计划。在11年级秋季学期，学生每两周与导师会晤以确保持续进步并及时调整策略。',
        'In the spring semester, meetings will increase to weekly check-ins for closer support leading up to their official test dates. Mentors will monitor score improvements, review practice exams, and provide strategies for time management and question breakdowns. For students struggling with specific topics, our SAT/ACT team offers live sessions covering complex concepts across math and verbal sections, including statistics, permutations, subject-verb agreement, and vocabulary enhancement.': '春季学期起，为临近官方考试日期提供更密集支持，会议频率增至每周一次。导师将跟踪分数提升、批改模拟试卷，并提供时间管理与题目解析策略。针对特定薄弱领域，SAT/ACT专项团队开设实时辅导课程，覆盖数学与语文部分的复杂概念（包括统计学、排列组合、主谓一致、词汇强化等）。',
        'Ready to Start Your College Journey?': '准备开始您的大学之旅了吗？',
        'Join hundreds of successful students who have achieved their college dreams with ivyBRIDGE guidance.': '加入数百名在 ivyBRIDGE 指导下实现大学梦想的成功学生。',
        'Schedule a Consultation': '安排咨询',
        
        // Services page
        'Our Services': '我们的服务',
        'Specialized Advising for Your Academic Journey': '为您的学术之旅提供专业咨询',
        'At ivyBRIDGE, we offer three core services designed to meet the unique needs of students pursuing different academic paths. Each service is delivered through our holistic approach, ensuring personalized guidance that considers your complete profile.': '在 ivyBRIDGE，我们提供三项核心服务，旨在满足追求不同学术道路的学生的独特需求。每项服务都通过我们的整体方法提供，确保考虑您完整档案的个性化指导。',
        'Comprehensive guidance for students applying to undergraduate programs at colleges and universities across the United States and internationally.': '为申请美国和世界各地大学本科课程的学生提供全面指导。',
        'What\'s Included:': '包括内容：',
        'College list development and research': '大学名单制定和研究',
        'Application strategy and timeline planning': '申请策略和时间线规划',
        'Personal statement and essay development': '个人陈述和论文撰写',
        'Extracurricular activity planning': '课外活动规划',
        'Interview preparation': '面试准备',
        'Financial aid and scholarship guidance': '经济援助和奖学金指导',
        'Application review and feedback': '申请审查和反馈',
        'Personalized college matching': '个性化大学匹配',
        'Holistic application review': '整体申请审查',
        'Ongoing support throughout the process': '整个过程中的持续支持',
        'Learn More': '了解更多',
        
        // Mentors page
        'Meet Our Mentors': '导师团队介绍',
        'Learn from professionals who have successfully navigated the same path you\'re pursuing': '向已成功走过您所追求之路的专业者学习',
        'Our mentors are accomplished professionals who have successfully navigated the challenging paths of college admissions, medical school, and dental school. They bring real-world experience, insider knowledge, and proven strategies to help you achieve your academic goals.': '我们的导师团队由成功闯过大学申请、医学院与牙医学院挑战的杰出专业人士组成。他们带来实战经验、内部知识与经过验证的策略，助您实现学术目标。',
        'Services Offered:': '服务项目：',
        'College Advising Packages': '大学申请规划方案',
        'College Advising Hourly Services': '大学申请计时服务',
        'Pre-Dental Advising Packages': '牙医预科指导方案',
        'Dental School Admissions Consulting/Application Hourly Support': '牙医学院申请咨询',
        'DAT Tutoring': 'DAT专项辅导',
        'Pre-Med Advising Packages': '医学预科指导方案',
        'Medical School Admissions Consulting/Application Hourly Support': '医学院申请咨询',
        'SAT Tutoring': 'SAT专项辅导',
        
        // Mentor-specific content
        'Anna earned her B.A. in Biology from Cornell University and is currently pursuing her Doctor of Dental Medicine (D.M.D.) degree at Harvard School of Dental Medicine. Since 2021, she has worked closely with high school students to help them prepare for and navigate the college application process.': 'Anna 获得康奈尔大学生物学专业文学士学位，现于哈佛大学牙医学院攻读牙科医学博士（D.M.D.）学位。自2021年起，她持续协助高中生规划大学申请流程并提供全程指导。',
        
        // Anna's expanded content
        'During the early preparation phase (freshman to junior year), Anna supports students in building strong, well-rounded applications—guiding them in securing leadership roles, participating in impactful extracurriculars, and applying to prestigious STEM summer programs such as NYU ARISE, Columbia HK Maker Lab, and the University of Michigan\'s STAMPS Design Program.': '在早期准备阶段（高一到高三），Anna 支持学生构建强有力的全面申请档案——指导他们获得领导职位、参与有影响力的课外活动，并申请知名 STEM 暑期项目，如 NYU ARISE、哥伦比亚 HK Maker Lab 和密歇根大学的 STAMPS 设计项目。',
        'When it\'s time to apply, she provides individualized support on all aspects of the college application, including personal statements, supplemental essays, activity descriptions, letters of recommendation, and portfolio development. Her students have gone on to receive full-ride scholarships through QuestBridge and admissions to top-tier universities such as Yale, Duke, Cornell, University of Michigan, and NYU.': '在申请阶段，她为大学申请的各个方面提供个性化支持，包括个人陈述、补充文书、活动描述、推荐信和作品集开发。她的学生通过 QuestBridge 获得了全额奖学金，并被耶鲁、杜克、康奈尔、密歇根大学和纽约大学等顶级大学录取。',
        'In addition to her mentorship work, Anna has over four years of wet lab research experience and multiple publications in high-impact basic science journals.': '除了导师工作外，Anna 还拥有超过四年的湿实验室研究经验，并在高影响因子基础科学期刊上发表多篇论文。',
        'In her free time, you can find Anna running along the Charles River, working out at the gym, experimenting with new recipes, or exploring Boston\'s restaurants and cafés.': '在业余时间，你可以看到 Anna 沿着查尔斯河跑步、在健身房锻炼、尝试新食谱或探索波士顿的餐厅和咖啡馆。',
        
        'Robert earned his BS in Biological Sciences from Cornell University and is currently pursuing his DMD at the Harvard School of Dental Medicine. Since 2020, he has worked with high school and undergraduate pre-dental students to help them navigate the dental school admissions process with confidence, strategy, and a clear sense of purpose.': 'Robert 获得康奈尔大学生物科学专业理学士学位，现于哈佛大学牙医学院攻读牙科医学博士（DMD）学位。自2020年起，他持续指导高中生与本科阶段的牙医预科生，以清晰的策略规划和目标感，助力他们自信应对牙医学院申请流程。',
        
        // Robert's expanded content
        'At Cornell, Robert served as Head TA for Biochemistry and General Physics, where he mentored students one-on-one and led course-wide restructuring efforts during the COVID-19 pandemic. He has since tutored DAT students across academic levels and worked as an academic consultant for two national admissions consulting firms, helping students improve scores and craft compelling applications. At Harvard, he continues to advise peers as a Peer Advising Liaison and plays a leadership role in several student organizations.': '在康奈尔大学，Robert 担任生物化学和普通物理的首席助教，一对一指导学生并在 COVID-19 疫情期间领导课程重组工作。此后，他为不同学术水平的 DAT 学生提供辅导，并为两家全国性申请咨询公司担任学术顾问，帮助学生提高分数并制作有说服力的申请。在哈佛，他继续作为同伴咨询联络员为同学提供建议，并在多个学生组织中担任领导角色。',
        'In addition to mentoring, Robert has extensive research experience in both academic and clinical settings. He has published peer-reviewed work in cancer immunology and cardiovascular pathology and currently conducts neuroimmune research on pulpal inflammation at HSDM and HMS. His work has been presented at national conferences including AAE and AADOCR.': '除了指导工作外，Robert 在学术和临床环境中都拥有丰富的研究经验。他发表了癌症免疫学和心血管病理学方面的同行评议论文，目前正在 HSDM 和 HMS 进行关于牙髓炎症的神经免疫研究。他的工作已在包括 AAE 和 AADOCR 在内的全国会议上发表。',
        'Outside of academics, Robert enjoys sailing and motorsport.': '在学术之外，Robert 喜欢帆船运动和赛车运动。',
        
        'Emma Lee earned her Bachelor of Arts from Columbia University and is currently pursuing her medical degree at Harvard Medical School. With over a decade of tutoring and mentorship experience, Emma has helped students of all ages succeed in subjects like mathematics, biology, chemistry, and on standardized exams including the SAT and ACT.': 'Emma 获得哥伦比亚大学生物学与计算机科学专业文学士学位，现于哈佛大学医学院攻读医学博士（M.D.）学位。拥有逾十年辅导与导师经验，她成功帮助各年龄段学生在数学、生物、化学等学科及SAT/ACT标准化考试中取得优异成绩。',
        
        // Emma's expanded content
        'She specializes in guiding students through the complex college and medical school application process—from developing standout personal statements to crafting compelling resumes.': '她专门指导学生完成复杂的大学和医学院申请流程——从撰写出色的个人陈述到制作有说服力的简历。',
        'Emma has worked extensively with high school and college students, tutoring AP Calculus, AP Biology, SAT/ACT math, as well as college-level calculus, biology, and organic chemistry. She has also mentored pre-med and pre-health students, particularly those from underrepresented backgrounds, offering individualized support on coursework, research involvement, and application strategy. Her insights into the admissions process are grounded not only in personal experience, but also in her role as a former alumni interviewer for Columbia University.': 'Emma 与高中生和大学生广泛合作，辅导 AP 微积分、AP 生物学、SAT/ACT 数学，以及大学水平的微积分、生物学和有机化学。她还指导医学预科和健康预科学生，特别是来自代表性不足背景的学生，在课程作业、研究参与和申请策略方面提供个性化支持。她对招生过程的洞察不仅基于个人经验，还基于她作为哥伦比亚大学前校友面试官的角色。',
        'In addition to her work with students, Emma has over eight years of research experience. She began her academic journey investigating neurodegenerative disease and spatial navigation using cell and mouse models, and later shifted her focus to health policy, poverty, and social inequality. At Columbia, Emma was a researcher at The Center on Poverty and Social Policy, contributing to projects published in top journals including Nature Human Behaviour and The Lancet Regional Health. Before medical school, she completed a two-year health economics research fellowship at Harvard University. Since being in medical school, Emma has conducted research at the intersection of cardiology, women\'s health, and health disparities.': '除了与学生合作外，Emma 拥有超过八年的研究经验。她开始了学术之旅，使用细胞和小鼠模型研究神经退行性疾病和空间导航，后来将重点转向健康政策、贫困和社会不平等。在哥伦比亚大学，Emma 是贫困与社会政策中心的研究员，为发表在顶级期刊上的项目做出贡献，包括《自然人类行为》和《柳叶刀区域健康》。在医学院之前，她在哈佛大学完成了为期两年的健康经济学研究奖学金。自进入医学院以来，Emma 一直在心脏病学、女性健康和健康差异的交叉领域进行研究。',
        'Outside of academics, Emma is an avid cyclist and enjoys singing, painting, and spending time with friends. She is deeply passionate about social advocacy, mentorship, and empowering students to reach their goals with confidence.': '在学术之外，Emma 是一位狂热的自行车爱好者，喜欢唱歌、绘画和与朋友共度时光。她对社会倡导、指导和帮助学生自信地实现目标充满热情。',
        
        'Ryan earned a bachelor in public health from the University of Florida and is currently a second year dental student at HSDM. Beginning in undergrad, he has worked with pre-health students to strengthen their application.': 'Ryan 得佛罗里达大学公共卫生学士学位，现为哈佛大学牙医学院（HSDM）二年级博士在读生。自本科阶段起，他便持续协助医学预科生强化申请资质，深度擅长个人陈述文书的战略构思与叙事优化。',
        
        // Ryan's expanded content
        'With several years of experience in tutoring, advising, and mentorship, Ryan brings a deep understanding of how to help you tell your story with clarity and confidence. He has worked closely with students across academic levels, supporting everything from essay structure to goal-setting, always with a focus on helping you find your voice. His background in one-on-one mentorship has taught him the importance of thoughtful, personalized guidance, especially when it comes to high-stakes writing like personal statements.': '凭借多年的辅导、咨询和指导经验，Ryan 对如何帮助您清晰自信地讲述自己的故事有着深刻的理解。他与不同学术水平的学生密切合作，支持从论文结构到目标设定的一切，始终专注于帮助您找到自己的声音。他的一对一指导背景教会了他深思熟虑、个性化指导的重要性，特别是在涉及个人陈述等高风险写作时。',
        'Through his work, Ryan has reviewed countless drafts, prepared applicants for interviews, and helped them articulate their passions in compelling ways. Whether you\'re applying to dental or medical school, he\'s here to help you turn your experiences into a powerful and authentic narrative.': '通过他的工作，Ryan 审查了无数草稿，为申请人准备面试，并帮助他们以引人注目的方式表达自己的热情。无论您申请牙科学校还是医学院，他都会帮助您将经历转化为强大而真实的叙述。',
        'In addition to his mentorship work, Ryan has several years of experience tutoring organic chemistry and biochemistry as a teaching assistant, where he developed a strong ability to explain complex concepts clearly and effectively. He has also conducted research in dental public health, further strengthening his understanding of scientific communication and healthcare-related topics.': '除了指导工作外，Ryan 作为助教在有机化学和生物化学方面拥有多年的辅导经验，在那里他培养了清晰有效地解释复杂概念的强大能力。他还进行了牙科公共卫生研究，进一步加强了他对科学传播和医疗保健相关主题的理解。',
        'Outside of academics, Ryan values activities that support both mental and physical well-being. He enjoys working out regularly as a way to stay grounded and maintain a strong mind-body connection. In his downtime, he finds creativity and relaxation in the kitchen, whether he\'s experimenting with new recipes or baking old favorites. A longtime music enthusiast, Ryan has also recently begun expanding his vinyl collection, enjoying the tactile and immersive experience of listening to records.': '在学术之外，Ryan 重视支持心理和身体健康的活动。他喜欢定期锻炼，作为保持脚踏实地和维持强大身心联系的方式。在空闲时间，他在厨房中找到创造力和放松，无论是尝试新食谱还是烘焙旧的最爱。作为长期音乐爱好者，Ryan 最近也开始扩展他的黑胶唱片收藏，享受听唱片的触觉和沉浸式体验。',
        
        // Ryan's testimonial
        '"Ryan\'s support during my medical school application process was invaluable. He provided thoughtful insight and helped me turn scattered thoughts into a cohesive and impactful personal statement. If it weren\'t for Ryan, I would\'ve given up, he was always encouraging and made me feel confident in the application I submitted. I highly recommend Ryan to anyone looking for guidance during the application process!"': '"Ryan 在我医学院申请过程中的支持是无价的。他提供了深思熟虑的见解，帮助我将分散的想法转化为连贯而有影响力的个人陈述。如果不是 Ryan，我会放弃的，他总是鼓励我，让我对我提交的申请充满信心。我强烈推荐 Ryan 给任何在申请过程中寻求指导的人！"',
        '— K (current Med applicant)': '— K（当前医学申请者）',
        
        'Sophia Li is a first-year medical student at Harvard Medical School who loves helping students find their voice and share their story. She graduated from Yale University in 2024 with a double major in English and Molecular Biology, where she developed a passion for using storytelling to explore the illness experience and human connection.': 'Sophia 是哈佛大学医学院一年级在读医学博士，致力于帮助学生发掘自我声音并精彩讲述个人故事。她于2024年以英语文学与分子生物学双学位毕业于耶鲁大学，在校期间培养了运用叙事艺术探索疾病体验与人文联结的深厚热情。',
        
        // Sophia's expanded content
        'Since 2020, Sophia has mentored high school, undergraduate, and pre-medical students through the college and medical school admissions process (including SAT and MCAT tutoring), offering guidance on application strategy, essay writing, and interview preparation. For nearly two years, Sophia has worked with applicants to edit and refine medical school personal statements and secondary essays.': '自2020年以来，Sophia 指导高中生、本科生和医学预科学生完成大学和医学院招生过程（包括 SAT 和 MCAT 辅导），在申请策略、论文写作和面试准备方面提供指导。近两年来，Sophia 与申请人合作编辑和完善医学院个人陈述和补充论文。',
        'In addition to mentoring, Sophia has extensive research and writing experience in both academic and clinical contexts. She has published peer-reviewed work in medical education, immunobiology, and oncology, and her writing has appeared in NPR, Cambridge Press, and SurvivorNet. She serves as an editor for Intima: A Journal of Narrative Medicine, a national medical humanities journal, and is the recipient of Yale\'s John Hersey Prize for moral and social engagement through writing.': '除了指导工作外，Sophia 在学术和临床环境中都拥有丰富的研究和写作经验。她发表了医学教育、免疫生物学和肿瘤学方面的同行评议作品，她的写作曾出现在 NPR、剑桥出版社和 SurvivorNet 上。她担任《Intima：叙事医学杂志》的编辑，这是一本全国性的医学人文期刊，并获得了耶鲁大学的约翰·赫西奖，以表彰她通过写作进行的道德和社会参与。',
        'Outside of academics, Sophia enjoys pottery, running, reading, and playing volleyball.': '在学术之外，Sophia 喜欢陶艺、跑步、阅读和打排球。',
        
        // Mentor titles and credentials
        'Founder - College & Pre-Dental Advising Specialist': '创始人 - 大学与牙医预科指导专家',
        'B.A., Cornell University, 2022 | D.M.D. Candidate, Harvard University': '康奈尔大学文学士，2022年 | 哈佛大学牙科医学博士候选人',
        'Pre-Med and Pre-College Mentor': '医学预科与大学申请导师',
        'B.A. in Biology and Computer Science from Columbia University, 2022 | M.D. Candidate, Harvard University': '哥伦比亚大学生物学与计算机科学文学士，2022年 | 哈佛大学医学博士候选人',
        'Pre-Dental Mentor and Personal Statement Specialist': '牙医预科导师与个人陈述专家',
        'BPH, University of Florida, 2023 | D.M.D. Candidate, Harvard University': '佛罗里达大学公共卫生学士，2023年 | 哈佛大学牙科医学博士候选人',
        'Medical School and College Consulting Specialist': '医学院与大学申请咨询专家',
        'B.A. English & B.S. Molecular, Cellular, Developmental Biology, Yale University, 2024 | M.D. Candidate, Harvard Medical School': '耶鲁大学英语文学士与分子细胞发育生物学理学士，2024年 | 哈佛大学医学院医学博士候选人',
        'Pre-Dental Advising and DAT Specialist': '牙医预科指导与DAT专项导师',
        'BS in Biological Sciences, Cornell University 2021 | DMD Candidate, Harvard School of Dental Medicine 2026': '康奈尔大学生物科学理学士（2021届）| 哈佛大学牙医学院牙科医学博士候选人（2026届）',
        
        // Testimonials
        'Student Testimonials:': '学生推荐：',
        '"As a scared first-year at Columbia University, I was very fortunate to have Emma assigned as my mentor through the Columbia Mentoring Initiative. Though she was only tasked to work with me for the year, she has since managed to stay an important presence in my life. Over the past four years, Emma has helped me find clarity on my professional path, make crucial academic decisions, and reach important personal realizations. During the final two years of my undergraduate career, I served as the co-chair of the Columbia Mentoring Initiative, keeping at heart everything that Emma first passed down to me. If you have a chance to work with Emma, jump at the opportunity—you won\'t regret it."': '"作为哥伦比亚大学的一名害怕的大一新生，我很幸运通过哥伦比亚指导计划被分配 Emma 作为我的导师。虽然她只被要求与我合作一年，但从那时起，她一直是我生活中的重要存在。在过去的四年里，Emma 帮助我找到了职业道路的清晰度，做出了关键的学术决定，并达到了重要的个人认识。在我本科生涯的最后两年，我担任哥伦比亚指导计划的联合主席，牢记 Emma 最初传递给我的一切。如果你有机会与 Emma 合作，抓住这个机会——你不会后悔的。"',
        '— Alan Chen, Senior at Columbia University': '— Alan Chen，哥伦比亚大学大四学生',
        
        // Mentor matching section
        'Find Your Perfect Mentor Match': '寻找您的理想导师配对',
        'We carefully match each student with a mentor who best aligns with their academic goals, background, and personality. Our matching process considers your specific needs and preferences to ensure the most effective mentoring relationship.': '我们精心为每位学生匹配最符合其学术目标、背景和个性特点的导师。我们的配对流程会充分考虑您的具体需求和偏好，确保建立最高效的导师指导关系。',
        'Comprehensive assessment to understand your needs': '全面评估以了解您的需求',
        'Personalized mentor matching based on your profile': '根据个人背景量身匹配导师',
        'Initial consultation to ensure compatibility': '通过初步咨询确保契合度',
        'Flexibility to change mentors if needed': '需要时可灵活更换导师',
        
        // Mentor benefits section
        'Why Work with Our Mentors?': '为什么选择与我们的导师合作？',
        'Insider Knowledge': '内部经验优势',
        'Our mentors have firsthand experience with the application processes and can provide insights that you won\'t find in guidebooks.': '我们的导师拥有第一手的申请流程经验，能提供指南手册中找不到的独到见解。',
        'Proven Track Record': '卓越的成功记录',
        'With high acceptance rates and hundreds of successful students, our mentors have demonstrated their ability to guide students to success.': '凭借高录取率和数百名成功案例，我们的导师已充分展现带领学生走向成功的能力。',
        'Personalized Approach': '个性化指导方案',
        'Each mentor takes a personalized approach, understanding your unique background and tailoring their guidance to your specific needs.': '每位导师都会采用个性化指导方式，深入了解您的独特背景，并根据具体需求量身定制指导方案。',
        'Ongoing Support': '全程持续支持',
        'Our mentors provide continuous support throughout your application journey, from initial planning to final decisions.': '我们的导师将在您的整个申请过程中提供持续支持，从初步规划阶段直至最终录取结果。',
        
        // Mentor page CTA section
        'Ready to Connect with Your Mentor?': '准备与您的导师联系了吗？',
        'Start your journey with expert guidance from professionals who have been in your shoes.': '在经验丰富的专业人士指导下开始您的旅程，他们曾经走过您现在的道路。',
        'Schedule Your Consultation': '安排您的咨询',
        
        // Resources page CTA section
        'Need Personalized Guidance?': '需要个性化指导？',
        'While our free resources are valuable, personalized guidance from our expert mentors can make all the difference in your application success.': '虽然我们的免费资源很有价值，但来自专家导师的个性化指导将成为您申请成功的关键。',
        'Schedule a Consultation': '立即预约咨询',
        
        // Contact page
        'Contact Us': '联系我们',
        
        // Free Initial Consultation section
        'Free Initial Consultation': '免费初始咨询',
        'We offer a complimentary 30-minute consultation to discuss your goals and how we can help you achieve them. This is a no-obligation session where we\'ll:': '我们提供30分钟免费咨询，共同探讨您的目标以及我们如何助您实现。本次咨询完全无需承担任何义务，我们将：',
        'Discuss your academic and career goals': '探讨您的学术与职业目标',
        'Assess your current profile and timeline': '评估您当前的背景情况及时间规划',
        'Explain our services and approach': '说明我们的服务内容与指导方式',
        'Answer any questions you may have': '解答您所有的疑问',
        'Schedule Your Free Consultation': '安排您的免费咨询',
        
        // FAQ section
        'Frequently Asked Questions': '常见问题解答',
        'How long does the application process take?': '问：申请流程通常需要多长时间？',
        'The timeline varies depending on your goals and current stage. We recommend starting at least 12-18 months before your target application date for the best results.': '答： 申请时间会根据您的目标和当前准备阶段而有所不同。我们建议您至少在目标申请日期前的12-18个月开始准备，以确保达到最佳申请效果。',
        'Do you work with international students?': '问：你们是否与国际学生合作？',
        'Yes! We have experience working with international students and can help navigate the unique challenges of applying to U.S. institutions from abroad.': '答： 是的！我们拥有丰富的国际学生服务经验，能够协助应对从海外申请美国院校的特殊挑战。',
        'Can I change mentors if needed?': '问：如果需要，我可以更换导师吗？',
        'Absolutely! We want to ensure you have the best possible mentoring relationship. If you need to change mentors for any reason, we\'re happy to facilitate that transition.': '答： 当然可以！我们始终致力于确保您获得最优质的导师服务。若因任何原因需要更换导师，我们将非常乐意为您协调安排。',
        'What makes ivyBRIDGE different from other services?': '问：ivyBRIDGE与其他服务机构相比有何独特之处？',
        'Our holistic approach considers your complete profile, not just test scores. We provide personalized guidance, expert mentor matching, and ongoing support throughout your journey.': '答： 我们采用全面评估体系，不仅关注考试成绩，更注重您的综合背景。我们提供个性化指导服务、专业导师匹配机制，并在整个申请过程中持续提供支持。',
        'Do you offer refunds?': '问：你们提供退款服务吗？',
        'We offer a satisfaction guarantee. If you\'re not completely satisfied with our services within the first 30 days, we\'ll work with you to address your concerns or provide a partial refund.': '答： 我们提供满意度保障服务。如果您在初始30天内对我们的服务不完全满意，我们将积极与您沟通解决相关问题，或根据情况提供部分退款',
        'If I do not use all the hours, do I qualify for a refund?': '问：如果未使用完所有课时，是否可以申请退款？',
        'Any unused tutoring hours from a purchased package can be rolled over and applied toward another service (e.g., switching from DAT to interview prep)': '答： 已购买但未使用的辅导课时可保留并转用于其他服务项目（例如从DAT备考转为面试辅导）。',
        
        // Footer content
        'Your bridge to academic excellence and professional success.': '您通往学术卓越和职业成功的桥梁。',
        'Quick Links': '快速链接',
        'About Us': '关于我们',
        'Contact': '联系我们',
        'All rights reserved.': '版权所有。',
        
        // Resources page
        'Free tools and guides to help you on your academic journey': '免费工具和指南，帮助您的学术之旅',
        'Free Downloadable Guides': '免费可下载指南',
        'College Application Resources': '大学申请资源',
        'College 101': '大学101',
        'Essential guides covering fundamental college application concepts including ACT vs SAT comparison and Early Decision vs Early Action vs Regular Decision strategies.': '涵盖基本大学申请概念的重要指南，包括ACT与SAT比较以及早期决定、早期行动和常规决定策略。',
        'View Guides': '查看指南',
        
        // Service-specific pages
        'Comprehensive guidance for your college application journey': '为您的大学申请之旅提供全面指导',
        'Comprehensive College Advising by Grade Level': '按年级提供全面大学咨询',
        'Comprehensive guidance for your medical school application journey': '为您的医学院申请之旅提供全方位指导',
        'Comprehensive Pre-Med Advising Services': '全面医学预科指导服务',
        'Comprehensive guidance for your dental school application journey': '为您的牙科学校申请之旅提供全面指导',
        'Comprehensive Pre-Dental Advising Services': '全面牙医预科咨询服务',
        
        // Contact page
        'Get in touch to start your academic journey with ivyBRIDGE': '联系我们开始您在 ivyBRIDGE 的学术之旅',
        'Ready to Begin Your Journey?': '准备开始您的旅程了吗？',
        'Whether you\'re just starting to explore your options or ready to dive into the application process, we\'re here to help. Reach out to us and let\'s discuss how ivyBRIDGE can support your academic and professional goals.': '无论您刚刚开始探索选择还是准备深入申请过程，我们都在这里帮助您。联系我们，让我们讨论 ivyBRIDGE 如何支持您的学术和职业目标。',
        'Get in Touch': '联系我们',
        
        // Hero section
        'Your Bridge to Academic Excellence': '通往学术卓越的桥梁',
        'Holistic advising for college applications and pre-professional programs. We understand your unique journey and guide you to success.': '为大学，医学院，以及牙医学院申请项目提供全面咨询服务。我们理解学生的独特旅程并指导他走向成功。',
        'Explore Services': '探索服务',
        'Get Started': '开始使用',
        
        // Features section
        'Why Choose ivyBRIDGE?': '为什么选择 ivyBRIDGE？',
        'Holistic Approach': '全面方法',
        'We consider your complete background, goals, and challenges to create a personalized strategy.': '我们考虑学生的完整背景、目标和挑战，制定个性化策略。',
        'Proven Results': '经过验证的结果',
        'Our students consistently gain admission to top-tier universities and professional programs.': '我们的学生屡次获得',
        'Expert Mentors': '专业导师',
        'Learn from professionals who have successfully navigated the same path you\'re on.': '我们的导师全都来自常春藤大学（耶鲁，哥伦比亚，康奈尔）。然后，现在就读于哈佛医学院以及牙医学院。',
        
        // CTA section
        'Ready to Start Your Journey?': '准备开始您的旅程了吗？',
        'Join hundreds of successful students who have achieved their academic dreams with ivyBRIDGE.': '加入数百名通过 ivyBRIDGE 实现学术梦想的成功学生。',
        'Schedule Your Consultation': '安排您的咨询',
        
        // Testimonials
        'Success Stories': '成功故事',
        'Read More': '阅读更多',
        'Show Less': '显示更少',
        'Questbridge Duke Recipient': 'QuestBridge 杜克大学全奖获得者',
        'Questbridge Yale Recipient': 'QuestBridge 耶鲁大学全奖获得者',
        'Cornell University': '康奈尔大学',
        'University of Michigan': '密歇根大学',
        
        // Contact form
        'Contact Us': '联系我们',
        'Ready to start your journey? Fill out the form below and our team will get in touch with you soon.': '准备开始您的旅程了吗？填写下面的表格，我们的团队将很快与您联系。',
        'Full Name *': '全名 *',
        'Email Address *': '电子邮件地址 *',
        'Phone Number': '电话号码',
        'Service of Interest': '感兴趣的服务',
        'Select a service': '选择服务',
        'college-advising': '大学咨询',
        'pre-med-advising': '医学预科咨询',
        'pre-dental-advising': '牙科预科咨询',
        'not-sure': '还不确定',
        'Message *': '留言 *',
        'Tell us about your goals and how we can help you...': '告诉我们您的目标以及我们如何帮助您...',
        'Send Message': '发送消息',
        'Sending...': '发送中...',
        'Error!': '错误！',
        'Message Sent Successfully!': '消息发送成功！',
        'Thank you for reaching out to ivyBRIDGE. We\'ve received your message and will get back to you within 24 hours.': '感谢您联系 ivyBRIDGE。我们已收到您的消息，将在24小时内回复您。',
        'Send Another Message': '发送另一条消息',
        
        // Contact page additional content
        'Send Us a Message': '给我们发送消息',
        'Phone': '电话',
        'Monday - Friday, 9 AM - 6 PM EST': '周一至周五，上午9点至下午6点（东部时间）',
        'Free Initial Consultation': '免费初步咨询',
        'We offer a complimentary 30-minute consultation to discuss your goals and how we can help you achieve them. This is a no-obligation session where we\'ll:': '我们提供30分钟免费咨询，讨论您的目标以及我们如何帮助您实现这些目标。这是一个无义务的会议，我们将：',
        'Discuss your academic and career goals': '讨论您的学术和职业目标',
        'Assess your current profile and timeline': '评估您当前的档案和时间表',
        'Explain our services and approach': '解释我们的服务和方法',
        'Answer any questions you may have': '回答您可能有的任何问题',
        'Schedule Your Free Consultation': '安排您的免费咨询',
        
        // Contact methods
        'Email': '电子邮件',
        'We typically respond within 24 hours': '我们通常在24小时内回复',
        'Instagram': 'Instagram',
        'Follow us for updates and insights': '关注我们获取更新和见解',
        'WeChat': '微信',
        'Add us on WeChat for quick support': '添加我们的微信以获得快速支持',
        
        // Footer
        'Your bridge to academic excellence and professional success.': '通往学术卓越和专业成功的桥梁。',
        'Quick Links': '快速链接',
        'About Us': '关于我们',
        'All rights reserved.': '版权所有。',
        // College Advising page - localized content
        'CA 9-10 H3': '9-10年级：早期规划与基础构建',
        'CA 9-10 P1': '我们在学生的高中生涯早期便开始合作，制定个性化的学术与课外活动规划，为其长远发展奠定基础。通过初步咨询了解学生目标与兴趣后，我们将帮助确定2-4个兴趣领域（如科学、金融、法律或工程），并指导选择相应的荣誉课程或高阶课程。',
        'CA 9-10 P2': '我们鼓励学生参加相关的学校社团（如科学奥林匹克、器械社团、辩论、模拟联合国），并协助申请大学举办的精选暑期项目。除学术之外，我们还支持培养一至两项展现个性的个人爱好或创意追求（如素描、音乐、运动或手工艺）。',
        'CA 9-10 P3': '通过我们的指导，学生将以全面而扎实的个人履历进入大学申请阶段。我们同时提供课程安排、暑期规划、标准化考试策略以及其他各类需求的指导。',
        'CA GPA H4': 'GPA维护：学术卓越基石',
        'CA GPA P1': '优异成绩是进入顶尖大学的基础——它往往是叩开招生大门、让申请获得深度审核的关键钥匙。在IvyBridge，我们从高中起始阶段便密切跟踪学生的学术表现。',
        'CA GPA P2': '若学生在某课程中出现学习困难，其导师将主动提供学术指导与课业辅导。若该科目超出导师专业领域，我们将为学生引荐团队内其他合格导师，确保获得针对性帮助并保持正轨。',
        'CA 9-10 Key H4': '核心关注领域：',
        'CA 9-10 Key L1': '早期规划与课程选择',
        'CA 9-10 Key L2': '课外活动发展与兴趣识别',
        'CA 9-10 Key L3': '暑期项目申请',
        'CA 9-10 Key L4': '学术基础构建',
        'CA 9-10 Key L5': '个人爱好与创意追求培养',
        'CA 9-10 Key L6': 'GPA维护与学术支持',
        'CA 12 H3': '12年级：卓越申请与最终冲刺',
        'CA 12 P1': '十二年级是多年学术与课外准备成果的集中展现阶段。在IvyBridge，我们提供高强度、高度个性化的支持，指导学生完成大学申请的每个环节——确保最终提交的申请材料能展现其故事与潜能的最强版本。',
        'CA CL H4': '院校清单制定',
        'CA CL P1': '我们首先评估学生的学术背景（GPA、标准化考试成绩、课外活动）、学术兴趣、爱好及长期职业目标。基于全面评估，帮助学生制定包含冲刺校、匹配校和保底校的平衡择校清单',
        'CA CL P2': '我们同时与家庭共同确定最具策略性的申请路径：早决定（ED）、早行动（EA）或常规申请（RD）。若学生符合经济援助资格且满足申请时间线，我们将指导其通过QuestBridge申请系统替代Common Application。',
        'CA PS H4': '个人陈述开发',
        'CA PS P1': '通过10小时以上的一对一对话与头脑风暴，我们帮助学生从人生故事中挖掘有意义的主题、经历与洞察。这些探讨涵盖他们的热情、个人挑战、成长时刻、恐惧、独特记忆等维度。',
        'CA PS P2': '在此基础上，我们协助构思多个文书主题，并选择最能体现其个性与价值观的选题。确定主题后，逐段构建写作大纲，共同设计开篇"钩子"奠定文章基调。通过多轮修改与深度反馈，确保最终文书具有感染力、真实性与记忆点。',
        'CA Supplemental H4': '附加文书指导',
        'CA Supplemental P1': '针对每所院校的附加文书，我们通过结构化研究写作流程指导学生：共同探索各校学术项目、研究机会、学生组织、社区服务理念及职业支持体系的具体细节。',
        'CA Supplemental P2': '学生运用这些洞察创作具有说服力的个性化回答。与主文书一样，我们提供详细大纲、头脑风暴会议和多轮修改反馈，直至文书达到提交标准。',
        'CA Extracurricular H4': '课外活动描述与推荐信策略',
        'CA Extracurricular P1': '我们帮助学生修改提升Common App中的活动描述，突出其影响力、领导力与主动性，确保每行文字都传递价值与目的。',
        'CA LOR P1': '指导学生选择推荐人（优先选择能深入评价其学术成长或课外表现的教师/导师），并在适当时机协助获取非校内推荐人的推荐信（如科研导师、志愿活动协调人或雇主）。',
        'CA SAT H4': 'SAT/ACT服务（融入升学指导流程）',
        'CA SAT P1': '我们的标准化考试准备完全融入升学指导体系，确保学生在聚焦整体申请策略的同时达成目标分数。',
        'CA SAT L1': '<strong>诊断测试与个性化备考计划：</strong> 通过全面诊断测试识别优势与改进领域，制定符合个人目标时间线的定制学习方案',
        'CA SAT L2': '<strong>一对一辅导：</strong> 由精通双考特点的资深导师提供个性化指导，针对薄弱环节提供精准提分策略',
        'CA SAT L3': '<strong>小组课程选项：</strong> 为适合协作学习的学生提供小组课程，在保持核心概念教学的同时获得同伴激励',
        'CA SAT L4': '<strong>策略化教学：</strong> 超越知识复习层面，专注应试策略、时间管理与答题方法论训练',
        'CA SAT L5': '<strong>考试焦虑与时间管理：</strong> 提供专门辅导应对考试焦虑，开发高效时间分配策略确保压力下最佳发挥',
        'CA 11 Key H4': '核心关注领域：',
        'CA 11 Key L1': '领导力培养与社团参',
        'CA 11 Key L2': '社区参与及服务机会',
        'CA 11 Key L3': '学术与暑期大学项目',
        'CA 11 Key L4': 'SAT/ACT考试指导与备考',
        'CA 11 Key L5': '大学级别课程机会',
        'CA 12 Key H4': '核心关注领域',
        'CA 12 Key L1': '申请策略与选校清单制定',
        'CA 12 Key L2': '主文书与附加文书指导',
        'CA 12 Key L3': '面试准备与模拟训练',
        'CA 12 Key L4': '最终选择与决策支持',
        'CA 12 Key L5': '课外活动描述优化',
        'CA 12 Key L6': '推荐信策略规划',
        // Pre-Med Advising page - localized content
        'PM Build H3': '医学预科指导：夯实基础',
        'PM Build P1': '我们的医学预科指导服务旨在帮助本科及博士后学生为医学院申请奠定坚实基础。我们提供双向个性化解决方案，支持学生应对医学预科之旅的每个环节——从学业表现到具有社会价值的实践经历。',
        'PM Academic H4': '学术规划与课程选择',
        'PM Academic P1': '我们首先全面评估学生的学术记录、目标与现状，提供量身定制的医学预科课程建议，并协助制定融合学术严谨性、科研、志愿服务与领导力机会的多年规划。',
        'PM MCAT H4': 'MCAT备考指导',
        'PM MCAT P1': '学生将获得MCAT备考资源与学习策略支持。我们将协助根据其基础、学习偏好和目标分数定制MCAT学习计划，指导学生高效利用有限时间资源，通过全真模拟考试优化备考进程，并聚焦各学科领域的高频考点。无论学生选择自学或商业课程，我们都提供全程监督与持续支持以确保备考进度。',
        'PM Research H4': '科研经历',
        'PM Research P1': '科研是提升申请竞争力的关键环节。我们帮助学生寻找符合兴趣的科研机会（涵盖基础科学、公共卫生或临床研究），指导其与教师沟通、申请科研项目，并开展能产生实质性成果（如摘要、报告或出版物）的课题研究。',
        'PM Clinical H4': '临床经验',
        'PM Clinical P1': '医学院高度重视对患者护理的实践认知。我们协助学生寻找影子医生、医疗助理、医院志愿者等临床实践机会，并引导其反思这些经历以深化对医学领域的整体理解。',
        'PM Volunteer H4': '志愿服务参与',
        'PM Volunteer P1': '我们鼓励学生开展符合自身价值观的长期服务项目，无论是教导弱势青少年、组织医疗正义包，还是支持社区健康行动，均协助将这些经历转化为体现同情心、责任感与社会意识的动人故事。',
        'PM Hobbies H4': '独特爱好与兴趣',
        'PM Hobbies P1': '我们坚信个性即是优势。支持学生延续创意或个人追求（如音乐、写作、艺术或手工艺），并帮助将其融入申请材料，展现未来医生多维度的个人特质。',
        'PM Build P2': '我们的目标是引导每位学生打造既体现学术卓越又保持本真个性的丰富履历。通过一对一指导，我们的导师团队（多数为现役医学生）以第一手经验提供申请流程洞察，助力学生自信迎接医学事业的新征程。',
        'PM Consult H3': '医学院申请咨询：卓越申请保障',
        'PM Consult P1': '我们的医学院申请咨询服务为您的申请全程提供逐步专业化指导。无论您是首次申请还是重整策略再次申请，我们的现役医学生团队与资深顾问都将助您打造既展现学术历程、个人成长与长期经验，又具有感染力与真实性的申请材料。',
        'PM Strategy H4': '战略定位与选校清单定制',
        'PM Strategy P1': '我们首先全面收集您的学术指标（GPA、MCAT）、课外履历及个人背景，制定突出独特优势的战略定位方案。随后基于使命契合度、地域偏好、竞争强度及成功概率，与您共同定制个性化选校清单。',
        'PM AMCAS H4': 'AMCAS申请指导与课外经历描述',
        'PM AMCAS P1': 'AMCAS申请是清晰有力展示成就的首个平台。我们指导您完成全流程操作——从课程分类到经历整合，协助撰写脉络清晰的活动描述，并精准选择"最意义经历"条目。团队还将协助识别不同经历中的内在联系，强化申请材料的整体性。',
        'PM PS H4': '个人陈述深度开发',
        'PM PS P1': '个人陈述是申请的核心。通过深度对话，我们帮助挖掘塑造医学之路的关键经历、个人特质与转折点，共同构思多种行文思路，构建逻辑清晰的叙事框架。指导学生打造强力开篇，贯穿自省性思考，并以目标明确的结尾收束。经多轮精细修改，确保文书精炼而真实。',
        'PM Secondary H4': '次级申请辅导',
        'PM Secondary P1': '面对短期内的数十篇文书，次级申请极易令人无措。我们通过分校策略帮助系统化管理，优先处理截止日期，指导每道题目的头脑风暴与写作过程。培训学生运用具体数据个性化回应各校特色课程、使命与价值观，让文书凭借细节与洞察脱颖而出。所有文书经多轮修改提升清晰度与感染力。',
        'PM Interview H4': '模拟面试准备（MMI与传统式）',
        'PM Interview P1': '我们提供针对您目标院校的传统与MMI模式模拟面试，给予内容结构、语言表达与专业仪态的个人化反馈。辅导应对行为问题、伦理情境、"自我介绍"及院校特定问题的策略，让您自信从容地迎接每场面试。',
        'PM LOR H4': '推荐信策略规划',
        'PM LOR P1': '协助甄选合适推荐人（教师、科研导师、主管或临床导师），指导沟通话术与材料提交流程，支持您向推荐人有效传达目标与成就。如需通过互荐服务或AMCAS系统提交推荐信，我们亦提供相应支持。',
        'PM Consult P2': '在IvyBridge，我们秉持贯穿自我反思、真实性与专业支持的全局战略式申请理念——从初稿到录取，导师将全程陪伴您的每一步征程。',
        'PM CTA H2': '准备追逐你的医学梦想了吗？',
        'PM CTA P': '许多学生在 ivyBRIDGE 的指导下成功进入顶尖医学院。',
        // Pre-Dental Advising page - localized content
        'PD Build H3': '牙医预科指导：夯实基础',
        'PD Build P1': '我们的牙医预科指导服务专为本科及博士后学生设计，助力打造具有竞争力且真实动人的申请履历。',
        'PD Academic H4': '学术与课程规划',
        'PD Academic P1': '协助学生高效完成先修课程要求的同时保持优异GPA，指导平衡高强度理科课程与科研、临床观察及社区服务的时间分配。',
        'PD DAT H4': 'DAT备考指导',
        'PD DAT P1': '制定个性化DAT学习计划，推荐权威备考资源与策略。通过定期进度检查提供监督保障，重点辅导感知能力、生物学、通用化学及阅读理解等核心板块。',
        'PD Shadow H4': '牙科临床观察与助理经验',
        'PD Shadow P1': '团队协助获取多元执业环境下的牙科观察与助理机会，指导学生深度反思这些经历并有效融入申请材料。',
        'PD Research H4': '科研与社区志愿服务',
        'PD Research P1': '帮助学生寻找并申请牙科相关或更广泛健康科学领域的研究机会，鼓励开展体现同情心与领导力的长期社区服务。',
        'PD Hobbies H4': '特色爱好与手部灵巧性培养',
        'PD Hobbies P1': '鼓励学生培养并记录提升手部灵巧度的爱好（如雕塑、绘画、缝纫或乐器演奏），强化申请故事中的独特优势。',
        'PD Consult H3': '牙医学院申请咨询：卓越申请保障',
        'PD Consult P1': '我们的牙医学院申请咨询服务为申请全流程提供全方位支持。成功通过牙医招生考核的顾问团队将提供战略洞察与实用工具。',
        'PD Strategy H4': '战略定位与选校清单制定',
        'PD Strategy P1': '通过评估申请人的GPA、DAT分数、经历与个人故事，我们制定定位策略并构建符合其目标的平衡选校清单。',
        'PD AADSAS H4': 'AADSAS申请指导与活动描述',
        'PD AADSAS P1': '我们指导学生完成AADSAS系统申请，协助清晰而有说服力地组织与描述经历。团队通过重构科研、临床观察、助理工作及志愿活动的叙述框架，突出其主动性影响力。',
        'PD PS H4': '个人陈述深度开发',
        'PD PS P1': '通过深度讨论与多轮修改，我们帮助申请人创作真实反映其牙医之路成长历程、从业动机及专业准备度的个人陈述。',
        'PD Secondary H4': '次级申请与附加文书',
        'PD Secondary P1': '我们提供针对每所院校使命、课程体系与价值观的附加文书写作支持，涵盖提纲构建、内容撰写与修改润色全流程。',
        'PD Interview H4': '模拟面试准备',
        'PD Interview P1': '提供传统与MMI模式模拟面试，从表达呈现、内容质量到专业素养给予精细化反馈。',
        'PD LOR H4': '推荐信策略',
        'PD LOR P1': '顾问团队协助甄选最佳推荐人，并提供获取强化申请优势的个性化强力推荐信的有效策略。',
        'PD CTA H2': '准备追逐你的牙科研梦了吗？',
        'PD CTA P': '许多学生在 ivyBRIDGE 的指导下成功进入顶尖牙科学院。'
    }
};

let currentLanguage = 'en';

// Language toggle functionality
function initializeLanguageToggle() {
    const languageToggle = document.getElementById('languageToggle');
    const langText = languageToggle.querySelector('.lang-text');
    
    // Load saved language preference
    const savedLanguage = localStorage.getItem('ivybridge-language');
    if (savedLanguage && translations[savedLanguage]) {
        currentLanguage = savedLanguage;
        updateLanguageToggle();
        translatePage();
    }
    
    languageToggle.addEventListener('click', () => {
        currentLanguage = currentLanguage === 'en' ? 'zh' : 'en';
        localStorage.setItem('ivybridge-language', currentLanguage);
        updateLanguageToggle();
        translatePage();
    });
}

function updateLanguageToggle() {
    const languageToggle = document.getElementById('languageToggle');
    const langText = languageToggle.querySelector('.lang-text');
    
    if (currentLanguage === 'en') {
        langText.textContent = '中文';
        languageToggle.classList.remove('active');
    } else {
        langText.textContent = 'English';
        languageToggle.classList.add('active');
    }
}

function translatePage() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
    
    // Translate elements containing inline HTML (e.g., with <strong>)
    const htmlElements = document.querySelectorAll('[data-translate-html]');
    htmlElements.forEach(element => {
        const key = element.getAttribute('data-translate-html');
        if (translations[currentLanguage][key]) {
            element.innerHTML = translations[currentLanguage][key];
        }
    });
    
    // Translate form placeholders
    const inputs = document.querySelectorAll('input[placeholder], textarea[placeholder]');
    inputs.forEach(input => {
        const placeholder = input.getAttribute('placeholder');
        if (translations[currentLanguage][placeholder]) {
            input.setAttribute('placeholder', translations[currentLanguage][placeholder]);
        }
    });
    
    // Translate options
    const options = document.querySelectorAll('option');
    options.forEach(option => {
        const key = option.getAttribute('data-translate');
        if (key && translations[currentLanguage][key]) {
            option.textContent = translations[currentLanguage][key];
        }
    });
    
    // Update expandable testimonial links
    const expandLinks = document.querySelectorAll('.expand-link');
    expandLinks.forEach(link => {
        const expanded = link.getAttribute('aria-expanded') === 'true';
        if (expanded) {
            link.textContent = translations[currentLanguage]['Show Less'];
        } else {
            link.textContent = translations[currentLanguage]['Read More'];
        }
    });
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Set initial body opacity
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    // Add loading class to body
    document.body.classList.add('loaded');
    
    // Initialize language toggle
    initializeLanguageToggle();
    
    // Initialize form handling
    initializeFormHandling();
    
    // Initialize any additional features
    console.log('ivyBRIDGE website loaded successfully!');
});

// Form submission handling
function initializeFormHandling() {
    const forms = document.querySelectorAll('.contact-form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Get form data
            const formData = new FormData(this);
            
            // Submit to web3forms
            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    // Show success message
                    showSuccessMessage(this);
                } else {
                    throw new Error('Form submission failed');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                // Show error message
                submitBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error!';
                submitBtn.style.background = '#ef4444';
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 3000);
            });
        });
    });
}

// Show success message
function showSuccessMessage(form) {
    const successMessage = document.getElementById('success-message');
    const formContainer = form.closest('.contact-form-container') || form.parentElement;
    
    if (successMessage) {
        // Hide the form
        form.classList.add('hidden');
        
        // Show success message
        successMessage.style.display = 'block';
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Reset form function
function resetForm() {
    const successMessage = document.getElementById('success-message');
    const form = document.querySelector('.contact-form');
    
    if (successMessage) {
        successMessage.style.display = 'none';
    }
    
    if (form) {
        form.classList.remove('hidden');
        form.reset();
        
        // Reset submit button
        const submitBtn = form.querySelector('.submit-btn');
        if (submitBtn) {
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            submitBtn.style.background = '';
            submitBtn.disabled = false;
        }
    }
} 
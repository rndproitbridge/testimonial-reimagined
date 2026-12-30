/**
 * The lists on the page: placements, companies, learner stories, reviews and questions.
 * Headings and paragraphs are in src/components, one file per section.
 * `photo` is a file in src/assets/learners. Without it, the learner's initials show.
 */
interface Story { name: string; before: string; after: string; pay: string; quote: string }

/** `zoom` enlarges a photo that ends high on the chest, so it fills the card. */
export const FEATURED_PLACEMENTS: { name: string; employer: string; pay: string; photo: string; zoom?: number }[] = [
  { name: "Prashanth R", employer: "LTIMindtree", pay: "₹38 LPA", photo: "prashanth-r.webp", zoom: 1.24 },
  { name: "Janani Priya", employer: "ROBOYO", pay: "₹36 LPA", photo: "janani-priya.webp" },
  { name: "Renuka V", employer: "Fujitsu", pay: "₹33 LPA", photo: "renuka-v.webp" },
  { name: "Ramkumar Ekambaram", employer: "Merit Data & Technology Pvt Ltd", pay: "₹25 LPA", photo: "ramkumar-ekambaram.webp", zoom: 1.5 },
  { name: "Saroon Narayanan", employer: "TekWissen (client: Ford)", pay: "₹16 LPA", photo: "saroon-narayanan.webp", zoom: 1.3 },
  { name: "Harini", employer: "Kmart", pay: "₹15 LPA", photo: "harini.webp", zoom: 1.35 },
  { name: "Karthikraj S K", employer: "Nemetschek", pay: "₹13 LPA", photo: "karthikraj-s-k.webp" },
  { name: "Kavimalar", employer: "iMobility", pay: "₹12 LPA", photo: "kavimalar.webp" },
  { name: "Dhanraj S", employer: "Axtria", pay: "₹10 LPA", photo: "dhanraj-s.webp" },
  { name: "Ramalakshmi", employer: "Arcadia", pay: "₹8 LPA", photo: "ramalakshmi.webp", zoom: 1.34 }
];

/** Company logos in src/assets/employers, one list per moving row. `dark` puts a white logo on a dark tile. */
export const EMPLOYER_ROWS: { name: string; logo: string; dark?: boolean }[][] = [
  [
    { name: "Microsoft", logo: "microsoft.png" },
    { name: "LTIMindtree", logo: "ltimindtree.webp" },
    { name: "Kmart", logo: "kmart.webp" },
    { name: "Mphasis", logo: "mphasis.webp" },
    { name: "NoBroker", logo: "nobroker.webp" },
    { name: "Celestial Systems", logo: "celestialsystems.webp" },
    { name: "Solytics Partners", logo: "solyticspartners.webp" },
    { name: "NGXP Technologies", logo: "ngxptechnologies.webp", dark: true },
    { name: "Oasys Cybernetics", logo: "oasyscybernetics.webp" },
    { name: "Rohnium India", logo: "rohniumindia.webp" },
    { name: "Arcadia", logo: "arcadia.webp" },
    { name: "App Innovation Technologies", logo: "appinnovationtechnologies.webp" },
    { name: "Zafin", logo: "zafin.webp" },
  ],
  [
    { name: "Google", logo: "google.png" },
    { name: "ROBOYO", logo: "roboyo.webp" },
    { name: "Cognizant", logo: "cognizant.webp" },
    { name: "NielsenIQ", logo: "nielseniq.webp" },
    { name: "Trimble", logo: "trimble.webp", dark: true },
    { name: "Cameo Inc", logo: "cameoinc.webp" },
    { name: "RPM GBCC", logo: "rpmgbcc.webp" },
    { name: "Infrowax", logo: "infrowax.webp" },
    { name: "Vision Logix", logo: "visionlogix.webp" },
    { name: "Amvion Labs", logo: "amvionlabs.webp" },
    { name: "Adept View", logo: "adeptview.webp", dark: true },
    { name: "Uniqus", logo: "uniqus.webp" },
  ],
  [
    { name: "Zoho", logo: "zoho.svg" },
    { name: "Fujitsu", logo: "fujitsu.webp" },
    { name: "Infosys", logo: "infosys.webp" },
    { name: "Axtria", logo: "axtria.webp" },
    { name: "Dexian", logo: "dexian.webp" },
    { name: "Nemetschek", logo: "nemetschek.webp" },
    { name: "NIELIT, Agartala", logo: "nielitagartala.webp" },
    { name: "AWE Research", logo: "aweresearch.webp" },
    { name: "MNR MotionAI", logo: "mnrmotionai.webp" },
    { name: "i Mobility", logo: "imobility.webp" },
    { name: "Merit Data & Technology", logo: "meritdatatechnology.webp" },
    { name: "TekWissen", logo: "tekwissen.webp" },
  ],
];

export const PROGRAM_FIT_CATEGORIES: { id: string; title: string; subtitle: string; stories: Story[] }[] = [
  {
    id: "freshers",
    title: "Freshers & Recent Graduates",
    subtitle: "Start with structured Python, SQL, ML, and real project proofs of concept.",
    stories: [
      {
        name: "Alwin Sanjai Z",
        before: "Fresher",
        after: "AI/ML Intern · Adept View Pvt Ltd",
        pay: "₹15K/month in hand",
        quote: "Before joining proitbridge I was bit confused with AI and the job market, now I have a clear…"
      },
      {
        name: "Jahir Hussain H",
        before: "Fresher",
        after: "Computer Vision Engineer · Vision Logix",
        pay: "₹3 LPA basic + bonus",
        quote: "As a fresher, I was looking for practical exposure and proper guidance. ProITBridge delivered exactly that with projects…"
      },
      {
        name: "Parimalraj B",
        before: "Business Development Associate",
        after: "Data Scientist · Amvion Labs",
        pay: "₹7.8 LPA",
        quote: "Came across AI Coach John's YouTube videos… would definitely recommend PROITBRIDGE to anyone who wants to start a…"
      }
    ]
  },
  {
    id: "it-pros",
    title: "IT Professionals (Upskill or Switch to AI)",
    subtitle: "Transition from software, QA, SQL, or support roles into Data Science and Agentic AI.",
    stories: [
      {
        name: "Karthikraj S K",
        before: "Product Owner in AI, ZeOmega",
        after: "Data Analyst · Nemetschek",
        pay: "₹13 LPA",
        quote: "Before joining, I lacked confidence in coding… I can already see a significant improvement in my coding skills…"
      },
      {
        name: "Santosh Kumar SP",
        before: "QA / IT Software Development",
        after: "AI Engineer (internal move, IJP) · Zafin",
        pay: "Internal AI Switch",
        quote: "Many of the questions were exactly from the topics you covered in your videos, like RAG, Word2Vec…"
      },
      {
        name: "Ramalakshmi",
        before: "Tech Tutor, learning institute",
        after: "Senior Data Analyst · Arcadia",
        pay: "₹8 LPA",
        quote: "Under their guidance, I now feel fully prepared and confident to attend interviews."
      }
    ]
  },
  {
    id: "non-it",
    title: "Non-IT Professionals & Career Changers",
    subtitle: "Move from medical billing, finance, teaching, or operations into Data & AI.",
    stories: [
      {
        name: "Saroon Narayanan",
        before: "Team Lead, Medical Billing (Non-IT · ₹6.5 LPA)",
        after: "Sr. Data Scientist Engineer · TekWissen (client: Ford)",
        pay: "₹16 LPA",
        quote: "Hi Coach, this is Saroon. I would like to share my background before giving feedback, so people don't consider this just another positive review. I have 8+ years of experience in RCM healthcare medical billing and am planning to…"
      },
      {
        name: "Vijay Subramani AL",
        before: "FinOps Analyst, Capgemini",
        after: "Data Operations Analyst · NielsenIQ (NIQ)",
        pay: "₹3.46 LPA",
        quote: "Coming from a non-IT background, I was a bit unsure at first, but this data science course made…"
      },
      {
        name: "Jagdeesh A",
        before: "Non-Tech Professional",
        after: "Data Science & Gen AI Learner",
        pay: "Verified Google Review",
        quote: "I enrolled in Proitbridge Data science and Gen Ai program . Even as a non tech professional they make you understandable . I am very confident that I will be a specialist in near future after completing this course"
      }
    ]
  },
  {
    id: "career-gap",
    title: "Returning After a Career Gap",
    subtitle: "Rebuild momentum with 1:1 mentorship, hands-on projects, and interview prep.",
    stories: [
      {
        name: "Dhanraj S",
        before: "Software engineer with 1-yr gap",
        after: "Data Scientist · Axtria",
        pay: "₹10 LPA",
        quote: "Their course is well explained and Projects also being given to us based on tasks… special thanks to…"
      },
      {
        name: "Vasunthara K",
        before: "Medical career break (~6 months)",
        after: "Data Science & AI Learner",
        pay: "Verified Google Review",
        quote: "I am having a wonderful learning experience with ProITBridge. The training and support provided by the team have been really helpful in my learning journey. Due to medical reasons, I had to take a break from learning for almost 6…"
      },
      {
        name: "Nila Ravichandran",
        before: "Career gap · restart",
        after: "Data Science & AI Learner",
        pay: "Career Restart",
        quote: "I'm hopeful that this learning experience will help me restart my career and achieve my goals."
      }
    ]
  }
];

/** Google reviews, as on proitbridge.com. The first row moves right to left, the second left to right. */
export const REVIEW_ROWS = [
  [
    { author: "Sabari Vasan", text: "Hello everyone! My name is Sabarivasan, and I'm currently learning the Advanced Data Science and Artificial Intelligence course at ProITBridge. My learning journey at ProITBridge has been a really valuable and interesting experience.…" },
    { author: "John Austin", text: "The recent project session with Rakshitha on Enterprise RAG project was very helpful, with her guidance & direction, I was able to implement a complete project to prod, thanks Rakshitha for your help & guidance Cheers John Austin" },
    { author: "selvalakshmi J", text: "I recently joined this Gen AI course, and my learning experience has been really good so far. The sessions are informative, well-structured, and engaging. The tasks and hands-on activities are particularly interesting, offering good…" },
    { author: "abdul hameed", text: "I’m having an excellent learning experience with ProITBridge! The institute provides high-quality training with a strong focus on practical learning and real-world examples. The trainers are highly knowledgeable, supportive, and…" },
    { author: "Suji Jatheesh", text: "The training with ProITBridge, has helped me build a strong foundation for a career in AI. The learning sessions are well-structured, and the doubt clarification sessions are excellent. I truly appreciate their support , guidance,…" },
    { author: "Jagdeesh A", text: "I enrolled in Proitbridge Data science and Gen Ai program . Even as a non tech professional they make you understandable . I am very confident that I will be a specialist in near future after completing this course" },
    { author: "Sahana Parveen", text: "The coaching at ProIT Bridge reminded me of my college days, especially my Data Structures professor, Tamil Selvan, who simplified complex concepts using his own notes and practical examples. I really liked John and his team's…" },
    { author: "KOWSALYA P", text: "I had a wonderful learning experience working on my first project, Enterprise Knowledge Retrieval, as part of my course. A special thanks to my mentor, Rakshitha, for providing excellent guidance, clear explanations, and a…" },
  ],
  [
    { author: "Saroon", text: "Hi Coach, this is Saroon. I would like to share my background before giving feedback, so people don't consider this just another positive review. I have 8+ years of experience in RCM healthcare medical billing and am planning to…" },
    { author: "Vasunthara K", text: "I am having a wonderful learning experience with ProITBridge. The training and support provided by the team have been really helpful in my learning journey. Due to medical reasons, I had to take a break from learning for almost 6…" },
    { author: "Justin Aro Matthews A", text: "Very nice learning experience from PROITBRIDGE and my mentor Rakshitha is so friendly and clear all my doubts. I am so thankful to PROITBRIDGE and mentors" },
    { author: "Chandra sekaran", text: "I want to say this choosing proitbridge is one of my best decision I made so far , the team's really helpful, the teachings so excellent. In the future this is going to grow so big" },
    { author: "THINESH DONI", text: "I'm really happy with my learning experience at PROITBRIDGE so far. I've been learning Generative AI and Agentic AI through the PROITBRIDGE LMS for the past two months. The course content is well-structured, and the LMS provides a…" },
    { author: "KRISHNAKANTH S", text: "I took an Agentic AI and Gen AI course. Now, I feel like I have chosen the right path for my career because I did a lot of research on different institutions before choosing this course. Finally, I chose this one because of AI Coach…" },
    { author: "S Subathran", text: "I'm subathran,I'm one of the student in proitbridge .the course was really useful for the students who wants the structured goal for their career. The mentor guidance was so good .mainly I like this course for the duration because…" },
    { author: "Ajay Kumar", text: "I recently joined the ProITBridge Tamil course for Data Science and Generative AI, and it has been a fantastic experience. Before enrolling, I completely lacked confidence because I felt weak in mathematics/statistics. However, after…" },
  ],
];

export const FAQS = [
  { q: "Can I start without an IT background?", a: "Yes. Ashutosh Singhal started without coding experience and became a Python Developer." },
  { q: "How much time should I set aside for learning?", a: "Tell the training team your weekly availability so they can match you with a suitable schedule." },
  { q: "Can I restart after a career gap?", a: "Yes. Reshma Sultana returned after a one-year break and became a Data Scientist at Renault Nissan." },
  { q: "What guidance and practical experience are available?", a: "The program includes 1:1 mentor guidance, client projects, and proof-of-concept work." },
  { q: "How long does it take to get placed?", a: "The training takes 60 days. Placement time after that varies by learner and role. Our team supports resume prep, mock interviews, and applications." }
];

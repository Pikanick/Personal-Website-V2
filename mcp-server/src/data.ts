export const profile = {
  name: "Nicolas Ramirez",
  tagline: "Technical roots. Product mindset. People first.",
  location: "Vancouver, BC",
  intro:
    "A computer engineering grad from Simon Fraser University who's drawn to the space where technology meets business: understanding what people need, figuring out what's possible, and helping a team move together.",
  focusAreas: [
    {
      name: "Engineer",
      blurb: "From memory allocation to machine learning. I like knowing how things work.",
    },
    {
      name: "Product",
      blurb:
        "There's nothing more activating to me than figuring out what people actually want, then working with talented engineers and designers to build the thing that solves it.",
    },
    {
      name: "People",
      blurb: "Cross-functional delivery, student leadership, and bringing teams together around a shared outcome.",
    },
  ],
  skills: [
    "Product discovery & strategy",
    "Cross-functional program delivery",
    "Python",
    "C/C++",
    "SQL",
    "AI/ML",
    "Prototyping with Figma & code",
  ],
  education: [
    {
      school: "Simon Fraser University",
      program: "BASc. Computer Engineering, Co-op",
      period: "April 2026",
      notes: "Engineering Science Student Society · Management Consulting Career Preparation Program, ranked 1st",
    },
    {
      school: "National University of Singapore",
      program: "Study Abroad · Product & Project Management",
      period: "January–May 2024",
      notes: "Awarded more than $10,000 in exchange scholarships",
    },
  ],
  links: {
    email: "nicolas_ramirez@sfu.ca",
    linkedin: "https://www.linkedin.com/in/nicolas-ramirez-pm/",
    github: "https://github.com/Pikanick",
    website: "https://nicolasramirez.ca",
  },
  nowPlaying: { track: "Every Night", artist: "Zmeyev" },
} as const;

export type Experience = {
  org: string;
  role: string;
  period: string;
  summary: string;
};

export const workExperience: Experience[] = [
  {
    org: "Sanctuary AI",
    role: "Technical Program Management Intern",
    period: "Jan – Apr 2026",
    summary:
      "Turned ambiguous humanoid robotics objectives into milestones, timelines, and clear ownership across hardware and physical AI teams. Brought deployment feedback into planning for future releases.",
  },
  {
    org: "OSI Maritime Systems",
    role: "Technical Project Management Intern",
    period: "Aug 2024 – Dec 2025",
    summary:
      "Led a $20M vessel navigation hardware and software program. Built Power BI dashboards for inventory and procurement, supporting on-time production readiness and a 30% reduction in development costs.",
  },
  {
    org: "SFU Faculty of Applied Sciences",
    role: "Student Faculty Ambassador",
    period: "May 2021 – Dec 2025",
    summary:
      "Led workshops and conversations for prospective engineering students on academics, internships, career paths, and public speaking, helping students navigate the transition into university.",
  },
  {
    org: "BlackBerry",
    role: "Technical Project Management Intern · IVY",
    period: "Sep – Dec 2023",
    summary:
      "Coordinated embedded IoT cybersecurity development and dependencies with AWS partners. Developed a Kanban process proposal that reduced program delays by 25%.",
  },
  {
    org: "Biomedical Optics Research Group (SFU)",
    role: "Undergraduate Student Researcher",
    period: "Sep 2020 – Apr 2021",
    summary:
      "Helped develop autonomous eye tracking for optical coherence tomography through microcontroller-controlled motors, PCB design, 3D modelling, and performance testing.",
  },
];

export const leadership: Experience[] = [
  {
    org: "SFU Blueprint",
    role: "VP Product Management",
    period: "2025 – Present",
    summary:
      "Built the student agency's product function, mentored product managers, evaluated nonprofit proposals, and aligned product, engineering, and design teams around community outcomes.",
  },
  {
    org: "Axis Consulting",
    role: "Senior Consultant",
    period: "2025",
    summary:
      "Developed strategy for a major real-estate developer through global market research and 10+ interviews with agents, brokers, portfolio managers, planners, and policy makers.",
  },
  {
    org: "Management Consulting Career Preparation Program",
    role: "Ranked 1st in cohort",
    period: "2025",
    summary:
      "Selected as one of 12 students from 100+ applicants; completed 30+ case interviews and researched more than ten industries through SFU's consulting preparation program.",
  },
  {
    org: "Canadian Federation of Engineering Students",
    role: "Advocacy Commissioner",
    period: "2022",
    summary:
      "Represented 85,000+ engineering students across 45 Canadian universities and brought student evidence to national accreditation discussions.",
  },
  {
    org: "SFU Engineering Science Student Society",
    role: "President & VP External",
    period: "2019 – 2021",
    summary:
      "Led student advocacy and support during COVID, represented SFU at 18 national conferences, and served as a voting member of the Canadian Federation of Engineering Students and WESST.",
  },
  {
    org: "Functional Anatomical Image and Shape Analysis Lab",
    role: "Student Volunteer, Medical Imaging",
    period: "2019",
    summary: "Labelled MRI and fMRI landmarks for a medical-imaging research dataset.",
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  summary: string;
  details: string;
  tags: string[];
  links: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    slug: "raps",
    title: "RAPS",
    category: "Product Management",
    tagline: "Volunteers, matched. Care, coordinated.",
    summary:
      "A volunteer management system for RAPS (Regional Animal Protection Society), built with SFU Blueprint to help a Richmond animal shelter coordinate its 550+ volunteers.",
    details:
      "As VP of Product Management at SFU Blueprint, I scoped requirements with RAPS stakeholders, defined the volunteer intake and scheduling workflows, and led the team building the platform end-to-end.",
    tags: ["Product strategy", "Nonprofit", "Volunteer ops"],
    links: [
      { label: "Live project", url: "https://raps-deployment-test.onrender.com/" },
      {
        label: "Product deck",
        url: "https://docs.google.com/presentation/d/1xnGPgcqaIVIz3TXHkvm8npDcpE9H2c0bmUV6TSvKSyo/edit?usp=sharing",
      },
    ],
  },
  {
    slug: "proximo",
    title: "Proximo",
    category: "Co-founder / Product Manager",
    tagline: "Finding the way. Starting with people.",
    summary:
      "A search and rescue mobile app shaped by customer discovery, product strategy, and hands-on engineering.",
    details:
      "15+ customer interviews informed personas, requirements, and success metrics. I helped build the Flutter tracking app and pitched the venture at the Coast Capital Venture Competition, earning a top-finalist placement and $5,000 award.",
    tags: ["Customer discovery", "Flutter", "GTM"],
    links: [
      {
        label: "Pitch deck",
        url: "https://docs.google.com/presentation/d/1prQe46Yzb7cIPaJbSCJz5hWi27SiYzMC/edit?usp=sharing&ouid=109704170229649959738&rtpof=true&sd=true",
      },
      { label: "LinkedIn announcement", url: "https://www.linkedin.com/feed/update/urn:li:activity:7051675533432029185/" },
    ],
  },
  {
    slug: "mediconnect",
    title: "MediConnect",
    category: "AI / Product Development",
    tagline: "Less admin. More connection.",
    summary:
      "An AI-powered medical consultation transcription app, built with a multidisciplinary team at nwHacks 2025. Placed top 5 of 100+ teams.",
    details:
      "I led market analysis, product vision, and Figma wireframe iterations, working with designers and developers to translate the concept into a prototype using LLaMA, React, and Azure APIs. The team placed among the top five of 100+ teams for the TELUS sponsor prize.",
    tags: ["AI products", "Prototyping", "UX"],
    links: [{ label: "Devpost", url: "https://devpost.com/software/meddiconnect" }],
  },
  {
    slug: "ymca-case",
    title: "YMCA Case Competition",
    category: "Strategy / Case Competition",
    tagline: "Research to recommendation. Story to stage.",
    summary:
      "Built and presented a membership-growth strategy for YMCA BC with a multidisciplinary consulting team for the Deloitte Community Case Competition.",
    details:
      "Our October 2024 team combined market research, financial modelling, and structured storytelling into a practical set of recommendations and a compelling 20-minute presentation.",
    tags: ["Consulting", "Financial modelling", "Storytelling"],
    links: [
      { label: "Slide deck", url: "https://drive.google.com/file/d/1QxDkEk8rdcKLEIzuWtrzajzGpPzsedSX/view?usp=sharing" },
    ],
  },
];

export type Repo = {
  name: string;
  category: string;
  description: string;
  tags: string[];
  url: string;
};

export const repos: Repo[] = [
  {
    name: "Amazonia",
    category: "Web Development",
    description:
      "An Amazon-inspired e-commerce project connecting a React storefront to Firebase and Stripe. The checkout flow brings together basket state, payment integration, and order records.",
    tags: ["React", "Firebase", "Stripe"],
    url: "https://github.com/Pikanick/Amazonia",
  },
  {
    name: "Hematopoietic Cell Classification",
    category: "Applied Machine Learning",
    description:
      "A team research project exploring convolutional neural networks for white blood cell classification. Includes training, evaluation, prediction, data augmentation, and saved model weights.",
    tags: ["Python", "TensorFlow", "Keras"],
    url: "https://github.com/Pikanick/Hematopoietic-Cell-Classification",
  },
  {
    name: "Library Management Application",
    category: "Database Systems",
    description:
      "A Python and SQLite command-line application for finding, borrowing, returning, and donating library items, plus event registration.",
    tags: ["Python", "SQLite", "Data modeling"],
    url: "https://github.com/Pikanick/Library-Management-Database-Application",
  },
  {
    name: "Custom Memory Allocator",
    category: "Systems Programming",
    description:
      "A C systems project exploring First Fit, Best Fit, and Worst Fit allocation. Works with free and allocated block lists, deallocation, and memory statistics.",
    tags: ["C", "Memory management", "Operating systems"],
    url: "https://github.com/Pikanick/Multi-threaded-Memory-Allocator",
  },
];

export const funFacts: string[] = [
  "I ride my bike around the Vancouver seawall whenever I need to think.",
  "I'm rarely without an audiobook or podcast queued up — it's how most of my 'reading' happens.",
  "I'm fluent in Spanish.",
  "Lately I've been going down a rabbit hole on AI automation for small businesses.",
  "Ask me about startups. I will not shut up about it.",
];

export type FaqEntry = {
  topic: string;
  keywords: string[];
  answer: string;
};

export const faq: FaqEntry[] = [
  {
    topic: "why-product",
    keywords: ["why product", "why pm", "product management", "why not just engineering"],
    answer:
      "There's nothing more activating for me than helping figure out what people actually want — and then getting to work with talented engineers and designers to build the technology that solves it and actually improves people's lives. Engineering taught me how things work; product is where I get to help decide what's worth building in the first place.",
  },
  {
    topic: "hot-take",
    keywords: ["hot take", "opinion", "strong opinion", "unpopular opinion"],
    answer: "Gratitude is the highest form of motivation.",
  },
  {
    topic: "startups",
    keywords: ["startup", "startups", "venture", "founder"],
    answer:
      "This is my favorite rabbit hole — ask away. I've been a startup co-founder (Proximo), and lately I'm deep into how small businesses can actually use AI automation, not just talk about it.",
  },
  {
    topic: "surprising",
    keywords: ["surprising", "surprise", "didn't know", "not on linkedin", "fun fact"],
    answer:
      "I'm fluent in Spanish — it tends to surprise people who only know me from the engineering/product side.",
  },
  {
    topic: "outside-work",
    keywords: ["hobby", "hobbies", "free time", "outside work", "weekend"],
    answer:
      "I ride my bike around the Vancouver seawall, and I'm almost always mid-audiobook or mid-podcast.",
  },
];

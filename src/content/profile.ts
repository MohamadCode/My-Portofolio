// Source of truth for every fact on the site.
// Only facts Mohammed supplied belong here. Anything still unknown is a
// visible [placeholder] so it gets filled in, never guessed.

export type Link = { label: string; href: string | null };

export const profile = {
  name: "Mohammed Manla",
  firstName: "Mohammed",
  lastName: "Manla",
  location: "Jeddah, Saudi Arabia",
  email: "m-munla2004@hotmail.com",
  github: "https://github.com/MohamadCode",
  linkedin: "https://www.linkedin.com/in/mohammed-manla",
  headline: "Building AI that speaks Arabic",
  roles: [
    "Final-year CS Student at PMAU",
    "Full Stack Developer",
    "AI Engineer",
  ],
  headlineStack: [
    "Next.js",
    "React",
    "TypeScript",
    "Python",
    "PostgreSQL",
    "LLM Integration",
  ],
  bio: "I'm a final-year CS student at PMAU building applied AI: web apps where an LLM does the talking and tested code does the math. I'm looking for an AI engineering or software engineering internship.",
  lookingFor: [
    "AI engineering or software engineering internships in Saudi Arabia",
    "I want to be known as an AI software engineer: building real products on top of existing AI models and APIs.",
  ],
};

export const education = {
  degree: "B.Sc. Computer Science",
  school: "Prince Musaid bin Abdulrahman University (PMAU)",
  formerly: "Formerly Saudi Electronic University (SEU). Older certificates say SEU.",
  status: "Final-year student",
  expectedGraduation: "July 2027",
};

export type Project = {
  slug: string;
  name: string;
  arabicName?: string;
  tagline: string;
  what: string;
  ai?: string;
  role: string;
  facts?: string[];
  stack: string[];
  result?: string;
  context?: string;
  team: string;
  demo: Link;
  repo: Link;
  hue: number; // drives the card's tint and generated visual
  // Screenshots from the project's own repo (docs/screenshots), saved in
  // public/projects/<slug>/.
  screenshots?: Screenshot[];
};

export type Screenshot = { src: string; label: string; alt: string; width: number; height: number };

export const projects: Project[] = [
  {
    slug: "murshid",
    name: "Murshid",
    arabicName: "مُرشد",
    tagline: "Arabic-first student-success platform",
    what: "One bilingual app for university students, built right-to-left first. It combines advising with an early-warning risk score, clash-free timetables, career readiness (internship matching, 7 career paths, a CV builder with gap analysis), wellbeing and campus services. It also has workspaces for advisors, counsellors, campus security and employers.",
    ai: "A Claude tool-use agent with 16 tools. The model picks tools and explains. Grades, risk scores, match scores and timetables come from plain TypeScript, so it can't make up numbers.",
    role: "Frontend lead and backend developer",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "PostgreSQL",
      "PGlite",
      "Supabase",
      "Claude API",
      "Vercel",
    ],
    result:
      "FARQ Hackathon 2026 finalist. Top 25 teams out of 650+ participants. Al Yamamah University, Khobar, 5 October 2026.",
    team: "Team of 4: Ali Alwosaibi (team lead, backend), Mohammed Alrazihan (database and security), Amjad Alzahrani (original idea and solution design), and me (frontend lead, backend).",
    demo: { label: "Live demo", href: "https://murshid-rose.vercel.app" },
    repo: { label: "Repo", href: "https://github.com/MohamadCode/murshid" },
    hue: 150,
    screenshots: [
      { src: "/projects/murshid/landing.webp", label: "Landing", alt: "Murshid landing page in Arabic, with the services listed below the headline", width: 1440, height: 900 },
      { src: "/projects/murshid/dashboard.webp", label: "Student dashboard", alt: "Murshid student dashboard showing GPA, completed hours, career readiness and upcoming dates", width: 1440, height: 900 },
      { src: "/projects/murshid/advising.webp", label: "Advising", alt: "Murshid academic advising page with the risk indicator, suggested courses and a GPA calculator", width: 1440, height: 900 },
      { src: "/projects/murshid/advisor.webp", label: "Advisor view", alt: "Murshid advisor workspace listing students ranked by early-warning risk", width: 1440, height: 900 },
      { src: "/projects/murshid/admin.webp", label: "Admin", alt: "Murshid admin dashboard with platform usage numbers and the spread of student risk levels", width: 1440, height: 900 },
      { src: "/projects/murshid/partners.webp", label: "Employers", alt: "Murshid employer portal with posted internships and applicants ranked by match score", width: 1440, height: 900 },
    ],
  },
  {
    slug: "explore-saudi",
    name: "Explore Saudi",
    arabicName: "اكتشف المملكة",
    tagline: "Bilingual AI trip planner",
    what: "Turns a free-text request in Arabic (including Saudi dialect) or English into a costed, day-by-day itinerary for 8 Saudi cities, within the traveller's budget. It plans 1 to 7 days for 1 to 12 travellers.",
    ai: "Claude Haiku 4.5 fills a strict, range-checked schema through tool use. A deterministic planner builds and prices the plan. Claude's reply is shown only if every place and number matches the plan. A rule-based fallback runs when the AI is unavailable.",
    role: "Front-end and back-end features, the AI integration and its reply check, the automated tests, the interactive maps (Arabic/English vector maps, light and dark themes, 3D view, \"Play the day\" route tour) and the hotel price comparison. I also wrote report chapters 4 to 6 and the full UML set.",
    facts: [
      "193 of 248 hotels link directly to Booking.com or Expedia",
      "Live prices via Google Hotels",
      "72 tests, including a 2,000-scenario planner sweep",
      "Python/JavaScript parity check: 153 of 153",
    ],
    stack: [
      "Python",
      "Flask",
      "SQLite",
      "JavaScript",
      "MapLibre GL JS",
      "Claude API",
      "Vercel",
    ],
    context:
      "Senior Project I and II, Feb to Dec 2026, supervised by Dr. Hamed Alsufyani.",
    team: "Team of 5: Ali Alwosaibi (team lead), Mohammed Manla, Meshari Aljohani, Mohammed Alghamdi, Bassam Almaydhan.",
    demo: { label: "Live demo", href: "https://explore-ksa-seven.vercel.app" },
    repo: { label: "Repo", href: "https://github.com/MohamadCode/explore-ksa" },
    hue: 32,
    screenshots: [
      { src: "/projects/explore-saudi/home.webp", label: "City page", alt: "Explore Saudi Riyadh page with a free-text box to describe a trip", width: 1280, height: 800 },
      { src: "/projects/explore-saudi/plan.webp", label: "Trip plan", alt: "Explore Saudi day-by-day Riyadh plan with a budget breakdown and a route map", width: 1280, height: 800 },
      { src: "/projects/explore-saudi/plan-budget.webp", label: "Budget", alt: "Explore Saudi plan for 2 people in Riyadh, costed at SAR 1,655 against a SAR 3,000 budget", width: 1280, height: 800 },
      { src: "/projects/explore-saudi/places.webp", label: "Places", alt: "Explore Saudi list of places to visit in Riyadh beside a map", width: 1280, height: 800 },
      { src: "/projects/explore-saudi/stay.webp", label: "Stay", alt: "Explore Saudi hotel list for Riyadh with booking and price comparison links", width: 1280, height: 800 },
      { src: "/projects/explore-saudi/food.webp", label: "Food", alt: "Explore Saudi list of restaurants and cafés in Jeddah with prices per person and a map", width: 1280, height: 800 },
    ],
  },
  {
    slug: "mraqib",
    name: "Mraqib",
    arabicName: "مرقاب",
    tagline: "AI academic advisor, ITU AI hackathon",
    what: "An AI-powered academic advisor platform based on the ITU-T Y.3172 standard. The idea later grew into Murshid.",
    role: "Chatbot and dashboard UI, the proactive alert engine, and the system architecture diagram.",
    stack: [],
    team: "Team of 4.",
    // TODO(Mohammed): add the demo and repo links.
    demo: { label: "Live demo", href: null },
    repo: { label: "Repo", href: null },
    hue: 265,
  },
];

export type CourseProject = {
  code: string;
  name: string;
  arabicName?: string;
  summary: string;
  stack: string;
  include: boolean;
};

export const courseProjects: CourseProject[] = [
  {
    code: "CS362",
    name: "Movie Recommendation System",
    summary: "Python recommender on the MovieLens 100K dataset, with report and demo.",
    stack: "Python",
    include: true,
  },
  {
    code: "CS477",
    name: "PL/0 Compiler",
    summary: "I built the scanner (lexical analysis). A teammate built the parser.",
    stack: "Python",
    include: true,
  },
  {
    code: "CS475",
    name: "Monjez",
    arabicName: "منجز",
    summary: "Arabic Android homework organizer. Team project.",
    stack: "Java / SQLite",
    include: true,
  },
  {
    code: "SEU",
    name: "SEU Smart Campus",
    summary:
      "Bilingual prototype for tracking grades for students and advisors, with a rule-based chatbot.",
    stack: "HTML / JavaScript",
    // TODO(Mohammed): confirm whether to include, then set to true.
    include: false,
  },
];

export const honors = [
  {
    title: "FARQ Hackathon 2026 Finalist",
    detail: "Al Yamamah University",
    date: "October 2026",
  },
  {
    title: "Universities League Champion (League of Legends)",
    detail: "With my university team",
    date: "2026",
  },
];

export const certifications = [
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "IBM SkillsBuild",
    date: "14 Dec 2026",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "AI",
    items: [
      "LLM tool use",
      "Claude API",
      "Prompt engineering",
      "LLM output validation",
      "Generative AI",
    ],
  },
  {
    group: "Web",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    group: "Backend & data",
    items: ["Python", "Flask", "PostgreSQL", "SQLite", "SQL", "REST APIs"],
  },
  { group: "Mobile", items: ["Android (Java)"] },
  { group: "Tools", items: ["Git", "GitHub", "Vercel"] },
  {
    group: "Design",
    items: [
      "UML (use-case, component, deployment, sequence, class, ER)",
      "HCI",
    ],
  },
  { group: "Languages", items: ["Arabic", "English"] },
];

export const profile = {
  name: "Tejaswi P",
  surname: "Sagar",
  roles: ["Frontend Engineer", "React & Next.js Dev", "Vue.js Specialist", "Hackathon Hacker"],
  location: "Bengaluru, India",
  email: "tejaswip0811@gmail.com",
  summary:
    "Software Engineer with 3.2 years of experience building responsive, high-performance web apps with React, Next.js and Vue. I turn complex UI problems into interfaces people actually enjoy using.",
  resume: "/Tejaswi_FrontEnd_Resume.pdf",
  whatsapp: "916363151733",
  links: {
    github: "https://github.com/tejaswip08",
    linkedin: "https://www.linkedin.com/in/tejaswi-sagar",
    devpost: "https://devpost.com/tejaswip0811",
  },
};

export const stats = [
  { value: 3.2, suffix: "+", label: "Years building for the web", decimals: 1 },
  { value: 5, suffix: "", label: "Hackathons shipped", decimals: 0 },
  { value: 875, suffix: "+", label: "Contributions this year", decimals: 0 },
  { value: 1, suffix: "", label: "App live on Google Play", decimals: 0 },
];

export const experience = [
  {
    company: "Mobil80 Solutions and Services Pvt. Ltd.",
    role: "Software Engineer",
    period: "Oct 2023 – Present",
    place: "Bengaluru · On-site",
    points: [
      "Develop responsive web applications with Vue.js, Vuex and Vuetify for multiple client projects.",
      "Integrate GraphQL and REST APIs for seamless communication between frontend and backend services.",
      "Work with clients and cross-functional teams to turn requirements into scalable frontend solutions.",
      "Optimise performance and UX by hunting down UI and functionality issues.",
      "Build reusable components, dynamic UI rendering, state management and API layers.",
    ],
    highlight: {
      title: "ServiceWRK",
      stack: ["Vue 3", "Vuetify", "Vuex", "GraphQL", "REST", "AWS Cognito"],
      text: "A ticket management platform for customer products, dealers, purchase orders, users and service tickets — real-time updates, advanced search filters, detailed ticket history and role-based access with AWS Cognito.",
    },
  },
];

export type Project = {
  name: string;
  tagline: string;
  event: string;
  badge?: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
  accent: "lime" | "violet" | "pink" | "sky";
  emoji: string;
  logo: string;
  featured?: boolean;
  video?: string;
};

export const projects: Project[] = [
  {
    name: "CodeBridge",
    tagline: "Ask the teammate who already solved it.",
    event: "RevenueCat Shipaton 2026",
    badge: "Shortlisted · later selection round",
    description:
      "An internal Q&A app for dev teams. Post a question with screenshots, let AI route it to the right colleague, and get answers as text, photos or voice notes. Helpers climb a 3D leaderboard. Used daily inside our own company. It was my first React Native app: I picked it up for the hackathon, and my React background made it surprisingly quick to design and build the whole mobile UI — glass design, custom floating tab bar, flying bee mascot and animated onboarding.",
    stack: ["React Native", "Expo", "TypeScript", "Reanimated", "AWS Amplify", "OneSignal", "RevenueCat"],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.tejaswisagar.myloginapptwo" },
      { label: "Shipaton App Store", href: "https://apps.shipaton.com/app/codebridge" },
      { label: "Devpost", href: "https://devpost.com/software/codebridge-6wytns" },
    ],
    accent: "lime",
    emoji: "🐝",
    logo: "/logos/codebridge.png",
    featured: true,
    video: "newwEc4QwTs",
  },
  {
    name: "Tabpire",
    tagline: "Your tabs are draining you. Stake them.",
    event: "Kiroween 2026",
    description:
      "A Chrome & Firefox new-tab extension where every open tab is a vampire in a 3D graveyard. Idle tabs go pale and starve — stake, coffin or crypt them to reclaim memory.",
    stack: ["React 19", "TypeScript", "Three.js", "WXT", "Vitest"],
    links: [
      { label: "Live demo", href: "https://tejaswip08.github.io/kiroween-tabpire/" },
      { label: "GitHub", href: "https://github.com/tejaswip08/kiroween-tabpire" },
      { label: "Devpost", href: "https://devpost.com/software/tabpire" },
    ],
    accent: "pink",
    emoji: "🧛",
    logo: "/logos/tabpire.png",
    video: "NyHaELa8cZQ",
  },
  {
    name: "Haunt for Alexa+",
    tagline: "Horror stories you talk your way through.",
    event: "Amazon Developer Hackathon",
    description:
      "Say one sentence and an AI narrator writes, voices and branches a horror story around every answer you give. A self-hosted MCP server with an Echo Show simulator in the browser.",
    stack: ["TypeScript", "MCP", "Amazon Bedrock", "Polly", "Alexa+"],
    links: [
      { label: "Live", href: "https://haunt-alexa.vercel.app" },
      { label: "GitHub", href: "https://github.com/tejaswip08/haunt-alexa" },
      { label: "Devpost", href: "https://devpost.com/software/haunt-storytelling" },
    ],
    accent: "violet",
    emoji: "👻",
    logo: "/logos/haunt.svg",
    video: "N5dXm8s0-ck",
  },
  {
    name: "Hush",
    tagline: "A daily stealth heist in your Reddit feed.",
    event: "Reddit's Game of the Day Hackathon",
    description:
      "One new hand-made 3D puzzle every night. Slip past the guards, do the job, don't get seen — played right inside Reddit.",
    stack: ["TypeScript", "Three.js", "Reddit Devvit"],
    links: [
      { label: "Play on Reddit", href: "https://www.reddit.com/r/hush_heist_dev/" },
      { label: "GitHub", href: "https://github.com/tejaswip08/hush-heist-reddit" },
    ],
    accent: "sky",
    emoji: "🕵️",
    logo: "/logos/hush.png",
  },
];

export const skills: { group: string; note?: string; items: string[] }[] = [
  { group: "Frontend", items: ["React.js", "Next.js", "Vue 2 & 3", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"] },
  { group: "Mobile (exploring)", note: "Picked up React Native for a hackathon — shipped CodeBridge to Google Play and found that my React skills carry over really well.", items: ["React Native", "Expo", "Expo Router", "Reanimated"] },
  { group: "UI", items: ["Tailwind CSS", "MUI", "Vuetify", "Bootstrap", "Motion", "Three.js"] },
  { group: "State & Data", items: ["Redux", "Vuex", "Context API", "GraphQL", "REST APIs"] },
  { group: "Cloud & Tools", items: ["AWS Amplify", "AWS Cognito", "Razorpay", "RevenueCat", "OneSignal", "Git", "Vite", "Webpack"] },
];

export const marquee = ["React", "Next.js", "Vue", "React Native", "TypeScript", "GraphQL", "Tailwind", "Three.js", "AWS", "Expo", "Motion", "MCP"];

export const education = [
  { school: "N M A M Institute of Technology, Udupi", degree: "B.E. Electronics & Communication Engineering", period: "2020 – 2023" },
  { school: "Sanjay Memorial Polytechnic", degree: "Diploma in Electronics & Communication Engineering", period: "2017 – 2020" },
];

export const hobbies = [
  { emoji: "💻", label: "Coding side projects" },
  { emoji: "📚", label: "Reading" },
  { emoji: "🎤", label: "Singing" },
  { emoji: "🏍️", label: "Bike rides" },
  { emoji: "✈️", label: "Travelling" },
];

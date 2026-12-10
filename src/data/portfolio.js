export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const profile = {
  name: "Siphiwayinkhosi Mahlalela",
  role: "Software Engineer · Web Developer · AI Automation Builder",
  location: "Eswatini",
  email: "siphiwayinkhosi.mahlalela9646@gmail.com",
  linkedIn: "https://www.linkedin.com/in/siphiwayinkhosi-mahlalela-4a3539274/",
  github: "https://github.com/Siphiwayinkhosi",
  cv: asset("files/siphiwayinkhosi-mahlalela-cv.pdf"),
  phoneNumbers: [
    { label: "Phone", display: "+268 7847 3557", href: "tel:+26878473557" },
    { label: "Alternate phone", display: "+268 7939 5882", href: "tel:+26879395882" },
  ],
};

export const featuredProject = {
  name: "WhatsApp CRM",
  category: "Internal tool · Messaging operations",
  status: "Internal application",
  tone: "crm",
  summary: "A shared inbox that helps a team manage WhatsApp conversations, see who needs a reply, and keep track of follow-ups.",
  problem: "The team needed a shared view of conversations, unread messages, and the tasks that follow a customer enquiry.",
  contribution: "I built a team dashboard, shared inbox, contact records, follow-up tasks, and a composer for approved message templates. The original integration used Twilio to receive inbound messages and delivery updates. The standalone app uses the Meta WhatsApp API and stores its records in PostgreSQL.",
  value: "Teammates can see the context of a conversation, spot messages awaiting a reply, and track the next step alongside the inbox.",
  stack: ["React", "Node.js", "PostgreSQL", "Twilio", "Meta WhatsApp API"],
};

const projects = [
  {
    name: "Kintscher Immobilien",
    category: "Real estate · Website and SEO",
    status: "Client platform",
    tone: "sage",
    summary: "A property website with city-specific landing pages and a simpler path from search to enquiry.",
    problem: "The site needed to make property and service information easier to find, both on the site and in local search.",
    contribution: "I built and refined React/Vite pages, city-specific landing pages, blog structure, enquiry forms, and cookie flows, and improved page performance.",
    value: "Visitors can move from a local search to relevant property information and an enquiry form.",
    stack: ["React", "Vite", "Technical SEO", "Performance"],
    preview: {
      src: "images/project-kintscher-preview.webp",
      alt: "Kintscher Immobilien property listings and search filters",
    },
    live: "https://kintscher-immobilien.de/",
  },
  {
    name: "Mtseku Transport",
    category: "Transport · Website and local SEO",
    status: "Live website",
    tone: "sand",
    summary: "A service-led website for airport transfers, shuttles, private hire, and business travel in South Africa.",
    problem: "Customers needed to find the right transport service and start a booking enquiry in Cape Town or Johannesburg.",
    contribution: "I designed and developed the site, organized service and location content for local search, and built WhatsApp booking and contact flows.",
    value: "Customers can identify the service they need and start a booking conversation from the site.",
    stack: ["React", "Vite", "Local SEO", "Conversion UX"],
    preview: {
      src: "images/project-mtseku-preview.webp",
      alt: "Mtseku Transport homepage featuring airport transfers and a booking form",
    },
    live: "https://www.mtsekutransport.co.za/",
  },
  {
    name: "Internal Phone Application",
    category: "Internal tool · Telephony",
    status: "Internal application",
    tone: "lavender",
    summary: "A calling tool for international calls with caller numbers selected by country.",
    problem: "The team needed to place international calls through different caller numbers from one workspace.",
    contribution: "I connected the calling interface to telephony APIs and built caller ID selection, call controls, recent calls, and operational logging.",
    value: "The team can choose the appropriate caller number and manage international calls from a single interface.",
    stack: ["React", "VoIP APIs", "Caller ID routing"],
    preview: {
      src: "images/project-phone-app-preview.svg",
      alt: "Illustration of the internal calling application showing caller ID selection and a dial pad",
    },
  },
  {
    name: "OpenClaw Automation Gateway",
    category: "Automation · Operations",
    status: "Internal automation",
    tone: "slate",
    summary: "An operations gateway running 24/7 on a VPS to generate reports, monitor websites, and route alerts.",
    problem: "Recurring checks and reports were spread across email, files, and team communication channels.",
    contribution: "I configured OpenClaw on a VPS and connected cron jobs, Python scripts, Gmail, Google Drive, Slack, and Telegram for monitoring, meeting summary alerts, and Friday PDF reports.",
    value: "Routine checks run in the background and reports and alerts reach the channels the team already uses.",
    stack: ["OpenClaw", "VPS", "Cron", "Python", "Slack", "Gmail"],
    preview: {
      gallery: [
        { src: "images/project-openclaw-drive-preview.svg", alt: "Illustration of Google Drive automation alerts" },
        { src: "images/project-openclaw-search-preview.svg", alt: "Illustration of an OpenClaw search and monitoring workflow" },
        { src: "images/project-openclaw-report-preview.svg", alt: "Illustration of a scheduled OpenClaw report" },
      ],
    },
  },
];

export const projectGroups = [
  { id: "client-websites", title: "Client websites", projects: projects.slice(0, 2) },
  { id: "internal-tools", title: "Internal tools and automation", projects: [featuredProject, ...projects.slice(2)] },
];

export const services = [
  {
    title: "Websites & Landing Pages",
    description:
      "Modern, responsive, SEO-aware websites designed to build trust and turn attention into action.",
    tags: ["Responsive UX", "Performance", "Conversion"],
  },
  {
    title: "Internal Business Systems",
    description:
      "Dashboards, inventory tools, finance flows, and operational systems that make day-to-day work clearer.",
    tags: ["Dashboards", "Workflows", "Operations"],
  },
  {
    title: "AI Automation",
    description:
      "Practical automations for meetings, email, reporting, AI agents, and connected developer workflows.",
    tags: ["OpenAI", "Agents", "MCP"],
  },
  {
    title: "SEO & Online Presence",
    description:
      "Technical SEO, structured content, local search strategy, and performance improvements built into the product.",
    tags: ["Local SEO", "Content", "Web quality"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "Vite",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Responsive design",
      "UI design",
      "Design systems",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express",
      "REST APIs",
      "Authentication",
      "MongoDB",
      "PostgreSQL basics",
    ],
  },
  {
    title: "AI & Automation",
    skills: [
      "OpenAI API",
      "Whisper",
      "AI agents",
      "Meeting summarization",
      "MCP workflows",
      "Codex",
      "Cursor",
      "Claude Code",
      "OpenCode",
      "OpenClaw",
    ],
  },
  {
    title: "Tools & Delivery",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "Linux / Ubuntu",
      "AWS",
      "VPS hosting",
      "Hostinger",
      "Vercel",
    ],
  },
  {
    title: "SEO & Web Quality",
    skills: [
      "Technical SEO",
      "Page speed",
      "Structured content",
      "Accessible UX",
      "Local SEO",
    ],
  },
  {
    title: "Product Practice",
    skills: [
      "Problem solving",
      "Product thinking",
      "Product design",
      "Client communication",
      "Debugging",
      "Documentation",
      "Business understanding",
    ],
  },
];

export const experience = [
  {
    period: "Now",
    title: "Software Engineer / Web Developer",
    context: "Independent projects & client work",
    description:
      "I work across websites, internal tools, SEO, deployment, and full-stack product foundations, adapting the solution to the real business need.",
  },
  {
    period: "Current focus",
    title: "AI & Automation Builder",
    context: "Applied AI workflows",
    description:
      "I build practical systems around transcription, summarization, email, MCP connections, and AI-assisted developer workflows.",
  },
  {
    period: "Product work",
    title: "Operations & Workflow Design",
    context: "Internal business applications",
    description:
      "I help shape transaction-heavy flows with attention to permissions, usability, data integrity, and clear operational states.",
  },
];

export const recruiterPoints = [
  "I build and ship software for real projects.",
  "I understand both code and business goals.",
  "I can work across frontend, backend, automation, SEO, and deployment.",
  "I learn fast, debug methodically, and document the work.",
  "I care about usability, performance, and maintainable structure.",
];

export const clientServices = [
  "Business websites",
  "Landing pages",
  "Internal dashboards",
  "AI workflow automation",
  "Meeting summary systems",
  "SEO & online visibility",
];

export const storyChapters = [
  {
    label: "The beginning",
    title: "I started with the web.",
    text: "Each page taught me that a good interface is a chain of decisions: hierarchy, speed, clarity, accessibility, and what the user needs next.",
  },
  {
    label: "The shift",
    title: "Then I looked behind the screen.",
    text: "The more I built, the more I cared about the systems underneath: APIs, authentication, data, deployment, workflows, and how the business actually operates.",
  },
  {
    label: "The focus now",
    title: "I build around how people work.",
    text: "Today I combine software, product thinking, SEO, and AI automation to turn rough ideas and slow processes into practical tools people can use.",
  },
];

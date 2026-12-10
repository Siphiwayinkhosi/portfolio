export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const profile = {
  name: "Siphiwayinkhosi Mahlalela",
  location: "Eswatini",
  email: "siphiwayinkhosi.mahlalela9646@gmail.com",
  linkedIn: "https://www.linkedin.com/in/siphiwayinkhosi-mahlalela-4a3539274/",
  github: "https://github.com/Siphiwayinkhosi",
  cv: asset("files/siphiwayinkhosi-mahlalela-cv.pdf"),
  phoneNumbers: [
    { display: "+268 7847 3557", href: "tel:+26878473557" },
    { display: "+268 7939 5882", href: "tel:+26879395882" },
  ],
};

export const featuredProject = {
  name: "WhatsApp CRM",
  category: "Internal tool · Messaging operations",
  tone: "crm",
  summary: "A shared inbox that helps a team manage WhatsApp conversations, see who needs a reply, and keep track of follow-ups.",
  problem: "The team needed a shared view of conversations, unread messages, and the tasks that follow a customer enquiry.",
  contribution: "I built a team dashboard, shared inbox, contact records, follow-up tasks, and a composer for approved message templates. The original integration used Twilio to receive inbound messages and delivery updates. The standalone app uses the Meta WhatsApp API and stores its records in PostgreSQL.",
  value: "Teammates can see the context of a conversation, spot messages awaiting a reply, and track the next step alongside the inbox.",
  stack: ["React", "Node.js", "PostgreSQL", "Twilio", "Meta WhatsApp API"],
};

export const projects = [
  {
    name: "Kintscher Immobilien",
    category: "Real estate · Website and SEO",
    tone: "sage",
    summary: "A property website with city-specific landing pages and a simpler path from search to enquiry.",
    problem: "The site needed to make property and service information easier to find, both on the site and in local search.",
    contribution: "I built and refined React pages, local landing pages, blog structure, enquiry forms, cookie flows, and page performance.",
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
    tone: "slate",
    summary: "An operations gateway that runs scheduled reports, checks websites, and sends alerts.",
    problem: "Recurring checks and reports were spread across email, files, and team communication channels.",
    contribution: "I configured OpenClaw on a VPS and connected cron jobs, Python scripts, Gmail, Google Drive, Slack, and Telegram for monitoring, meeting summaries, and weekly PDF reports.",
    value: "Routine checks run in the background and reports and alerts reach the channels the team already uses.",
    stack: ["OpenClaw", "Python", "Cron", "VPS"],
    preview: {
      gallery: [
        { src: "images/project-openclaw-drive-preview.svg", alt: "Illustration of Google Drive automation alerts" },
        { src: "images/project-openclaw-search-preview.svg", alt: "Illustration of an OpenClaw search and monitoring workflow" },
        { src: "images/project-openclaw-report-preview.svg", alt: "Illustration of a scheduled OpenClaw report" },
      ],
    },
  },
];

export const services = [
  { title: "Websites and search", description: "Responsive websites, landing pages, and technical SEO." },
  { title: "Internal software", description: "Dashboards, communication tools, and operational workflows." },
  { title: "AI and automation", description: "Transcription, meeting summaries, reporting, and connected workflows." },
];

export const skillGroups = [
  { title: "Frontend", tools: "React, Next.js, TypeScript, Vite, GSAP" },
  { title: "Backend", tools: "Node.js, Express, REST APIs, PostgreSQL" },
  { title: "Automation", tools: "OpenAI API, Whisper, OpenClaw, Python" },
  { title: "Delivery", tools: "Git, Docker, Linux, AWS" },
];

export const experience = [{ context: "Independent projects and client work" }];

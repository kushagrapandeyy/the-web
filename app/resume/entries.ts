export type Entry = {
  name: string;
  role: string;
  period: string;
  location?: string;
  href?: string;
  repository?: string;
  highlights: string[];
  webOnly?: boolean;
};

export const experience: Entry[] = [
  {
    name: "Better Financial Corporation",
    role: "Software Engineer, Brand & Marketing",
    period: "Oct 2026 – Present",
    location: "New York, NY",
    highlights: [
      "Launched a publishing platform for two brands across eight social networks. Marketers approve, schedule and track posts in a single React, TypeScript and Express app.",
      "Built a no-code workflow engine with 10 trigger types and up to 30 steps per workflow. Node.js workers use PostgreSQL to prevent duplicate runs and resume delayed jobs.",
      "Connected analytics from four networks to OAuth-secured MCP tools so marketers can find top posts, draft follow-ups with AI and route them for approval.",
    ],
  },
  {
    name: "Firmlytic Solutions",
    role: "Founder",
    period: "Jan 2024 – Present",
    location: "New Delhi, India",
    href: "/projects/firmlyticSolutions",
    highlights: [
      "Built Sainya Mitra with a law practice using React, Node.js and AWS. The beta tracks 1,000+ registered cases, including matters before India’s High Courts and Supreme Court.",
      "Linked case intake to client account creation and organized evidence and filings on one timeline. Integrated Claude and OpenAI for document summaries and tagging.",
      "Manage releases and investigate issues with Sentry and CloudWatch. Added unit and integration tests, configured least-privilege IAM policies and deployed Cloudflare WAF.",
    ],
  },
  {
    name: "Arizona State University",
    role: "Production Assistant, Enterprise Brand & Strategy Management",
    period: "Oct 2024 – May 2026",
    location: "Tempe, AZ",
    highlights: ["Supported production handoffs using Wrike, AudioNetwork and SRT caption files. Proposed network storage for sharing media across the team."],
    webOnly: true,
  },
  {
    name: "SS Pandey & Associates",
    role: "Junior Developer",
    period: "Aug 2023 – Jan 2024",
    location: "New Delhi, India (Hybrid)",
    href: "/projects/sspandey",
    highlights: [
      "Built Java and Spring Boot REST APIs with JWT authorization so staff could access legal files remotely while retaining the firm’s existing cloud and on-premises storage.",
      "Cached court schedules, legal references and templates to reduce repeated archive reads, increasing system throughput by 30%.",
    ],
  },
  {
    name: "CyberSophy",
    role: "Software Intern",
    period: "Jun 2023 – Aug 2023",
    location: "Hyderabad, India",
    highlights: [
      "Built a Python pipeline with Selenium and BeautifulSoup that processed 10,000+ profiles daily. Redesigned the MongoDB schema, indexed records and added deduplication.",
    ],
  },
];

export const projects: Entry[] = [
  {
    name: "Passport",
    role: "Open-source SEC filing verifier",
    period: "Nov 2026",
    href: "/projects/passport",
    repository: "https://github.com/kushagrapandeyy/PassPort",
    highlights: [
      "Built a Python CLI and API that check revenue and operating income against SEC filings available on a chosen date. The verifier cites the exact statement cell or flags uncertain matches for review.",
      "Tested a read-only assistant in 14 scripted scenarios, including one where the source filing changed but the amount stayed the same.",
    ],
  },
  {
    name: "Lyra",
    role: "Primary engineer, sponsored ASU capstone",
    period: "Aug 2025 – May 2026",
    href: "/projects/Capstone",
    highlights: [
      "Led engineering on a four-person team and served as the sponsor’s technical contact. Implemented and tested weighted matching in FastAPI, built WebSocket chat and deployed the app to Vercel and Render.",
    ],
  },
  {
    name: "Grocery Price Tracker",
    role: "Database management project",
    period: "Jan 2025 – May 2025",
    href: "/projects/priceTracker",
    highlights: ["Collected prices from 50+ sources to compare a grocery basket across stores. Used indexed SQL queries and caching for comparisons and tested alerts with simulated price changes."],
    webOnly: true,
  },
  {
    name: "Sales Analytics Dashboard",
    role: "Developer and data analyst",
    period: "Sep 2024",
    href: "/projects/salesExplorer",
    highlights: ["Analyzed retail data with Pandas and NumPy and built React and D3.js charts to show seasonality and compare regions."],
    webOnly: true,
  },
];

export const courses = [
  { name: "Vertex Pipelines: Qwik Start", url: "https://coursera.org/share/5a994ca1be192c787bc488cc9c37eade" },
  { name: "Introduction to Docker", url: "https://coursera.org/share/756528e70c349650df8df12d756e23d6" },
];

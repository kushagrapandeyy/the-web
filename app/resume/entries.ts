export type Entry = {
  name: string;
  role: string;
  period: string;
  location?: string;
  href?: string;
  repository?: string;
  highlights: string[];
};

export const experience: Entry[] = [
  {
    name: "Better Financial Corporation",
    role: "Software Engineer, Brand & Marketing",
    period: "Oct 2026 – Present",
    location: "New York, NY",
    highlights: [
      "Partnered with marketers and engineers to launch a publishing platform for two brands. Built approval, scheduling and delivery tracking in React, TypeScript and Express.",
      "Built a no-code workflow engine with 10 trigger types and up to 30 steps per workflow. Node.js workers use PostgreSQL to prevent duplicate runs and resume delayed jobs.",
      "Connected analytics from four networks to OAuth-secured MCP tools so marketers can find top posts, draft follow-ups with AI and route them for approval.",
    ],
  },
  {
    name: "Firmlytic Solutions Private Limited",
    role: "Founder",
    period: "Jan 2024 – Present",
    location: "New Delhi, India",
    href: "/projects/firmlyticSolutions",
    highlights: [
      "Worked with a law practice to build a case management platform in React and Node.js on AWS. The beta tracks 1,000+ registered cases, including matters before India’s High Courts and Supreme Court.",
      "Built a deterministic workflow engine that links client records, evidence and filings from intake to judgment. Integrated Claude and OpenAI to summarize and tag documents.",
      "Configured least-privilege AWS IAM policies and Cloudflare WAF. Used Sentry and CloudWatch to diagnose production issues. A small engineering team now manages daily operations.",
    ],
  },
  {
    name: "SS Pandey & Associates",
    role: "Junior Developer",
    period: "Aug 2023 – Jan 2024",
    location: "New Delhi, India (Hybrid)",
    href: "/projects/sspandey",
    highlights: [
      "Built Java and Spring Boot REST APIs with JWT authorization so staff could access confidential files remotely across cloud and on-premises storage.",
      "Cached court schedules, legal references and templates to cut repeated archive reads, raising throughput by 30%.",
    ],
  },
  {
    name: "CyberSophy",
    role: "Software Intern",
    period: "Jun 2023 – Aug 2023",
    location: "Hyderabad, India",
    highlights: [
      "Built a Python pipeline with Selenium and BeautifulSoup that processed 10,000+ profiles daily. Redesigned the MongoDB schema, deduplicated records and added indexes for faster lookups.",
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
      "Built a Python CLI and API to verify revenue and operating income against SEC filings available on a chosen date. Each result cites the original statement cell or flags an uncertain match for review.",
      "Tested a read-only assistant in 14 scenarios, including one where the filing changed but the amount stayed the same.",
    ],
  },
  {
    name: "Lyra",
    role: "Dating app, sponsored ASU capstone",
    period: "Aug 2025 – May 2026",
    href: "/projects/Capstone",
    highlights: [
      "Led engineering on a four-person team and served as the sponsor’s technical contact. Implemented and tested weighted matching in FastAPI, built WebSocket chat and deployed to Vercel and Render.",
    ],
  },
  {
    name: "Grocery Price Tracker",
    role: "Price monitoring and alerts",
    period: "Jan 2025 – May 2025",
    href: "/projects/priceTracker",
    highlights: [
      "Collected prices from 50+ sources to compare the same basket across stores. Used indexed SQL queries and caching for comparisons and tested alerts with simulated price changes.",
    ],
  },
];

export const courses = [
  {
    name: "Vertex Pipelines: Qwik Start",
    url: "https://coursera.org/share/5a994ca1be192c787bc488cc9c37eade",
    detail: "Automated model training, evaluation and conditional deployment with Kubeflow.",
  },
  {
    name: "Introduction to Docker",
    url: "https://coursera.org/share/756528e70c349650df8df12d756e23d6",
    detail: "Built images, managed registries and ran containerized applications.",
  },
];

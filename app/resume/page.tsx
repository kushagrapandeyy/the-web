import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { resumeSummary, technicalSkills } from "../profile";
import { PrintButton } from "./print-button";
import { ResumeNavigation } from "./resume-navigation";
import { ResumeCaseLink, ResumeEntry, ResumeSkill } from "./resume-motion";
import { experience, projects, courses, type Entry } from "./entries";

export const metadata = {
  title: "Kushagra Pandey | Software Engineer Resume",
  description: resumeSummary,
};

// Keep print focused on the languages and tools used in the selected work.
const featuredSkills = [
  ["Languages", ["TypeScript", "JavaScript", "Python", "Java", "SQL"]],
  ["Frameworks and APIs", ["React", "Next.js", "Node.js", "Express", "FastAPI", "Spring Boot", "REST APIs", "WebSockets", "OAuth", "MCP"]],
  ["Data and infrastructure", ["PostgreSQL", "DuckDB", "MongoDB", "AWS EC2", "Lambda", "Docker", "GitHub Actions", "CloudWatch"]],
] as const;

function Entries({ entries }: { entries: Entry[] }) {
  return (
    <div className="space-y-10">
      {entries.map(entry => (
        <ResumeEntry key={entry.name} className={entry.webOnly ? "print:hidden" : ""}>
          <div className="resume-row grid gap-3 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-6">
            <div className="resume-period pt-1 text-xs font-medium leading-6 tabular-nums text-muted">{entry.period}</div>
            <div className="resume-details min-w-0 border-l border-paper/15 pl-5 sm:pl-6">
              <div className="resume-title flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                <h3 className="text-xl font-semibold tracking-tight text-paper sm:text-2xl">
                  {entry.href ? <ResumeCaseLink href={entry.href}>{entry.name}</ResumeCaseLink> : entry.name}
                </h3>
                {entry.repository && (
                  <a href={entry.repository} target="_blank" rel="noopener noreferrer" className="text-link text-xs">
                    Source code <ArrowUpRight aria-hidden="true" size={14} className="print:hidden" />
                  </a>
                )}
              </div>
              <div className="resume-meta mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <p className="font-medium leading-6 text-paper">{entry.role}</p>
                {entry.location && <span className="text-sm text-muted">{entry.location}</span>}
              </div>
              <ul className="mt-4 list-disc pl-4 text-[0.95rem] leading-7 text-secondary marker:text-accent-300">
                {entry.highlights.map(bullet => <li key={bullet}>{bullet}</li>)}
              </ul>
            </div>
          </div>
        </ResumeEntry>
      ))}
    </div>
  );
}

export default function ResumePage() {
  return (
    <main id="main-content" className="resume page-width pb-24 pt-24 sm:pt-28">
      <header className="resume-heading border-b border-line pb-7">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="resume-identity flex flex-col-reverse gap-3">
            <h1 className="font-display text-[clamp(2.35rem,5vw,4.5rem)] leading-none tracking-tight text-paper">Kushagra Pandey</h1>
            <p className="text-sm font-medium text-accent-300">Software Engineer</p>
          </div>
          <PrintButton />
        </div>
        <p className="mt-5 max-w-[46rem] text-base leading-relaxed text-secondary print:hidden sm:text-lg">{resumeSummary}</p>
        <div className="resume-contact mt-4 flex flex-wrap items-center gap-x-6 text-sm text-secondary">
          <span><MapPin size={16} aria-hidden="true" />New York, NY</span>
          <a href="mailto:kushagrapandeyy@gmail.com"><Mail size={16} aria-hidden="true" />kushagrapandeyy@gmail.com</a>
          <a href="https://www.linkedin.com/in/kushagra--pandey/" target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true" />LinkedIn</a>
          <a href="https://github.com/kushagrapandeyy" target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" />GitHub</a>
          <a className="hidden print:inline" href="https://www.kushagrapandey.com">kushagrapandey.com</a>
        </div>
      </header>
      <div className="resume-grid mt-4 grid grid-cols-1 gap-7 lg:mt-10 lg:grid-cols-[160px_minmax(0,1fr)] lg:gap-14">
        <ResumeNavigation />
        <div id="resume-content" className="min-w-0">
          <section id="experience" aria-labelledby="experience-heading">
            <h2 id="experience-heading">Experience</h2>
            <Entries entries={experience} />
          </section>
          <section id="projects" aria-labelledby="projects-heading">
            <h2 id="projects-heading">Selected projects</h2>
            <Entries entries={projects} />
          </section>
          <section id="education" aria-labelledby="education-heading">
            <h2 id="education-heading">Education</h2>
            <div className="resume-education flex flex-wrap justify-between gap-x-6 gap-y-1">
              <h3 className="text-xl font-semibold text-paper">Arizona State University</h3>
              <span className="text-sm text-secondary">May 2026</span>
            </div>
            <p className="mt-2 text-secondary">B.S. in Computer Science, minor in Film and Media Production</p>
            <p className="mt-2 text-sm text-muted print:hidden">Ira A. Fulton Schools of Engineering, Tempe, AZ</p>
          </section>
          <section id="skills" aria-labelledby="skills-heading">
            <h2 id="skills-heading">Technical skills</h2>
            <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2 print:hidden">
              {technicalSkills.map(({ label, skills }) => <ResumeSkill key={label} label={label} skills={skills} />)}
            </dl>
            <dl className="hidden print:block">
              {featuredSkills.map(([label, skills]) => (
                <div key={label}><dt>{label}</dt><dd>{skills.join(", ")}</dd></div>
              ))}
            </dl>
          </section>
          <section id="credentials" className="print:hidden" aria-labelledby="credentials-heading">
            <h2 id="credentials-heading">Google Cloud coursework</h2>
            <div className="flex flex-wrap gap-x-10 gap-y-3">
              {courses.map(course => (
                <a key={course.name} className="text-link" href={course.url} target="_blank" rel="noopener noreferrer">
                  {course.name} <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

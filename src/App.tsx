import { sites } from './data/sites'
import { SiteCard } from './components/SiteCard'
import './App.css'

const skills = [
  { label: 'C# / .NET Core', icon: '⚙️' },
  { label: 'ASP.NET / Web API', icon: '🌐' },
  { label: 'SQL Server / SSRS / SSIS', icon: '🗄️' },
  { label: 'TypeScript / React', icon: '⚛️' },
  { label: 'Azure & Azure DevOps', icon: '☁️' },
  { label: 'Entity Framework Core', icon: '🔗' },
  { label: 'CI/CD & Pipelines', icon: '🔄' },
  { label: 'Infrastructure as Code (Bicep)', icon: '🏗️' },
  { label: 'Docker', icon: '🐳' },
  { label: 'E2E Testing (Playwright)', icon: '🎭' },
  { label: 'SharePoint / SPFx', icon: '📁' },
  { label: 'PowerShell', icon: '💻' },
  { label: 'Git', icon: '🌿' },
]

const experiences = [
  {
    title: 'Full Stack Engineer',
    company: 'Squaremiled',
    period: 'Sept. 2023 - Present',
    description:
      'Full Stack consulting across enterprise clients — including a tax compliance platform (PwC) generating high volumes of XML and Excel deliverables for tax authorities worldwide, stored on SharePoint. Complex business logic, .NET / React on SQL Server, REST APIs, async processing with MassTransit, E2E testing with Playwright. Contributing to technical decisions and documentation.',
  },
  {
    title: 'Full Stack Engineer - Apprenticeship',
    company: 'CEA - Marcoule',
    period: 'Sept. 2021 - Sept. 2023',
    description:
      'ICT department of the French Atomic Energy Commission. Built internal business tools (desktop & web) in a Microsoft environment — C#, SQL Server, Azure DevOps.',
  },
  {
    title: 'Full Stack Engineer - External Mission',
    company: 'Banque de Luxembourg',
    period: 'Mar. 2023 - Jun. 2023',
    description:
      'Micro-frontend application portal in a banking environment, integrating back-end APIs within a cross-functional team.',
  },
]

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <h1 className="hero-title">Maxence GAUTIER</h1>
        <p className="hero-subtitle">Full Stack & Cloud Engineer</p>
        <p className="hero-description">
          4 years of experience building and shipping modern applications — from .NET backends
          and Azure CI/CD pipelines to React frontends and infrastructure as code.
          Engineering graduate from ESIGELEC.
        </p>
        <div className="hero-links">
          <a href={`${import.meta.env.BASE_URL}cv`} className="hero-cv-btn">Download my CV</a>
          <a href="https://www.linkedin.com/in/maxence-gautier-mg" target="_blank" rel="noopener noreferrer" className="hero-linkedin-btn">LinkedIn</a>
        </div>
      </header>

      <section className="section">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skills.map((s) => (
            <div key={s.label} className="skill-chip">
              <span>{s.icon}</span>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Experience</h2>
        <div className="xp-list">
          {experiences.map((xp) => (
            <div key={xp.company} className="xp-entry">
              <div className="xp-header">
                <span className="xp-title">{xp.title}</span>
                <span className="xp-period">{xp.period}</span>
              </div>
              <div className="xp-company">{xp.company}</div>
              <p className="xp-desc">{xp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {sites.length > 0 && (
        <section className="section">
          <h2 className="section-title">Projects</h2>
          <div className="sites-grid">
            {sites.map((site) => (
              <SiteCard key={site.url} site={site} />
            ))}
          </div>
        </section>
      )}

      <footer className="footer">
        <a href="mailto:maxence.b.gautier@gmail.com">maxence.b.gautier@gmail.com</a>
      </footer>
    </div>
  )
}

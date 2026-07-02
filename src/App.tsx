import { sites } from './data/sites'
import { SiteCard } from './components/SiteCard'
import './App.css'

const skills = [
  { label: 'C# / .NET', icon: '⚙️' },
  { label: 'TypeScript / React', icon: '⚛️' },
  { label: 'Azure', icon: '☁️' },
  { label: 'SQL Server / Azure SQL', icon: '🗄️' },
  { label: 'DevOps / CI-CD', icon: '🔄' },
  { label: 'Infrastructure as Code', icon: '🏗️' },
  { label: 'Docker', icon: '🐳' },
  { label: 'Playwright', icon: '🎭' },
]

const experiences = [
  {
    title: 'Full Stack Engineer',
    company: 'Squaremiled',
    period: 'Sept. 2023 - Présent',
    description:
      'Applications data-driven .NET / React en entreprise. APIs REST, services background avec MassTransit, tests E2E Playwright, et contributions aux décisions techniques.',
  },
  {
    title: 'Full Stack Engineer',
    company: 'CEA — Marcoule',
    period: 'Sept. 2021 - Sept. 2023',
    description:
      "Alternance au sein du département informatique du Commissariat à l'énergie atomique. Développement d'outils internes pour les laboratoires du centre de Marcoule.",
  },
  {
    title: 'Full Stack Engineer — Mission',
    company: 'Banque de Luxembourg',
    period: 'Mars 2023 - Juin 2023',
    description:
      'Portail micro-frontend Angular communiquant avec des APIs Java Spring Boot.',
  },
]

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <h1 className="hero-title">Maxence GAUTIER</h1>
        <p className="hero-subtitle">Full Stack & Cloud Engineer</p>
        <p className="hero-description">
          4 ans d'expérience à concevoir et déployer des applications modernes — du backend .NET
          aux pipelines CI/CD Azure, en passant par les frontends React et l'infra as-code.
          Diplômé ingénieur ESIGELEC.
        </p>
        <div className="hero-links">
          <a href="/cv" className="hero-cv-btn">CV</a>
          <a href="https://www.linkedin.com/in/maxence-gautier-mg" target="_blank" rel="noopener noreferrer" className="hero-linkedin-btn">LinkedIn</a>
        </div>
      </header>

      <section className="section">
        <h2 className="section-title">Compétences</h2>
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
        <h2 className="section-title">Expérience</h2>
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
          <h2 className="section-title">Projets</h2>
          <div className="sites-grid">
            {sites.map((site) => (
              <SiteCard key={site.url} site={site} />
            ))}
          </div>
        </section>
      )}

      <footer className="footer">
        <a href="mailto:maxence.gautier@squaremiled.com">maxence.gautier@squaremiled.com</a>
      </footer>
    </div>
  )
}

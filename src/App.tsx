import { sites } from './data/sites'
import { SiteCard } from './components/SiteCard'
import './App.css'

const skills = [
  { label: 'Azure', icon: '☁️' },
  { label: 'DevOps / CI-CD', icon: '🔄' },
  { label: 'C# / .NET', icon: '⚙️' },
  { label: 'TypeScript / React', icon: '⚛️' },
  { label: 'SQL / NoSQL', icon: '🗄️' },
  { label: 'Infrastructure as Code', icon: '🏗️' },
]

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <h1 className="hero-title">Maxence Gautier</h1>
        <p className="hero-subtitle">Software & Cloud Engineer</p>
        <p className="hero-description">
          Je conçois et déploie des applications modernes sur Azure — du backend .NET aux pipelines
          CI/CD, en passant par les infras as-code et les frontends React.
        </p>
      </header>

      <section className="section">
        <h2 className="section-title">Ce que je sais faire</h2>
        <div className="skills-grid">
          {skills.map((s) => (
            <div key={s.label} className="skill-chip">
              <span>{s.icon}</span>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {sites.length > 0 && (
        <section className="section">
          <h2 className="section-title">Mes projets</h2>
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

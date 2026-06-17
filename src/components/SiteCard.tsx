import type { Site } from '../data/sites'
import './SiteCard.css'

export function SiteCard({ site }: { site: Site }) {
  return (
    <a href={site.url} target="_blank" rel="noopener noreferrer" className="site-card">
      <span className="site-card-emoji">{site.emoji}</span>
      <span className="site-card-name">{site.name}</span>
    </a>
  )
}

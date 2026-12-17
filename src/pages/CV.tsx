import './CV.css'

export default function CV() {
  return (
    <div className="cv-page">
      <div className="cv-container">
        <header className="cv-header">
          <div className="cv-header-left">
            <h1>Maxence GAUTIER</h1>
            <h2>Full Stack Engineer</h2>
            <p><span className="label">Email:</span> maxence.b.gautier@gmail.com &nbsp;<span className="label">Phone:</span> +33 6 51 89 31 58</p>
            <p>
              <span className="label">LinkedIn:</span>{' '}
              <a href="https://www.linkedin.com/in/maxence-gautier-mg/" target="_blank" rel="noopener noreferrer">
                maxence-gautier-mg
              </a>
            </p>
          </div>
          <div className="cv-header-right">
            <img
              src={`${import.meta.env.BASE_URL}avatar.jpg`}
              alt="Maxence GAUTIER"
            />
          </div>
        </header>

        <div className="cv-content">
          <p className="cv-summary">
            Full-Stack Engineer with 5 years of experience building scalable applications, from backend architecture
            to polished frontend interfaces. Engineering graduate (CTI-accredited), I focus on clean code,
            performance, and delivering real impact. Proactive and product-minded, I enjoy taking ownership and
            shipping features that matter.
          </p>

          <section className="cv-section">
            <h3 className="cv-section-title">Professional Experience</h3>

            <div className="cv-entry">
              <div className="cv-entry-title">Full Stack Engineer — PwC (via Squaremiled)</div>
              <div className="cv-entry-subtitle">Squaremiled · September 2023 - Present</div>
              <p>
                Full-stack .NET / React Engineer on a tax compliance platform for PwC.
                The application generates high volumes of XML and Excel deliverables during busy season,
                submitted to tax authorities worldwide. Output files are managed and distributed through SharePoint.
                Designing complex business logic, workflows, and status calculations using .NET and SQL Server.
                Building REST APIs consumed by React TypeScript frontends, and developing background services and CLI
                tools for asynchronous processing with MassTransit. Implementing end-to-end testing using Playwright
                (.NET & TypeScript). Contributing to technical decisions and documentation.
              </p>
            </div>

            <div className="cv-entry">
              <div className="cv-entry-title">Full Stack Engineer</div>
              <div className="cv-entry-subtitle">CEA (Commissariat à l'énergie atomique) · September 2021 - September 2023</div>
              <p>
                Apprenticeship in the ICT department of the French Atomic Energy Commission (public sector).
                Development of several tools for the services and laboratories of the Marcoule center.
              </p>
            </div>

            <div className="cv-entry">
              <div className="cv-entry-title">Full Stack Engineer — Foreign Mission</div>
              <div className="cv-entry-subtitle">Banque de Luxembourg · March 2023 - June 2023</div>
              <p>
                Development of a micro-frontend application portal in Angular communicating with Java Spring Boot APIs.
              </p>
            </div>
          </section>

          <section className="cv-section">
            <h3 className="cv-section-title">Education</h3>

            <div className="cv-entry">
              <div className="cv-entry-title">Diplôme d'ingénieur — Digital Services Engineering</div>
              <div className="cv-entry-subtitle">ESIGELEC · 2023</div>
            </div>

            <div className="cv-entry">
              <div className="cv-entry-title">DUT — Génie industriel et maintenance</div>
              <div className="cv-entry-subtitle">Université de Reims Champagne-Ardenne · 2019</div>
            </div>
          </section>

          <section className="cv-section">
            <h3 className="cv-section-title">Skills</h3>
            <div className="cv-entry">
              <p>C#, .NET, SQL (SQL Server, Azure SQL, Oracle), React (TypeScript), Entity Framework Core,
                Azure DevOps, Bicep, MSTest, Playwright (C# & TypeScript), Git, Docker, SharePoint / SPFx, OAuth, Flutter, MAUI</p>
            </div>
          </section>

          <section className="cv-section">
            <h3 className="cv-section-title">Languages</h3>
            <div className="cv-entry">
              <p>French (native) · English (professional proficiency)</p>
            </div>
          </section>
        </div>
      </div>

      <div className="cv-actions">
        <a href={import.meta.env.BASE_URL} className="cv-back-btn">← Back</a>
        <button className="cv-print-btn" onClick={() => window.print()}>Print / Save PDF</button>
      </div>
    </div>
  )
}

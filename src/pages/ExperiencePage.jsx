import { OutlineButton } from '../components/OutlineButton'
import { achievements, education, experiences } from '../data/resumeData'

export function ExperiencePage() {
  return (
    <main>
      <section className="page-hero padding-global">
        <div className="container-large">
          <span className="text-label">Experience &amp; Credentials</span>
          <h1 id="page-heading" tabIndex={-1} className="case-hero_title">
            2+ years of full-stack Java engineering, client operations &amp; technical mentorship.
          </h1>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="padding-global" style={{ paddingTop: '1.5rem' }}>
        <div className="container-large">
          <span className="text-label">Work &amp; Internship History</span>

          <div style={{ borderTop: '1px solid var(--pm-border)' }}>
            {experiences.map((exp, idx) => (
              <article
                key={exp.id}
                className="timeline_row"
              >
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--pm-yellow)',
                      display: 'block',
                      marginBottom: '0.6rem',
                    }}
                  >
                    0{idx + 1} · {exp.type}
                  </span>
                  <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 500 }}>{exp.company}</h2>
                  <p style={{ margin: '0.35rem 0 0', color: 'var(--pm-muted)', fontSize: '0.92rem' }}>
                    {exp.location}
                  </p>
                  <p
                    style={{
                      margin: '0.85rem 0 0',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      color: 'rgba(255,255,255,0.72)',
                    }}
                  >
                    {exp.period}
                  </p>
                </div>

                <div>
                  <h3 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 500 }}>{exp.role}</h3>
                  <ul
                    style={{
                      margin: '1.25rem 0 0',
                      paddingLeft: '1.25rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      color: 'rgba(255, 255, 255, 0.85)',
                      lineHeight: 1.6,
                    }}
                  >
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education + Achievements Summary */}
      <section className="padding-global" style={{ paddingTop: 'var(--pm-section)' }}>
        <div
          className="container-large"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '3.5rem',
          }}
        >
          <div>
            <span className="text-label">Education</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {education.map((edu) => (
                <div
                  key={`${edu.institution}-${edu.period}`}
                  style={{
                    padding: '1.5rem',
                    backgroundColor: 'var(--pm-surface)',
                    border: '1px solid var(--pm-border)',
                    borderRadius: '0.35rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--pm-yellow)',
                    }}
                  >
                    {edu.period}
                  </span>
                  <h3 style={{ margin: '0.5rem 0 0.25rem', fontSize: '1.1rem', fontWeight: 500 }}>
                    {edu.degree}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--pm-muted)', fontSize: '0.9rem' }}>
                    {edu.institution}, {edu.location}
                  </p>
                  {edu.details && (
                    <p
                      style={{
                        margin: '0.75rem 0 0',
                        fontSize: '0.86rem',
                        color: 'rgba(255,255,255,0.78)',
                      }}
                    >
                      {edu.details}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="text-label">Key Achievements</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {achievements.map((ach) => (
                <div
                  key={ach.num}
                  style={{
                    padding: '1.5rem',
                    border: '1px solid var(--pm-border)',
                    borderRadius: '0.35rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--pm-yellow)',
                    }}
                  >
                    {ach.num} · {ach.title}
                  </span>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.95rem', lineHeight: 1.5 }}>
                    {ach.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="intro_button-wrapper">
          <OutlineButton to="/work">See shipped projects</OutlineButton>
          <OutlineButton to="/contact">Hire or collaborate</OutlineButton>
        </div>
      </section>
    </main>
  )
}

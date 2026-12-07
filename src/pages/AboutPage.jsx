import { OutlineButton } from '../components/OutlineButton'
import { achievements, education, profile, skillGroups } from '../data/resumeData'

export function AboutPage() {
  return (
    <main>
      <section className="page-hero padding-global">
        <div className="container-large">
          <span className="text-label">About</span>
          <h1 id="page-heading" tabIndex={-1} className="case-hero_title">
            Architecting reliable Java backends and responsive React interfaces.
          </h1>
          <p
            style={{
              marginTop: '2.25rem',
              maxWidth: '58ch',
              fontSize: 'clamp(1.05rem, 1.5vw, 1.35rem)',
              lineHeight: 1.55,
              color: 'rgba(255, 255, 255, 0.86)',
            }}
          >
            {profile.summary}
          </p>

          <div className="intro_button-wrapper">
            <OutlineButton to="/work">Explore projects</OutlineButton>
            <OutlineButton to="/experience">Experience timeline</OutlineButton>
          </div>
        </div>
      </section>

      {/* Core Skills Matrix */}
      <section className="padding-global" style={{ paddingTop: '3.5rem' }}>
        <div className="container-large">
          <span className="text-label">Core Skills &amp; Tech Stack</span>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {skillGroups.map((group) => (
              <article
                key={group.code}
                style={{
                  padding: '1.75rem',
                  backgroundColor: 'var(--pm-surface)',
                  border: '1px solid var(--pm-border)',
                  borderRadius: '0.35rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginBottom: '1.25rem',
                  }}
                >
                  <h2 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 500 }}>{group.title}</h2>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--pm-yellow)',
                    }}
                  >
                    {group.code}
                  </span>
                </div>

                <ul
                  style={{
                    listStyle: 'none',
                    margin: 0,
                    padding: 0,
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.55rem',
                  }}
                >
                  {group.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        padding: '0.4rem 0.75rem',
                        borderRadius: '100px',
                        border: '1px solid var(--pm-border)',
                        backgroundColor: 'var(--pm-bg)',
                        fontSize: '0.84rem',
                        color: 'rgba(255,255,255,0.88)',
                      }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="padding-global" style={{ paddingTop: 'var(--pm-section)' }}>
        <div className="container-large">
          <span className="text-label">Key Achievements</span>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {achievements.map((item) => (
              <article
                key={item.num}
                style={{
                  padding: '1.75rem',
                  borderTop: '1px solid var(--pm-border-strong)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--pm-yellow)',
                  }}
                >
                  {item.num}
                </span>
                <h3 style={{ margin: '0.75rem 0 0.5rem', fontSize: '1.15rem', fontWeight: 500 }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--pm-muted)', fontSize: '0.94rem' }}>
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="padding-global" style={{ paddingTop: 'var(--pm-section)' }}>
        <div className="container-large">
          <span className="text-label">Education</span>
          <div style={{ borderTop: '1px solid var(--pm-border)' }}>
            {education.map((edu) => (
              <div
                key={`${edu.institution}-${edu.period}`}
                className="edu_row"
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                    color: 'var(--pm-yellow)',
                  }}
                >
                  {edu.period}
                </span>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 500 }}>{edu.degree}</h3>
                  <p style={{ margin: '0.35rem 0 0', color: 'var(--pm-muted)', fontSize: '0.95rem' }}>
                    {edu.institution} — {edu.location}
                  </p>
                  {edu.details && (
                    <p
                      style={{
                        margin: '0.65rem 0 0',
                        fontSize: '0.88rem',
                        color: 'rgba(255,255,255,0.75)',
                      }}
                    >
                      {edu.details}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

import { ArrowIcon, OutlineButton } from '../components/OutlineButton'
import { ProjectArtwork } from '../components/ProjectArtwork'
import { projects } from '../data/resumeData'
import { Link } from '../router/RouterContext'

export function ProjectDetailPage({ slug }) {
  const projectIndex = projects.findIndex((p) => p.slug === slug)
  const project = projectIndex >= 0 ? projects[projectIndex] : projects[0]

  const moreProjects = projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3)

  return (
    <main>
      <section className="page-hero padding-global">
        <div className="container-large">
          <div style={{ marginBottom: '2rem' }}>
            <Link
              to="/work"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--pm-muted)',
                textDecoration: 'none',
              }}
            >
              ← Back to all work
            </Link>
          </div>

          <span className="text-label">{project.category}</span>
          <h1 id="page-heading" tabIndex={-1} className="case-hero_title">
            {project.title}
          </h1>

          <div className="case-hero_intro">
            <aside className="case_sidebar">
              <div>
                <span className="text-label" style={{ marginBottom: '0.6rem' }}>
                  Role
                </span>
                <p style={{ margin: 0, fontSize: '0.95rem' }}>{project.role}</p>
              </div>

              <div>
                <span className="text-label" style={{ marginBottom: '0.6rem' }}>
                  Technologies
                </span>
                <ul className="case_list">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="case_list-item">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div>
              <p
                style={{
                  margin: 0,
                  fontSize: 'clamp(1.25rem, 2.1vw, 1.75rem)',
                  lineHeight: 1.38,
                  fontWeight: 400,
                }}
              >
                {project.shortDesc}
              </p>

              <div style={{ marginTop: '2.5rem' }}>
                <span className="text-label" style={{ marginBottom: '1rem' }}>
                  Key Implementation Details
                </span>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                    color: 'rgba(255, 255, 255, 0.84)',
                    fontSize: '1rem',
                    lineHeight: 1.6,
                  }}
                >
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Showcase */}
      <section className="padding-global">
        <div className="container-large">
          <div className="hero-image_frame" style={{ aspectRatio: '16 / 9' }}>
            <ProjectArtwork
              type={project.artwork}
              accent={project.accent}
              title={project.title}
            />
          </div>
        </div>
      </section>

      {/* View More Work (Playmaker more_row pattern) */}
      <section className="padding-global" style={{ paddingTop: 'var(--pm-section)' }}>
        <div className="container-large">
          <span className="text-label">View more work</span>
          <div style={{ borderTop: '1px solid var(--pm-border)' }}>
            {moreProjects.map((item) => (
              <Link key={item.slug} to={`/work/${item.slug}`} className="more_row">
                <div>
                  <h2 style={{ margin: 0, fontSize: 'clamp(1.2rem, 2vw, 1.65rem)', fontWeight: 500 }}>
                    {item.title}
                  </h2>
                  <p className="more_desc" style={{ margin: '0.35rem 0 0', fontSize: '0.92rem' }}>
                    {item.technologies.join(' · ')}
                  </p>
                </div>
                <ArrowIcon size={22} />
              </Link>
            ))}
          </div>

          <div className="intro_button-wrapper">
            <OutlineButton to="/work">All 9 projects</OutlineButton>
            <OutlineButton to="/contact">Discuss a project</OutlineButton>
          </div>
        </div>
      </section>
    </main>
  )
}

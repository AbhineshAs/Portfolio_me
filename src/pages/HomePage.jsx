import { Suspense, lazy } from 'react'
import { ArrowIcon, OutlineButton } from '../components/OutlineButton'
import { ProjectArtwork } from '../components/ProjectArtwork'
import {
  capabilitiesTicker,
  education,
  experiences,
  profile,
  projects,
} from '../data/resumeData'
import { Link } from '../router/RouterContext'

const ThreeHeroCanvas = lazy(() =>
  import('../components/ThreeHeroCanvas').then((m) => ({ default: m.ThreeHeroCanvas })),
)

function WorkCard({ project, variant = 'wide' }) {
  const wrapperClass =
    variant === 'tall'
      ? 'work_image-wrapper is-tall'
      : 'work_image-wrapper is-wide'

  return (
    <Link to={`/work/${project.slug}`} className="work_card">
      <div className={wrapperClass}>
        <div className="work_artwork-inner">
          <ProjectArtwork
            type={project.artwork}
            accent={project.accent}
            title={project.title}
          />
        </div>
      </div>
      <div className="work_meta">
        <h3 className="work_title">{project.title}</h3>
        <span className="work_tech">{project.technologies.slice(0, 3).join(' · ')}</span>
      </div>
      <p className="work_desc">{project.shortDesc}</p>
      <span className="work_card-arrow" aria-hidden="true">
        <ArrowIcon size={20} />
      </span>
    </Link>
  )
}

export function HomePage() {
  const [p1, p2, p3, p4, p5] = projects

  return (
    <main>
      {/* Hero Section */}
      <section className="section_hero padding-global">
        <div className="hero_bg-glow" aria-hidden="true" />
        <Suspense fallback={null}>
          <ThreeHeroCanvas />
        </Suspense>
        <div className="container-large hero_component">
          <span className="hero_eyebrow">
            {profile.role} · {profile.location}
          </span>
          <h1 id="page-heading" tabIndex={-1} className="hero_wordmark">
            {profile.name}
          </h1>

          <div className="hero_subline">
            <span className="hero_role-text">{profile.headline}</span>
            <span className="hero_est">EST — {profile.since}</span>
          </div>
        </div>

        {/* Playmaker-style editorial showcase window */}
        <div className="container-large hero_showcase">
          <div className="hero-image_frame">
            <div
              style={{
                padding: 'clamp(1.75rem, 4vw, 3.5rem)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '2rem',
                alignItems: 'end',
                background:
                  'radial-gradient(circle at 18% 20%, rgba(255, 255, 31, 0.12) 0%, transparent 50%), linear-gradient(135deg, rgba(21, 29, 39, 0.88) 0%, rgba(14, 21, 29, 0.92) 100%)',
              }}
            >
              <div>
                <span className="text-label" style={{ marginBottom: '0.75rem' }}>
                  Availability &amp; Previous Role
                </span>
                <p
                  style={{
                    margin: 0,
                    fontSize: 'clamp(1.25rem, 2.2vw, 1.85rem)',
                    fontWeight: 500,
                    lineHeight: 1.25,
                  }}
                >
                  Open to Full-Stack Java &amp; React roles · Previously Associate Software
                  Developer at WhiteAurax
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '1.25rem',
                }}
              >
                <div
                  style={{
                    padding: '1.15rem',
                    border: '1px solid var(--pm-border)',
                    borderRadius: '0.35rem',
                    backgroundColor: 'rgba(14, 21, 29, 0.65)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2rem',
                      fontWeight: 700,
                      color: 'var(--pm-yellow)',
                    }}
                  >
                    2+
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--pm-muted)' }}>
                    Years Full-Stack Experience
                  </div>
                </div>

                <div
                  style={{
                    padding: '1.15rem',
                    border: '1px solid var(--pm-border)',
                    borderRadius: '0.35rem',
                    backgroundColor: 'rgba(14, 21, 29, 0.65)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2rem',
                      fontWeight: 700,
                      color: 'var(--pm-text)',
                    }}
                  >
                    09
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--pm-muted)' }}>
                    Delivered Web &amp; App Projects
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro / Philosophy Section */}
      <section className="section_intro padding-global">
        <div className="container-large">
          <span className="text-label">{profile.name}</span>
          <h2 className="text-size-large">{profile.shortBio}</h2>
          <div className="intro_button-wrapper">
            <OutlineButton to="/about">About me</OutlineButton>
            <OutlineButton to="/contact">Get in touch</OutlineButton>
          </div>
        </div>
      </section>

      {/* Asymmetric Selected Work Grid */}
      <section className="section_work padding-global" aria-labelledby="selected-work-heading">
        <div className="container-large">
          <span id="selected-work-heading" className="text-label">
            Selected Work
          </span>

          {/* Row 1: Tall + Wide */}
          <div className="work_row">
            <WorkCard project={p1} variant="tall" />
            <WorkCard project={p2} variant="wide" />
          </div>

          {/* Row 2: Wide + Tall */}
          <div className="work_row is-flipped work-row-block">
            <WorkCard project={p3} variant="wide" />
            <WorkCard project={p4} variant="tall" />
          </div>

          {/* Row 3: Feature + CTA */}
          <div className="work_row is-single work-row-block">
            <WorkCard project={p5} variant="wide" />
            <div style={{ paddingBottom: '1rem' }}>
              <p
                style={{
                  color: 'var(--pm-muted)',
                  fontSize: '0.95rem',
                  marginBottom: '1.5rem',
                  maxWidth: '30ch',
                }}
              >
                Explore all nine full-stack, Java backend, e-commerce, and frontend builds from my
                resume.
              </p>
              <OutlineButton to="/work">View all work</OutlineButton>
            </div>
          </div>
        </div>
      </section>

      {/* Typographic Capabilities / Stack Section */}
      <section className="section_services padding-global" aria-labelledby="stack-heading">
        <div className="container-large">
          <span id="stack-heading" className="text-label">
            Core Capabilities
          </span>

          <div className="services_list">
            {capabilitiesTicker.map((item, idx) => (
              <span key={item.num} style={{ display: 'inline-flex', alignItems: 'baseline' }}>
                <span className="services_item">
                  {item.name}
                  <sup className="services_number">{item.num}</sup>
                </span>
                {idx < capabilitiesTicker.length - 1 && (
                  <span className="services_slash" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="intro_button-wrapper">
            <OutlineButton to="/about">Skills &amp; education</OutlineButton>
          </div>
        </div>
      </section>

      {/* Experience & Credentials 4-Card Strip (Playmaker Half-space Rhythm) */}
      <section className="section_halfspace padding-global" aria-labelledby="journey-heading">
        <div className="container-large">
          <span id="journey-heading" className="text-label">
            Experience &amp; Credentials
          </span>
          <h2 className="text-size-large" style={{ maxWidth: '36rem' }}>
            From computer science foundations to production full-stack delivery and mentorship.
          </h2>

          <div className="halfspace_grid">
            {experiences.slice(0, 3).map((exp, index) => (
              <article key={exp.id} className="halfspace_card">
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--pm-yellow)',
                    }}
                  >
                    0{index + 1} · {exp.period}
                  </span>
                  <h3 style={{ margin: '0.85rem 0 0.35rem', fontSize: '1.15rem', fontWeight: 500 }}>
                    {exp.company}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--pm-muted)' }}>
                    {exp.role}
                  </p>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--pm-muted)',
                  }}
                >
                  {exp.location}
                </span>
              </article>
            ))}

            <article className="halfspace_card">
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--pm-yellow)',
                  }}
                >
                  04 · {education[0].period}
                </span>
                <h3 style={{ margin: '0.85rem 0 0.35rem', fontSize: '1.15rem', fontWeight: 500 }}>
                  B.Sc. Computer Science
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--pm-muted)' }}>
                  {education[0].institution}
                </p>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--pm-muted)',
                }}
              >
                {education[0].location}
              </span>
            </article>
          </div>

          <div className="intro_button-wrapper">
            <OutlineButton to="/experience">View full experience</OutlineButton>
          </div>
        </div>
      </section>
    </main>
  )
}

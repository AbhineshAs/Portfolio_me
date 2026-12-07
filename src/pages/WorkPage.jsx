import { useState } from 'react'
import { ArrowIcon } from '../components/OutlineButton'
import { ProjectArtwork } from '../components/ProjectArtwork'
import { projects } from '../data/resumeData'
import { Link } from '../router/RouterContext'

const CATEGORIES = ['All', 'Full-Stack', 'Java & Spring Boot', 'E-Commerce', 'Frontend & UI/UX']

export function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory)

  return (
    <main>
      <section className="page-hero padding-global">
        <div className="container-large">
          <span className="text-label">Work · 09 Projects</span>
          <h1 id="page-heading" tabIndex={-1} className="case-hero_title">
            Full-stack platforms, RESTful systems &amp; modern storefronts.
          </h1>
          <p
            style={{
              marginTop: '1.5rem',
              maxWidth: '52ch',
              color: 'var(--pm-muted)',
              fontSize: '1.05rem',
            }}
          >
            Every project built across Java, Spring Boot, React.js, MySQL, Shopify, Razorpay, and
            responsive frontend UI engineering.
          </p>
        </div>
      </section>

      <section className="padding-global" style={{ paddingTop: '1rem' }}>
        <div className="container-large">
          <div className="filter_bar" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className="filter_pill"
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="work_grid">
            {filteredProjects.map((project) => (
              <Link key={project.slug} to={`/work/${project.slug}`} className="work_card">
                <div className="work_image-wrapper">
                  <div className="work_artwork-inner">
                    <ProjectArtwork
                      type={project.artwork}
                      accent={project.accent}
                      title={project.title}
                    />
                  </div>
                </div>
                <div className="work_meta">
                  <h2 className="work_title">{project.title}</h2>
                  <span className="work_tech">{project.technologies.join(' · ')}</span>
                </div>
                <p className="work_desc">{project.shortDesc}</p>
                <span className="work_card-arrow" aria-hidden="true">
                  <ArrowIcon size={20} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

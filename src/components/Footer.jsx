import { profile } from '../data/resumeData'
import { Link } from '../router/RouterContext'

export function Footer() {
  return (
    <footer className="footer_component padding-global">
      <div className="footer_rail" aria-hidden="true">
        ABHINESH A S — PORTFOLIO
      </div>

      <div className="container-large">
        <div className="footer_top">
          <span className="text-label" style={{ marginBottom: '1rem' }}>
            Get in touch
          </span>
          <a
            href={`mailto:${profile.email}?subject=Hello%20Abhinesh!`}
            className="footer_contact-link"
          >
            {profile.email}
          </a>
          <a href={`tel:${profile.phone}`} className="footer_contact-link">
            +91 {profile.phone}
          </a>
        </div>

        <div className="footer_columns">
          <div className="footer_col-list">
            <span className="text-label" style={{ marginBottom: '0.5rem' }}>
              Pages
            </span>
            <Link to="/" className="footer_link">
              Home
            </Link>
            <Link to="/about" className="footer_link">
              About
            </Link>
            <Link to="/work" className="footer_link">
              Work
            </Link>
            <Link to="/experience" className="footer_link">
              Experience
            </Link>
            <Link to="/contact" className="footer_link">
              Contact
            </Link>
          </div>

          <div className="footer_col-list">
            <span className="text-label" style={{ marginBottom: '0.5rem' }}>
              Connect
            </span>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="footer_link"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="footer_link"
            >
              GitHub ↗
            </a>
            <a href={`mailto:${profile.email}`} className="footer_link">
              Email Direct ↗
            </a>
          </div>

          <div className="footer_col-list">
            <span className="text-label" style={{ marginBottom: '0.5rem' }}>
              Base
            </span>
            <span>{profile.name}</span>
            <span>{profile.role}</span>
            <span style={{ color: 'var(--pm-muted)' }}>{profile.location}</span>
          </div>
        </div>

        <div className="footer_bottom">
          <span>© 2023 – 2026 {profile.name}. All rights reserved.</span>
          <span>Built with React · Playmaker-inspired editorial layout</span>
        </div>
      </div>
    </footer>
  )
}

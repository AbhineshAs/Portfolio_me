import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/resumeData'
import { Link } from '../router/RouterContext'
import { useRouter } from '../router/useRouter'

const NAV_ITEMS = [
  { num: '01', label: 'Home', to: '/' },
  { num: '02', label: 'About', to: '/about' },
  { num: '03', label: 'Work', to: '/work' },
  { num: '04', label: 'Experience', to: '/experience' },
  { num: '05', label: 'Contact', to: '/contact' },
]

export function Navbar() {
  const { path } = useRouter()
  const [openForPath, setOpenForPath] = useState(null)
  const menuOpen = openForPath === path
  const menuButtonRef = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    document.documentElement.classList.toggle('pm-menu-open', menuOpen)
    return () => {
      document.documentElement.classList.remove('pm-menu-open')
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const mediaQuery = window.matchMedia('(min-width: 768px)')
    const handleMediaChange = (e) => {
      if (e.matches) {
        setOpenForPath(null)
      }
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenForPath(null)
        menuButtonRef.current?.focus()
      }
    }
    mediaQuery.addEventListener('change', handleMediaChange)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => setOpenForPath(null)

  return (
    <>
      <header className="nav_component">
        <div className="nav_container">
          <Link to="/" className="nav_logo-link" onClick={closeMenu}>
            <span className="nav_logo-badge" aria-hidden="true">
              {profile.monogram}
            </span>
            <span>Abhinesh</span>
          </Link>

          <nav className="nav_middle" aria-label="Primary">
            <div className="nav_middle-links">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="nav_inline-link"
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="nav_middle-meta" aria-hidden="true">
              <span>{profile.role}</span>
              <span>{profile.location}</span>
            </div>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className="nav_menu-button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-overlay-menu"
            onClick={() => setOpenForPath((prev) => (prev === path ? null : path))}
          >
            <span className="nav_menu-lines" aria-hidden="true">
              <span className="nav_menu-line" />
              <span className="nav_menu-line" />
              <span className="nav_menu-line" />
            </span>
          </button>
        </div>
      </header>

      {/* Fixed right social rail (desktop) */}
      <aside className="hero_rail" aria-label="Quick contact links">
        <a
          href={`mailto:${profile.email}`}
          className="hero_rail-link"
        >
          Email.
        </a>
        <a
          href={`tel:${profile.phone}`}
          className="hero_rail-link"
        >
          Call.
        </a>
        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="hero_rail-link"
        >
          LinkedIn.
        </a>
      </aside>

      {/* Playmaker signature full-screen yellow menu overlay */}
      <div
        id="site-overlay-menu"
        ref={overlayRef}
        className={`menu_component ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen ? '' : undefined}
      >
        <div className="menu_grid">
          <div className="menu_info">
            <div className="menu_info-block">
              <span className="menu_info-label">Role</span>
              <span>{profile.headline}</span>
            </div>

            <div className="menu_info-block">
              <span className="menu_info-label">Location</span>
              <span>{profile.location}</span>
            </div>

            <div className="menu_info-block">
              <span className="menu_info-label">Direct Contact</span>
              <a href={`mailto:${profile.email}`} className="menu_info-link">
                {profile.email}
              </a>
              <a href={`tel:${profile.phone}`} className="menu_info-link">
                +91 {profile.phone}
              </a>
            </div>

            <div className="menu_info-block">
              <span className="menu_info-label">Profiles</span>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="menu_info-link"
              >
                LinkedIn ↗
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="menu_info-link"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <nav aria-label="Full screen navigation">
            <ul className="menu_list">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="menu_item-link"
                    onClick={closeMenu}
                  >
                    <span className="menu_num">{item.num}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="menu_bottom">
          <span>{profile.name} — Portfolio</span>
          <span>Spring Boot · React · REST APIs · MySQL</span>
        </div>
      </div>
    </>
  )
}

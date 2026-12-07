import { Link } from '../router/RouterContext'

export function ArrowIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 12H20M20 12L13.5 5.5M20 12L13.5 18.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function OutlineButton({ to, href, children, onClick, type, className = '' }) {
  const inner = (
    <>
      <span className="outline-btn-bg" aria-hidden="true" />
      <span className="outline-btn-text">{children}</span>
      <span className="outline-btn-arrow" aria-hidden="true">
        <ArrowIcon size={17} />
      </span>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={`outline-btn ${className}`.trim()} onClick={onClick}>
        {inner}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={`outline-btn ${className}`.trim()} onClick={onClick}>
        {inner}
      </a>
    )
  }

  return (
    <button
      type={type || 'button'}
      className={`outline-btn ${className}`.trim()}
      onClick={onClick}
    >
      {inner}
    </button>
  )
}

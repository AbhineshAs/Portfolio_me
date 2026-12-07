import { useRef, useState } from 'react'
import { OutlineButton } from '../components/OutlineButton'
import { profile } from '../data/resumeData'

export function ContactPage() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    topic: 'Full-Stack Java / Spring Boot Role',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const messageRef = useRef(null)

  const validateField = (field, value) => {
    const trimmed = value.trim()
    if (field === 'name') {
      return trimmed.length >= 2 ? '' : 'Please enter your name (at least 2 characters).'
    }
    if (field === 'email') {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
        ? ''
        : 'Please enter a valid email address.'
    }
    if (field === 'message') {
      return trimmed.length >= 10
        ? ''
        : 'Please share a brief note (at least 10 characters).'
    }
    return ''
  }

  const handleChange = (field) => (e) => {
    const nextValue = e.target.value
    setValues((prev) => ({ ...prev, [field]: nextValue }))
    if (errors[field]) {
      const err = validateField(field, nextValue)
      if (!err) {
        setErrors((prev) => ({ ...prev, [field]: '' }))
      }
    }
  }

  const handleBlur = (field) => (e) => {
    const err = validateField(field, e.target.value)
    if (err) {
      setErrors((prev) => ({ ...prev, [field]: err }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    }

    setErrors(nextErrors)

    if (nextErrors.name) {
      nameRef.current?.focus()
      return
    }
    if (nextErrors.email) {
      emailRef.current?.focus()
      return
    }
    if (nextErrors.message) {
      messageRef.current?.focus()
      return
    }

    setSubmitted(true)
  }

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `[${values.topic}] Inquiry from ${values.name || 'Portfolio Visitor'}`,
  )}&body=${encodeURIComponent(
    `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
  )}`

  return (
    <main>
      <section className="page-hero padding-global">
        <div className="container-large">
          <span className="text-label">Contact</span>
          <h1 id="page-heading" tabIndex={-1} className="case-hero_title">
            Let’s build scalable, user-focused software together.
          </h1>
        </div>
      </section>

      <section className="padding-global" style={{ paddingTop: '1.5rem' }}>
        <div className="container-large contact_grid">
          {/* Direct details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <span className="text-label" style={{ marginBottom: '0.6rem' }}>
                Direct Email
              </span>
              <a
                href={`mailto:${profile.email}`}
                style={{
                  fontSize: 'clamp(1.2rem, 2vw, 1.55rem)',
                  fontWeight: 500,
                  textDecoration: 'none',
                  color: 'var(--pm-yellow)',
                  wordBreak: 'break-word',
                }}
              >
                {profile.email}
              </a>
            </div>

            <div>
              <span className="text-label" style={{ marginBottom: '0.6rem' }}>
                Phone
              </span>
              <a
                href={`tel:${profile.phone}`}
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 500,
                  textDecoration: 'none',
                }}
              >
                +91 {profile.phone}
              </a>
            </div>

            <div>
              <span className="text-label" style={{ marginBottom: '0.6rem' }}>
                Location
              </span>
              <p style={{ margin: 0, fontSize: '1.05rem' }}>{profile.location}</p>
            </div>

            <div>
              <span className="text-label" style={{ marginBottom: '0.6rem' }}>
                Links
              </span>
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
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
              </div>
            </div>
          </div>

          {/* Interactive Message Form */}
          <div id="message" style={{ scrollMarginTop: '6rem' }}>
            {submitted ? (
              <div className="contact_form" role="status" aria-live="polite">
                <span className="text-label" style={{ color: 'var(--pm-yellow)', marginBottom: '0.5rem' }}>
                  Message Ready
                </span>
                <h2 style={{ margin: 0, fontSize: '1.65rem', fontWeight: 500 }}>
                  Thanks, {values.name}.
                </h2>
                <p style={{ margin: 0, color: 'var(--pm-muted)', lineHeight: 1.6 }}>
                  Your inquiry is prepared. Click below to send it directly via your email client
                  to {profile.email}, or reset the form to compose another note.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem' }}>
                  <OutlineButton href={mailtoHref}>Open email draft</OutlineButton>
                  <OutlineButton
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setValues({
                        name: '',
                        email: '',
                        topic: 'Full-Stack Java / Spring Boot Role',
                        message: '',
                      })
                    }}
                  >
                    Send another
                  </OutlineButton>
                </div>
              </div>
            ) : (
              <form
                className="contact_form"
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby="contact-form-title"
              >
                <h2 id="contact-form-title" style={{ margin: 0, fontSize: '1.5rem', fontWeight: 500 }}>
                  Send a message
                </h2>

                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-input"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={handleChange('name')}
                    onBlur={handleBlur('name')}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name && (
                    <span id="contact-name-error" className="form-error" aria-live="polite">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-input"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                    value={values.email}
                    onChange={handleChange('email')}
                    onBlur={handleBlur('email')}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email && (
                    <span id="contact-email-error" className="form-error" aria-live="polite">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-topic" className="form-label">
                    Inquiry Type
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    className="form-select"
                    value={values.topic}
                    onChange={handleChange('topic')}
                  >
                    <option value="Full-Stack Java / Spring Boot Role">
                      Full-Stack Java / Spring Boot Role
                    </option>
                    <option value="React Frontend / E-Commerce Project">
                      React Frontend / E-Commerce Project
                    </option>
                    <option value="Technical Training & Mentorship">
                      Technical Training &amp; Mentorship
                    </option>
                    <option value="General Collaboration">General Collaboration</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    className="form-textarea"
                    required
                    value={values.message}
                    onChange={handleChange('message')}
                    onBlur={handleBlur('message')}
                    aria-invalid={errors.message ? 'true' : undefined}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  />
                  {errors.message && (
                    <span id="contact-message-error" className="form-error" aria-live="polite">
                      {errors.message}
                    </span>
                  )}
                </div>

                <div>
                  <OutlineButton type="submit">Prepare message</OutlineButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

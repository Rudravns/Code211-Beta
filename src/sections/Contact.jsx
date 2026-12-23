import { useEffect, useRef, useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import { contact } from '../data/contact.js'

function legacyCopy(text) {
  const previousFocus = document.activeElement
  const field = Object.assign(document.createElement('textarea'), { value: text })
  field.setAttribute('readonly', '')
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0'
  document.body.append(field)
  field.select()
  try {
    return document.execCommand('copy')
  } finally {
    field.remove()
    previousFocus?.focus?.({ preventScroll: true })
  }
}

function Contact() {
  const [copyState, setCopyState] = useState('idle') // 'idle' | 'copied' | 'failed'
  const [tipMessage, setTipMessage] = useState('')
  const timerRef = useRef(null)
  const lastMessageRef = useRef('')

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const showFeedback = (ok) => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
    setCopyState('idle')
    setTipMessage('')

    let message = ok ? 'Copied' : 'Copy failed'
    if (message === lastMessageRef.current) {
      message += '\u00A0'
    }
    lastMessageRef.current = message

    window.requestAnimationFrame(() => {
      setCopyState(ok ? 'copied' : 'failed')
      setTipMessage(message)
    })

    timerRef.current = window.setTimeout(() => {
      setCopyState('idle')
      setTipMessage('')
    }, 2000)
  }

  const handleCopyEmail = async () => {
    const email = contact.socialLinks.email
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email)
        showFeedback(true)
        return
      }
      throw new Error('Clipboard API unavailable')
    } catch {
      showFeedback(legacyCopy(email))
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <Reveal>
        <h2>Contact</h2>
        <p className="contact-subtitle">
          Have a question or want to stay updated? Get in touch with the Code211 team.
        </p>
      </Reveal>

      <Reveal delay={80}>
        <div className="contact-card">
          <div className="contact-email">
            <span className="contact-label">Email us</span>
            <div className="contact-email-row">
              <a id="contact-email-address" href={`mailto:${contact.socialLinks.email}`}>
                {contact.socialLinks.email}
              </a>

              <span className="copy-control">
                <button
                  type="button"
                  className="copy-button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  data-copied={copyState === 'copied' ? '' : undefined}
                  data-failed={copyState === 'failed' ? '' : undefined}
                >
                  {copyState === 'copied' ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  ) : copyState === 'failed' ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  )}
                  <span aria-hidden="true">
                    {copyState === 'copied'
                      ? 'Copied'
                      : copyState === 'failed'
                        ? 'Failed'
                        : 'Copy'}
                  </span>
                </button>
                <span
                  className={`copy-tip ${tipMessage ? 'is-visible' : ''}`}
                  role="status"
                >
                  {tipMessage}
                </span>
              </span>
            </div>
          </div>

          <div className="social-links">
            <a
              href={contact.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              Instagram
            </a>
            <a
              href={contact.socialLinks.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              Discord
            </a>
            <a
              href={contact.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              GitHub
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default Contact
import { useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'color-scheme'

function getSystemScheme() {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getStoredScheme() {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function applySchemeMeta(stored) {
  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) {
    meta.content = stored ?? 'light dark'
  }
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [resolvedScheme, setResolvedScheme] = useState(() => {
    if (typeof window === 'undefined') return 'light'
    return getStoredScheme() ?? getSystemScheme()
  })

  const headerRef = useRef(null)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')

    const syncScheme = () => {
      const stored = getStoredScheme()
      applySchemeMeta(stored)
      setResolvedScheme(stored ?? (media.matches ? 'dark' : 'light'))
    }

    const handleStorage = (event) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        syncScheme()
      }
    }

    syncScheme()
    media.addEventListener('change', syncScheme)
    window.addEventListener('storage', handleStorage)

    return () => {
      media.removeEventListener('change', syncScheme)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    const desktopQuery = window.matchMedia('(min-width: 641px)')
    const handleResize = (event) => {
      if (event.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    desktopQuery.addEventListener('change', handleResize)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
      desktopQuery.removeEventListener('change', handleResize)
    }
  }, [menuOpen])

  const handleToggleTheme = () => {
    const system = getSystemScheme()
    const current = getStoredScheme() ?? system
    const target = current === 'dark' ? 'light' : 'dark'

    // If the user switches back to match their OS, remove the override so it follows system again
    const nextStored = target === system ? null : target
    try {
      if (nextStored === null) {
        window.localStorage.removeItem(STORAGE_KEY)
      } else {
        window.localStorage.setItem(STORAGE_KEY, nextStored)
      }
    } catch {
      // Storage may be unavailable; still apply the theme for this session
    }

    applySchemeMeta(nextStored)
    setResolvedScheme(target)
  }

  const nextSchemeLabel =
    resolvedScheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'

  const closeMenu = () => setMenuOpen(false)

  return (
    <header ref={headerRef} className="site-header">
      <nav className="navbar" aria-label="Primary">
        <a className="brand" href="#top" aria-label="Code211 home" onClick={closeMenu}>
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="36" height="36" />
          <span>Code211</span>
        </a>

        <div className="nav-controls">
          <ul id="primary-nav-links" className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            <li>
              <a href="#about" onClick={closeMenu}>
                About
              </a>
            </li>
            <li>
              <a href="#event" onClick={closeMenu}>
                Event
              </a>
            </li>
            <li>
              <a href="#contact" onClick={closeMenu}>
                Contact
              </a>
            </li>
          </ul>

          <button
            type="button"
            className="icon-button theme-toggle"
            onClick={handleToggleTheme}
            aria-label={nextSchemeLabel}
            title={nextSchemeLabel}
          >
            <svg
              className="icon-sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <svg
              className="icon-moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            className="icon-button menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav-links"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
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
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar

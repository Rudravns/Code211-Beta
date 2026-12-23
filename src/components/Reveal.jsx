import { useEffect, useRef } from 'react'

function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof window === 'undefined') return

    const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    if (!prefersMotion || !('IntersectionObserver' in window)) {
      return
    }

    el.classList.add('reveal-ready')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -32px 0px',
      },
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, [])

  const classes = ['reveal', className].filter(Boolean).join(' ')
  const style = delay ? { '--reveal-delay': `${delay}ms` } : undefined

  return (
    <Tag ref={ref} className={classes} style={style}>
      {children}
    </Tag>
  )
}

export default Reveal

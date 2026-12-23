import { useEffect, useRef } from 'react'

function InteractiveBackground() {
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof window === 'undefined') return

    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)')

    let rafId = null
    let active = false
    let currentX = window.innerWidth * 0.72
    let currentY = window.innerHeight * 0.22
    let targetX = currentX
    let targetY = currentY

    const updateVars = () => {
      el.style.setProperty('--pointer-x', `${currentX.toFixed(1)}px`)
      el.style.setProperty('--pointer-y', `${currentY.toFixed(1)}px`)
    }

    const animate = () => {
      const dx = targetX - currentX
      const dy = targetY - currentY
      currentX += dx * 0.12
      currentY += dy * 0.12
      updateVars()

      if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) {
        rafId = window.requestAnimationFrame(animate)
      } else {
        currentX = targetX
        currentY = targetY
        updateVars()
        rafId = null
      }
    }

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return
      targetX = event.clientX
      targetY = event.clientY
      el.classList.add('is-interactive')
      if (rafId === null) {
        rafId = window.requestAnimationFrame(animate)
      }
    }

    const handlePointerLeave = () => {
      el.classList.remove('is-interactive')
    }

    const syncListeners = () => {
      const shouldEnable = hoverQuery.matches && motionQuery.matches
      if (shouldEnable && !active) {
        active = true
        updateVars()
        window.addEventListener('pointermove', handlePointerMove, { passive: true })
        document.documentElement.addEventListener('pointerleave', handlePointerLeave)
      } else if (!shouldEnable && active) {
        active = false
        el.classList.remove('is-interactive')
        window.removeEventListener('pointermove', handlePointerMove)
        document.documentElement.removeEventListener('pointerleave', handlePointerLeave)
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId)
          rafId = null
        }
      }
    }

    syncListeners()
    hoverQuery.addEventListener('change', syncListeners)
    motionQuery.addEventListener('change', syncListeners)

    return () => {
      hoverQuery.removeEventListener('change', syncListeners)
      motionQuery.removeEventListener('change', syncListeners)
      window.removeEventListener('pointermove', handlePointerMove)
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  return (
    <div ref={containerRef} className="bg-effects" aria-hidden="true">
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />
      <div className="bg-dot-grid" />
      <div className="bg-dot-highlight" />
      <div className="bg-spotlight" />
    </div>
  )
}

export default InteractiveBackground

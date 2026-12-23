import Button from '../components/Button.jsx'

function Hero() {
  return (
    <section id="top" className="hero">
      <span className="hero-badge hero-animate">
        <span className="hero-badge-dot" aria-hidden="true" />
        D211 Hackathon &bull; April 3, 2027
      </span>
      <h1 className="hero-animate hero-animate-delay-1">Build. Learn. Create.</h1>
      <p className="hero-subtitle hero-animate hero-animate-delay-2">Welcome to Code211.</p>
      <div className="hero-callout hero-animate hero-animate-delay-3">
        <span className="hero-callout-label">Preview Site</span>
        <p>
          The <strong>official website</strong> will replace this near{' '}
          <strong>February</strong> — until then, enjoy!
        </p>
      </div>
      <div className="hero-actions hero-animate hero-animate-delay-4">
        <Button href="#event">Explore the event</Button>
        <Button href="#contact" variant="secondary">
          Get in touch
        </Button>
      </div>
    </section>
  )
}

export default Hero
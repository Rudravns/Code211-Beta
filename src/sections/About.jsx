import Reveal from '../components/Reveal.jsx'

function About() {
  return (
    <section id="about" className="section about-section">
      <Reveal className="about-header">
        <h2>About Code211</h2>
        <p className="about-lead">
          Code211 is a <strong>12-hour hackathon</strong> where{' '}
          <strong>District 211 students</strong> come together one Saturday
          every second semester to build projects around a surprise theme—and
          compete for <strong>awesome prizes</strong>.
        </p>
      </Reveal>

      <div className="about-grid">
        <Reveal delay={0}>
          <div className="about-card">
            <h3>Anyone Can Join</h3>
            <p>
              From <strong>first-time coders</strong> to experienced builders,{' '}
              <strong>everyone is welcome</strong>. Projects are judged within
              your <strong>skill division</strong> so the competition is always
              fair.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="about-card">
            <h3>100% Free + Perks</h3>
            <p>
              Registration is <strong>completely free</strong>! Every attendee
              gets a <strong>free t-shirt</strong> plus{' '}
              <strong>free lunch, dinner, and snacks</strong> all day long.
              Registration opens once the official site launches.
            </p>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="about-card">
            <h3>Student-Led</h3>
            <p>
              The event is <strong>fully student-led</strong>—from budgeting
              prizes to running the competition—with{' '}
              <strong>school supervisors</strong> on-site the entire time to
              support everyone.
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal as="p" className="about-footer-note" delay={120}>
        At the end of the 12 hours, the top projects win{' '}
        <strong>prizes based on rank and division</strong>. Ready to build?
      </Reveal>
    </section>
  )
}

export default About
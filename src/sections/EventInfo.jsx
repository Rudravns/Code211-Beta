import Countdown from '../components/Countdown.jsx'
import Reveal from '../components/Reveal.jsx'
import { event } from '../data/event.js'

function EventInfo() {
  return (
    <section id="event" className="section event-section">
      <Reveal className="event-header">
        <div>
          <span className="event-badge">{event.registrationStatus}</span>
          <h2>{event.title}</h2>
          <p className="event-organizer">Hosted by {event.organizer}</p>
        </div>
        <p className="event-description">{event.description}</p>
      </Reveal>

      <Reveal delay={60}>
        <Countdown targetDate={event.dateISO} label={`${event.name} (${event.date})`} />
      </Reveal>

      <div className="event-grid">
        <Reveal delay={0}>
          <div className="event-card">
            <span className="event-label">Date</span>
            <p className="event-value">{event.date}</p>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="event-card">
            <span className="event-label">Location</span>
            <p className="event-value">{event.location}</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="event-card">
            <span className="event-label">Participants</span>
            <p className="event-value">{event.participants}</p>
          </div>
        </Reveal>

        <Reveal delay={180}>
          <div className="event-card">
            <span className="event-label">Registration</span>
            <p className="event-value">{event.registrationStatus}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default EventInfo
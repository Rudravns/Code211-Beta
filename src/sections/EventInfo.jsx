import { event } from '../data/event.js'

function EventInfo() {
  return (
    <section id="event" className="section">
      <h2>Event Info</h2>
      <p>{event.name}</p>
      <p>{event.date}</p>
      <p>{event.location}</p>
    </section>
  )
}

export default EventInfo


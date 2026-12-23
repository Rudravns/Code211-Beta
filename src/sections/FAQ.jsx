import { faqs } from '../data/faq.js'

function FAQ() {
  return (
    <section id="faq" className="section">
      <h2>FAQ</h2>
      {faqs.map((faq) => (
        <article key={faq.question}>
          <h3>{faq.question}</h3>
          <p>{faq.answer}</p>
        </article>
      ))}
    </section>
  )
}

export default FAQ


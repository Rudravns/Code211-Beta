import InteractiveBackground from '../components/InteractiveBackground.jsx'
import Navbar from '../components/Navbar.jsx'
import Hero from '../sections/Hero.jsx'
import About from '../sections/About.jsx'
import EventInfo from '../sections/EventInfo.jsx'
import Contact from '../sections/Contact.jsx'
import Footer from '../components/Footer.jsx'

function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <InteractiveBackground />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <EventInfo />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default Home

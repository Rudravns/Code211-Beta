import Navbar from '../components/Navbar.jsx'
import Hero from '../sections/Hero.jsx'
import About from '../sections/About.jsx'
import EventInfo from '../sections/EventInfo.jsx'
import Timeline from '../sections/Timeline.jsx'
import FAQ from '../sections/FAQ.jsx'
import Contact from '../sections/Contact.jsx'
import Footer from '../components/Footer.jsx'

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <EventInfo />
        <Timeline />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default Home


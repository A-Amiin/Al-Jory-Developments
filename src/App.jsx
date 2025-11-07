import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import Modal from './components/Modal'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <Navbar />
      <main className="" id="main-content">
        <Hero />
        <div className="space-y-20 container mx-auto">
          <About />
          <Projects />
          <ContactForm />
        </div>
      </main>
      <Footer />
      <Modal />
      <ScrollToTop />
    </>
  )
}

export default App

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import WhatsAppButton from './components/layout/WhatsAppButton'

import Hero from './components/sections/Hero'
import Menu from './components/sections/Menu'
import About from './components/sections/About'
import Products from './components/sections/Products'
import Services from './components/sections/Services'
import Testimonials from './components/sections/Testimonials'
import Contact from './components/sections/Contact'

import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Menu />
        <About />
        <Products />
        <Services />
        <Testimonials />
        <Contact />
      </main>

      <WhatsAppButton />
      <Footer />
    </>
  )
}

export default App

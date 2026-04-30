import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Partners from './components/Partners'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import Video from './components/Video'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'
import AuthModal from './components/AuthModal'

const App = () => {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalTab, setModalTab] = useState<'signin' | 'signup'>('signin')

  const openSignIn = () => { setModalTab('signin'); setModalOpen(true) }
  const openSignUp = () => { setModalTab('signup'); setModalOpen(true) }

  return (
    <div className='main'>
      <Navbar onSignIn={openSignIn} onSignUp={openSignUp} />
      <Hero />
      <Video />
      <Partners />
      <Features />
      <Testimonials />
      <ContactUs />
      <Footer />
      <AuthModal isOpen={modalOpen} onClose={() => setModalOpen(false)} defaultTab={modalTab} />
    </div>
  )
}

export default App

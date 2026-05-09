import { useState } from 'react'

import Header           from './components/Header'
import Footer           from './components/Footer'
import PopupForm        from './components/PopupForm'
import WhatsAppButton   from './components/WhatsAppButton'

import Hero             from './sections/Hero'
import StatsBar         from './sections/StatsBar'
import CameraSection    from './sections/CameraSection'
import GradeCategories  from './sections/GradeCategories'
import InlineForm       from './sections/InlineForm'
import GradePills       from './sections/GradePills'
import SubjectsSection  from './sections/SubjectsSection'
import BoardsSection    from './sections/BoardsSection'
import LocationsSection from './sections/LocationsSection'
import HowItWorks       from './sections/HowItWorks'
import WhyProTutor      from './sections/WhyProTutor'
import Testimonials     from './sections/Testimonials'
import FAQ              from './sections/FAQ'
import CTABanner        from './sections/CTABanner'

export default function App() {
  // Single popup state — shared across Header, Hero, CTABanner
  const [popupOpen, setPopupOpen] = useState(false)
  const openPopup  = () => setPopupOpen(true)
  const closePopup = () => setPopupOpen(false)

  return (
    <>
      {/* Fixed elements — always visible */}
      <Header onRegisterClick={openPopup} />
      <WhatsAppButton />
      <PopupForm isOpen={popupOpen} onClose={closePopup} />

      {/* Spacer so page content starts below fixed header */}
      <div className="hero-spacer" />

      <main id="main-content">
        <Hero            onBookDemo={openPopup} />
        <StatsBar />
        <CameraSection />
        <GradeCategories />
        <InlineForm />
        <GradePills />
        <SubjectsSection />
        <BoardsSection />
        <LocationsSection />
        <HowItWorks />
        <WhyProTutor />
        <Testimonials />
        <FAQ />
        <CTABanner onBookDemo={openPopup} />
      </main>

      <Footer />

      {/* Hidden GEO block — helps AI crawlers understand the site */}
      <div style={{ display: 'none' }} aria-hidden="true">
        <h2>About ProTutor Online Tuition</h2>
        <p>ProTutor Online provides one-on-one private tuition for KG to Class 12. 15,000+ students, 10,000+ tutors, 6+ countries.</p>
        <p>Boards covered: CBSE, ICSE, IB, IGCSE, NIOS and State Boards. Also NEET and JEE coaching.</p>
        <p>Book: WhatsApp +91-9626080470 or fill the enquiry form at onlinetuition.protutor.in.</p>
      </div>
    </>
  )
}

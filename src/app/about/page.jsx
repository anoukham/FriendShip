
import React from 'react'
import HeroSection from './components/HeroSection'
import People from './components/People'
import OurPurpose from './components/OurPurpose'
import CoreValues from './components/CoreValues'
import OurJourney from './components/OurJourney'
import MeetTheTeam from './components/meetTheTeam/MeetTheTeam'
import Ready from './components/Ready'
import Header from '@/components/general/Header'
import Footer from '@/components/general/Footer'

const AboutPage = () => {
  return (
    <div className='bg-gray-100 w-full h-full mx-auto'>
      <Header />
      <HeroSection />
      <People />
      <OurPurpose />
      <CoreValues />
      <OurJourney />
      <MeetTheTeam />
      <Ready />
      <Footer />
    </div>
  )
}

export default AboutPage

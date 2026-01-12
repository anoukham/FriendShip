import Footer from '@/components/headerFooterHowitWork/Footer'
import Header from '@/components/headerFooterHowitWork/Header'
import React from 'react'
import HeroSection from './components/HeroSection'
import Journey from './components/journey/Journey'
import Community from './components/Community'
import DreamTeam from './components/DreamTeam'
import Efficiency from './components/Efficiency'
import People from './components/People'
import Frequently from './components/Frequently'
import Ready from './components/Ready'

const HowitWorkPage = () => {
  return (
    <div className='bg-gray-100 w-full h-full mx-auto'>
      <Header />
      <HeroSection />
      <Journey />
      <Community />
      <DreamTeam />
      <Efficiency />
      <People />
      <Frequently />
      <Ready />
      <Footer />
    </div>
  )
}

export default HowitWorkPage

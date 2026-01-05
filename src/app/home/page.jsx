import React from 'react'
import HeroSection from './components/HeroSection'
import Header from './components/Header'
import Footer from './components/Footer'

function HomePage() {
  return <>
  <div className='bg-gray-100 w-full h-full mx-auto'>
    <div>
      <Header />
    </div>
    <div>
      <HeroSection />
    </div>
    <div>
      <Footer />
    </div>
    </div>
  </>
}

export default HomePage

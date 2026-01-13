import FooterFindJob from '@/components/headerFooterFindJob/Footer'
import HeaderFindJob from '@/components/headerFooterFindJob/Header'
import React from 'react'
import HeroSection from './components/HeroSection'
import Body from './components/body/Body'

const FindJobPage = () => {
  return (
    <div className='bg-gray-100 w-full h-full mx-auto'>
      <HeaderFindJob />
      <HeroSection />
      <Body />
      <FooterFindJob />
    </div>
  )
}

export default FindJobPage

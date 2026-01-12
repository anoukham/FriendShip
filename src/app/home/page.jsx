import React from 'react'
import HeroSection from './components/HeroSection'
import Teams from './components/team/Team'
import Category from './components/category/Category'
import FriendShipWork from './components/FriendShipWork'
import Featured from './components/Featured/Featured'
import ManageWork from './components/ManageWork'
import Testtionminal from './components/testionminal/Testionminal'
import Header from '@/components/headerFooterHome/Header'
import Footer from '@/components/headerFooterHome/Footer'

function HomePage() {
  return <>
    <div className='bg-gray-100 w-full h-full mx-auto'>
      <Header />
      <HeroSection />
      <Teams />
      <Category />
      <FriendShipWork />
      <Featured />
      <ManageWork />
      <Testtionminal />
      <Footer />
    </div>
  </>
}

export default HomePage

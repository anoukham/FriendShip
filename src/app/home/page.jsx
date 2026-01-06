import React from 'react'
import HeroSection from './components/HeroSection'
import Teams from './components/team/Team'
import Category from './components/category/Category'
import FriendShipWork from './components/FriendShipWork'
import Featured from './components/Featured/Featured'

function HomePage() {
  return <>
  <div className='bg-gray-100 w-full h-full mx-auto'>
    <div>
      <HeroSection />
    </div>
    <div>
      <Teams />
    </div>
    <div>
      <Category />
    </div>
    <div>
      <FriendShipWork />
    </div>
    <div>
      <Featured />
    </div>
    </div>
  </>
}

export default HomePage

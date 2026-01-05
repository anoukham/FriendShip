"use client";

import { HeartPlus, Menu, X } from 'lucide-react'
import { useState } from 'react'


const Header = () => {
  const [isopen, setIsopen] = useState(false)
  return ( <>
    <header className='bg-white fixed z-50 w-full border-b border-gray-200 sm:px-14 p-2 flex items-center justify-between'>
      <div className='flex gap-2 items-center sm:w-1/3'>
      <button
            onClick={() => setIsopen(!isopen)}
            className="md:hidden flex justify-end"
          >
            {isopen ? <X /> : <Menu />}
          </button>
        <HeartPlus className='w-10 h-10 text-blue-500 bg-blue-100 p-2 rounded-xl'/>
        <div className='font-bold text-xl'>FriendShip</div>
      </div>
      <button className="sm:hidden bg-gray-200 p-1 rounded">Sign In</button>
      
      <div className='hidden md:w-1/3 md:flex justify-center gap-4'>
        <a href="">Find Jobs</a>
        <a href="">Companies</a>
        <a href="">Salaries</a>
        <a href="">Career Advice</a>
      </div>
      <div className='hidden md:w-1/3 md:flex gap-4 justify-end'>
        <button>Sign In</button>
        <button className='text-green-600 font-bold bg-green-100 py-1 px-2 rounded'>Post a Job</button>
      </div>

      <div className={`sm:hidden transtion duration-500 ease-in-out ${isopen? "translate-x-1" : "-translate-x-35 pointer-events-none"} absolute top-15 left-0 z-50 bg-white`}>
      <div className="px-4 py-4 flex flex-col gap-4 border">
          <a href="">Find Jobs</a>
          <a href="">Companies</a>
          <a href="">Salaries</a>
          <a href="">Career Advice</a>

          <hr />
          <button className="text-green-600 font-bold bg-green-100 py-2 rounded">
            Post a Job
          </button>
          </div>
    </div>
    </header>

    

      </>
  )
}

export default Header

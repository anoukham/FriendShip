import { MapPin, Search } from 'lucide-react'
import React from 'react'

const HeroSection = () => {
  return (
    <div className='bg-blue-50 py-12 lg:pt-[calc(50px+50px)]'>
      <div className='container mx-auto flex flex-col items-center gap-4'>
        <div className='flex flex-col text-center gap-4'>
            <div className='text-5xl font-semibold'>Find a workplace where you belong</div>
            <div className='text-slate-600'>Discover thousands of job opportunities with all the information you need.</div>
        </div>
        <div className="flex flex-col sm:flex-row w-3/5 gap-2 bg-white p-3 rounded-lg shadow-lg">
          <div className=" flex flex-1 flex-col sm:flex-row gap-2 items-center">
            <div
              className="relative w-full flex items-center  bg-gray-100 rounded-lg 
              transition-all duration-300 ease-out
              focus-within:-translate-y-0.5 focus-within:shadow-xl focus-within:bg-gray-50"
            >
              <Search className="absolute left-2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Job title, keywords, or company"
                className="pl-10 h-9 w-full text-sm"
              />
            </div>

            <div
              className="relative w-full flex items-center bg-gray-100 rounded-lg 
              transition-all duration-300 ease-out
              focus-within:-translate-y-0.5 focus-within:shadow-xl focus-within:bg-gray-50"
            >
              <MapPin className="absolute left-2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="City, state, or remote"
                className="pl-10 h-9 w-full text-sm"
              />
            </div>
          </div>
          <button
            className="bg-blue-500 py-2 text-sm px-4 rounded-lg text-white font-semibold 
            transition-all duration-300 ease-in-out hover:scale-103 hover:bg-blue-600"
          >
            Search
          </button>
        </div>
      </div>
    </div>
  )
}

export default HeroSection

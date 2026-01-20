import { Search, Wand } from 'lucide-react'
import React from 'react'

const Step3 = () => {
  return (
    <div className='flex flex-col gap-8'>
    <div className='bg-white p-8 flex flex-col gap-6 rounded-lg border border-slate-200 shadow-md shadow-slate-200'>
      <div>
        <div className='sm:text-lg font-semibold'>What are you great at?</div>
        <div className='text-xs sm:text-sm text-slate-600'>Add at least 5 skills to help employers find you faster. Don't worry, you can always change this later.</div>
      </div>
      <div className='relative'>
        <Search size={18} className='absolute left-2 top-2 sm:top-3 z-10 text-slate-400'/>
        <input 
        placeholder="e.g. Project Management, React, Graphic Design..."
            className="appearance-none text-xs pl-8 bg-slate-100 rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
            
      </div>
      <div className='flex flex-col gap-2 text-xs sm:text-sm'>
        <div className=''>SELECTED SKILLS</div>
        <div className='flex flex-wrap gap-4 text-blue-500'>
          <div className='bg-blue-50 border-blue-200 border px-4 py-2 rounded-full'>User Interface Design x</div>
          <div className='bg-blue-50 border-blue-200 border px-4 py-2 rounded-full'>Figma x</div>
          <div className='bg-blue-50 border-blue-200 border px-4 py-2 rounded-full'>CSS Tailwind x</div>
        </div>
      </div>
      <div className='text-slate-200 py-4'>
        <hr />
      </div>
      <div className='flex flex-col gap-2 text-xs sm:text-sm'>
        <div className='flex gap-2 items-center'>
          <Wand size={20} className='text-blue-500'/>
        <div className=''>SUGGESTED FOR YOU</div>
        </div>
        <div className='flex flex-wrap gap-4 text-slate-600'>
          <div className='bg-slate-100 px-4 py-2 rounded-full border border-slate-200'>+ Prototyping</div>
          <div className='bg-slate-100 px-4 py-2 rounded-full border border-slate-200'>+ User Research</div>
          <div className='bg-slate-100 px-4 py-2 rounded-full border border-slate-200'>+ Wireframing</div>
          <div className='bg-slate-100 px-4 py-2 rounded-full border border-slate-200'>+ Communication</div>
        </div>
      </div>
    </div>
    <div className="flex justify-between text-xs sm:text-sm pb-14">
        <button className="text-slate-600">← Back</button>
        <button className="text-white bg-blue-500 px-4 sm:px-6 py-2 rounded-lg">
          Continue to Experience ￫
        </button>
      </div>
    </div>
  )
}

export default Step3

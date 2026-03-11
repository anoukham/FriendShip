import { AlarmCheck, ArchiveX, BookSearch, ChartNoAxesCombined, Cross, Mail, MessageCircleMore, Phone, Search, Settings } from 'lucide-react'
import React from 'react'

const HelpCenter = () => {
  return (
    <div className='flex flex-col gap-8'>
      <div className='flex flex-col gap-8'>
        <div className='flex flex-col sm:flex-row gap-4 sm:gap-0 sm:justify-between'>
          <div className='text-xl font-semibold'>HelpCenter</div>
          <div className='flex flex-wrap gap-4 text-sm'>
            <div className='flex gap-2 items-center cursor-pointer'>
              <div className='bg-red-400 p-2 rounded-full text-white'>
                <Phone size={10} className='fill-white'/>
              </div>
              <div>+856-20-5853-0190</div>
            </div>
            <div className='flex gap-2 items-center cursor-pointer'>
              <div className='bg-amber-400 p-2 rounded-full text-black'>
                <Mail size={10}/>
              </div>
              <div>Email Us</div>
            </div>
            <div className='flex gap-2 items-center cursor-pointer'>
              <div className='bg-green-400 p-2 rounded-full text-black'>
                <MessageCircleMore size={10} className='fill-white'/>
              </div>
              <div>Chat Help</div>
            </div>
          </div>
        </div>
        <div className='flex flex-col gap-4'>
          <div className='text-center'>
            <div className='text-2xl font-semibold'>We are here to Help you.</div>
            <div className='text-slate-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem obcaecati quo</div>
          </div>
          <div className='w-full flex justify-center'>
          <div className="relative w-4/5 sm:w-2/4 rounded-lg flex bg-slate-100 items-center border border-slate-400">
              <Search className="absolute left-2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Job title, keywords, or company"
                className="pl-10 h-9 w-full text-sm"
              />
            </div>
            </div>
        </div>
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
        <div className='cursor-pointer bg-white hover:bg-slate-400 hover:text-white p-6 rounded-lg flex flex-col gap-4 text-center items-center'>
          <div className='bg-slate-200 p-4 rounded-full'>
            <Settings />
          </div>
          <div className='text-lg font-medium'>
            Account Settings
          </div>
          <div className='text-slate-600 text-sm'>
            Customize your experience with account settings, privacy controls and notifications
          </div>
          <div>
            Learn More ⭢
          </div>
        </div>
        <div className='cursor-pointer bg-white hover:bg-slate-400 hover:text-white p-6 rounded-lg flex flex-col gap-4 text-center items-center'>
          <div className='bg-slate-200 p-4 rounded-full'>
            <AlarmCheck />
          </div>
          <div className='text-lg font-medium'>
            Account Settings
          </div>
          <div className='text-slate-600 text-sm'>
            Customize your experience with account settings, privacy controls and notifications
          </div>
          <div>
            Learn More ⭢
          </div>
        </div>
        <div className='cursor-pointer bg-white hover:bg-slate-400 hover:text-white p-6 rounded-lg flex flex-col gap-4 text-center items-center'>
          <div className='bg-slate-200 p-4 rounded-full'>
            <ArchiveX />
          </div>
          <div className='text-lg font-medium'>
            Account Settings
          </div>
          <div className='text-slate-600 text-sm'>
            Customize your experience with account settings, privacy controls and notifications
          </div>
          <div>
            Learn More ⭢
          </div>
        </div>
        <div className='cursor-pointer bg-white hover:bg-slate-400 hover:text-white p-6 rounded-lg flex flex-col gap-4 text-center items-center'>
          <div className='bg-slate-200 p-4 rounded-full'>
            <BookSearch />
          </div>
          <div className='text-lg font-medium'>
            Account Settings
          </div>
          <div className='text-slate-600 text-sm'>
            Customize your experience with account settings, privacy controls and notifications
          </div>
          <div>
            Learn More ⭢
          </div>
        </div>
        <div className='cursor-pointer bg-white hover:bg-slate-400 hover:text-white p-6 rounded-lg flex flex-col gap-4 text-center items-center'>
          <div className='bg-slate-200 p-4 rounded-full'>
            <ChartNoAxesCombined />
          </div>
          <div className='text-lg font-medium'>
            Account Settings
          </div>
          <div className='text-slate-600 text-sm'>
            Customize your experience with account settings, privacy controls and notifications
          </div>
          <div>
            Learn More ⭢
          </div>
        </div>
        <div className='cursor-pointer bg-white hover:bg-slate-400 hover:text-white p-6 rounded-lg flex flex-col gap-4 text-center items-center'>
          <div className='bg-slate-200 p-4 rounded-full'>
            <Cross />
          </div>
          <div className='text-lg font-medium'>
            Account Settings
          </div>
          <div className='text-slate-600 text-sm'>
            Customize your experience with account settings, privacy controls and notifications
          </div>
          <div>
            Learn More ⭢
          </div>
        </div>
      </div>
    </div>
  )
}

export default HelpCenter

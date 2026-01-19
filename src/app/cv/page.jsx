import React from 'react'
import Step1 from './components/Step1'
import Step2 from './components/Step2'
import Step3 from './components/Step3'
import Step4 from './components/Step4'
import Step5 from './components/Step5'
import Step6 from './components/Step6'

const page = () => {
  return (
    <div className='bg-gray-50 h-screen'>
    <div className='container mx-auto flex sm:justify-center px-4 sm:w-2/3'>
        <div>
            <div>Step</div>
            <div>
                {/* <Step1 /> */}
                {/* <Step2 /> Y select box */} 
                <Step3 />
                {/* <Step4 /> */}
                {/* <Step5 /> */}
                {/* <Step6 /> */}
            </div>
            {/* <div className='flex justify-between py-8 px-4'>
                <button className='text-slate-600'>← Back</button>
                <button className='text-white bg-blue-500 px-6 py-2 rounded-lg'>Continue to Experience ￫</button>
            </div> */}
        </div>
    </div>
    </div>
  )
}

export default page

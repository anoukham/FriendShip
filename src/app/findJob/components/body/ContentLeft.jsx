import React from 'react'

const ContentLeft = () => {
  return (
    <div className='flex p-4 flex-col container mx-auto bg-white'>
      <div className='flex justify-between items-center'>
        <div className='text-lg font-semibold'>Filter Jobs</div>
        <div className='text-blue-500'>Clear All</div>
      </div>
      <div className='flex flex-col'>
        <div className='font-semibold'>Job Type</div>
        <div>
          <div>Full-time</div>
          <div>Part-time</div>
          <div>Contract</div>
          <div>Freelance</div>
        </div>
      </div>
      <div>
        <div>Location</div>
        <div>
          <div>Remote</div>
          <div>On-site</div>
          <div>Hybrid</div>
        </div>
      </div>
      <div>
        <div>Salary Range</div>
        <div></div>
        <div>
          <div></div>
          <div>
            <button>Hourly</button>
            <button>Yearly</button>
          </div>
        </div>
      </div>
      <div>
        <div>Experience Level</div>
        <div>
          <div>Entry Level</div>
          <div>Mid Level</div>
          <div>Senior Level</div>
          <div>Director/Executive</div>
        </div>
      </div>
    </div>
  )
}

export default ContentLeft

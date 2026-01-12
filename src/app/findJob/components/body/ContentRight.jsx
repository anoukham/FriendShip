import React from 'react'

const ContentRight = () => {
  return (
    <div className='container mx-auto'>
      <div className='flex justify-between'>
        <div>1,248 {``} Jobs Found</div>
        <div>
            <div>
                <div>Sort by:</div>
                <div></div>
            </div>
            <div></div>
        </div>
      </div>
      <div className='flex gap-4'>
        <div>Design x</div>
        <div>Remote Only x</div>
        <div>+ Add Tag</div>
      </div>
      <div></div>
      <div className='flex items-center justify-center gap-2'>
        <div className='text-base bg-white py-1 px-4 rounded-lg border border-slate-300'>{'< '}Pervious</div>
        <div className='text-base text-white bg-blue-500 py-1 px-4 rounded-lg border border-slate-300'>1</div>
        <div className='text-base bg-white py-1 px-4 rounded-lg border border-slate-300'>2</div>
        <div className='text-base bg-white py-1 px-4 rounded-lg border border-slate-300'>3</div>
        <div>...</div>
        <div className='text-base bg-white py-1 px-4 rounded-lg border border-slate-300'>8</div>
        <div className='text-base bg-white py-1 px-4 rounded-lg border border-slate-300'>Next {' >'}</div>
      </div>
    </div>
  )
}

export default ContentRight

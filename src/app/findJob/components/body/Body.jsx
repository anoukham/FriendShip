import React from 'react'
import ContentLeft from './ContentLeft'
import ContentRight from './ContentRight'

const Body = () => {
  return (
    <div className='container mx-auto flex flex-col py-8'>
      <div className='flex gap-4'>
        <a className='flex text-base text-blue-800' href="">Home {``} <p className='pl-4'>/</p></a>
        <a className='flex text-base text-blue-800' href="">Jobs {``} <p className='pl-4'>/</p></a>
        <a className='text-base' href="">Search Results</a>
      </div>
      <div className='flex'>
        <div className='flex'>
            <ContentLeft />
        </div>
        <div className='flex flex-1'>
            <ContentRight />
        </div>
      </div>
      
    </div>
  )
}

export default Body

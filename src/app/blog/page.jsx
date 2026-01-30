"use client";

import React from 'react'
import HeroSection from './components/HeroSection'
import SearchPage from './components/ListData/SearchAndListData'
import JobSeek from './components/JobSeek'
import Header from '@/components/general/Header'
import Footer from '@/components/general/Footer'
import ModalDetail from './components/ListData/ModalDetail'
import { useSelector, useDispatch } from 'react-redux'

const BlogPage = () => {
  const {isOpenModalBlogDetail} = useSelector((state) => state.config);
    const dispatch = useDispatch()
  
  return (
    <div className='bg-gray-100 w-full h-full mx-auto relative'>
      <Header />
      <HeroSection />
      <SearchPage />
      {isOpenModalBlogDetail && <ModalDetail /> }
      {/* <ModalDetail />  */}
      <JobSeek />
      <Footer />
    </div>
  )
}

export default BlogPage

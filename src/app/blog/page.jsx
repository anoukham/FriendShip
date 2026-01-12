import FooterBlog from '@/components/headerFooterBlog/Footer'
import HeaderBlog from '@/components/headerFooterBlog/Header'
import React from 'react'
import HeroSection from './components/HeroSection'
import SearchPage from './components/ListData/SearchAndListData'
import JobSeek from './components/JobSeek'

const BlogPage = () => {
  return (
    <div className='bg-gray-100 w-full h-full mx-auto'>
      <HeaderBlog />
      <HeroSection />
      <SearchPage />
      <JobSeek />
      <FooterBlog />
    </div>
  )
}

export default BlogPage

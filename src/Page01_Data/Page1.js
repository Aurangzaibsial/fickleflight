import React from 'react'
import Hero_section from './COMPONENTS/Hero_section'
import Top_header from './COMPONENTS/Top_header'
import Footer_section from './COMPONENTS/Footer_section'
import Home_content from './COMPONENTS/Home_content'

function Page1 () {
  return (
    <>
      <Top_header />
      <Hero_section/>
      <Home_content/>
      <Footer_section/>
    </>
  )
}

export default Page1
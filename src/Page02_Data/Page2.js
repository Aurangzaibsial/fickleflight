import React from 'react'
import Top_header from '../Page01_Data/COMPONENTS/Top_header'
import Footer_section from '../Page01_Data/COMPONENTS/Footer_section'
import Search_results_section from './Components/Search_results_section'
import Search_results from './Components/Search_Results'

function Page2() {
  return (
    <div className='Page2'>
      <Top_header />
      <Search_results_section/>
      <Search_results />
      <Footer_section />
    </div>
  )
}

export default Page2
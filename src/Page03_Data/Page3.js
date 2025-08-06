import React from 'react'
import Top_header from '../Page01_Data/COMPONENTS/Top_header'
import Footer_section from '../Page01_Data/COMPONENTS/Footer_section'
import Header from './Components/Header'
import Hotel_Results from './Components/Hotel_Results'
import './Styles/Header.css'


function Page3() {
    return (
        <div>
            <Top_header />
            <Header/>
            <Hotel_Results />
            <Footer_section />
        </div>
    )
}

export default Page3
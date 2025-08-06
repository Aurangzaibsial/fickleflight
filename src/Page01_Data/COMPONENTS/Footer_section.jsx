import React from 'react'
import '../styles/Footer_section.css'
import Subscribe_section from './Subscribe_section'
import Footer_form from './Footer_form'
import Footer from './Footer'

const Footer_section = () => {
    return (
        <div className="Footer_section">
            <Subscribe_section/>
            <Footer/>
        </div>
    )
}

export default Footer_section
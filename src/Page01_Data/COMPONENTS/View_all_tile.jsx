import React from 'react'
import arrow_right from '../Images/arrow-right.png'
import '../styles/Pop_destination.css'

const View_all_tile = (PROPS) => {
    return (
        <div className="view_all_app">
            <h1 className='view_btn'>{PROPS.heading}</h1>
            {PROPS.BTN}
        </div>
    )
}

export default View_all_tile
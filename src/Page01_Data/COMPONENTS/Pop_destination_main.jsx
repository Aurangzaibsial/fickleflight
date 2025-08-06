import React from 'react'
import arrow_right from '../Images/arrow-right.png'
import View_all_tile from './View_all_tile'
import PD_Cards_container from '../Javascripts/PD_Cards_container'
import View_all_app from '../Javascripts/View_all_app'
import Cards_titles from '../COMPONENTS/Cards_titles'
import '../styles/Pop_destination.css'

const Pop_destination_main = () => {
    return (
        <div className="Pop_destination_main">
            <div className="destination_tile">
                <div className="title_container">
                    <h1 className='title1 titles'>Plan your next trip</h1>
                    <div className="title2_container">
                        <Cards_titles
                            c_title="Most Popular Destinations"
                        />
                    </div>
                </div>
                <div className="view_all_top">
                    <View_all_tile
                        heading="View all destinations"
                        BTN=<div className="arrow">
                            <img src={arrow_right} alt="" className="arrow_right" />
                        </div>
                    />
                </div>
            </div>
            <div className="cards_container">
                <PD_Cards_container />
            </div>
        </div>
    )
}

export default Pop_destination_main
import React from 'react'
import '../styles/Popular_stays.css'
import Cards_container from '../Javascripts/PD_Cards_container'
import View_all_app from '../Javascripts/View_all_app'
import Cards_titles from '../COMPONENTS/Cards_titles'
import Popular_stays_cards_container from '../Javascripts/Popular_stays_cards_container'

const Popular_stays_main = () => {
    return (
        <div className="popular_stays_main">
            <div className="rec_title">
                <Cards_titles
                    c_title="Popular Stays"
                />
                <div className="view_all_top">
                    <View_all_app />
                </div>
                <div className='Hotel_cards'>
                    <Popular_stays_cards_container/>
                </div>
            </div>
        </div>
    )
}
export default Popular_stays_main
import React from 'react'
import '../styles/Recommended_holidays.css'
import Cards_title from '../Javascripts/Cards_title'
import Cards_titles from '../COMPONENTS/Cards_titles'
import View_all_app from '../Javascripts/View_all_app'
import Rec_cards_container from '../Javascripts/Rec_cards_container'

const Recommended_holidays_main = () => {
    return (
        <div className="recommended_holidays_main">
            <div className="rec_title">
                <Cards_titles
                    c_title="Recomended Holidays"
                />
                <div className="view_all_top">
                    <View_all_app />
                </div>
            </div>
            <div className="rec_cards_container">
                <Rec_cards_container/>
            </div>
        </div>
    )
}

export default Recommended_holidays_main
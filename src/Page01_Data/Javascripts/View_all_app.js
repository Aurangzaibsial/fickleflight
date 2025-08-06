import React from 'react'
import View_all_tile from '../COMPONENTS/View_all_tile'
import arrow_right from '../Images/arrow-right.png'

const View_all_app = () => {
    return (
        <View_all_tile
            heading="View all destinations"
            BTN=    <div className="arrow">
                        <img src={arrow_right} alt="" className="arrow_right" />
                    </div>
        />
    )
}

export default View_all_app
import React, { useState } from 'react'
import Popular_stays from '../styles/Popular_stays.css'
import Stay1 from '../Images/Stay1.png'
import Stay2 from '../Images/Stay2.png'
import Stay3 from '../Images/Stay3.png'
import Stay4 from '../Images/Stay4.png'
import Video from '../Images/video.png'
import Star from '../Images/Star2.png'

function Popular_stays_cards_container() {
    const [stays, setStays] = useState(
        [{
            city_image: <img src={Stay1} alt="Matterhorn Suites" />,
            discription:"Entire bungalow",
            city_name:"Matterhorn Suites",
            Rent:"$575/night",
            Stars:4.9,
            No_of_Reviews:60
        },
        {
            city_image: <img src={Stay2} alt="Discovery Shores" />,
            discription:"2-Story beachfront suite",
            city_name:"Discovery Shores",
            Rent:"$360/night",
            Stars:4.8,
            No_of_Reviews:116
        },
        {
            city_image: <img src={Stay3} alt="NArctic Hut" />,
            discription:"Single deluxe hut",
            city_name:"Arctic Hut",
            Rent:"$420/night",
            Stars:4.7,
            No_of_Reviews:78
        },
        {
            city_image: <img src={Stay4} alt="Lake Louise Inn" />,
            discription:"Deluxe King Room",
            city_name:"Lake Louise Inn",
            Rent:"$244/night",
            Stars:4.6,
            No_of_Reviews:63
        }]
    )
    return (
        <>
            {stays.map((val) => {
                return (
                    <>
                        <div className='Hotel_cards_showcase'>
                            <div className='inside_card'>
                                    {val.city_image}
                                <div className='Stay_details'>
                                    <div className='Stay_details_row'>
                                        <h1 className='discription'>{val.discription}</h1>
                                        <h1 className='city_name'>{val.city_name}</h1>
                                        <h1 className='Rent'>{val.Rent}</h1>
                                    </div>
                                    <div className='Video_BTN'>
                                        <img src={Video} alt="" />
                                    </div>
                                </div>
                                <div className='Ratings'>
                                    <img src={Star} alt="" />
                                    <h1 className='Stars' >{val.Stars}</h1>
                                    <h1 className='Reviews' >({val.No_of_Reviews} reviews)</h1>
                                </div>
                                <button className='More_details_BTN'>
                                    <h1>More Details</h1>
                                </button>
                            </div>
                        </div>
                    </>
                )
            })}
        </>
    )
}

export default Popular_stays_cards_container
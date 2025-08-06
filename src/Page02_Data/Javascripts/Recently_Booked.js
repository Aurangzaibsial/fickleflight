import React, { useState } from 'react'
import '../Styles/Recently_booked.css'
import America from '../Images/american-airlines.png'
import Japan from '../Images/japan.png'
import Turkey from '../Images/turkish.png'
import ANA from '../Images/ANA.png'
import SIA from '../Images/SIA.png'
import Flight_Icon from '../Images/Flight Icon.png'
import Sofa from '../Images/Sofa.png'
import People from '../Images/People.png'

function Recently_Booked() {
    const [book, setBook] = useState(
        [
            {
                Image: <img src={SIA} alt="" />,
                Flight_name: <h1>Singapore Airlines</h1>,
                price: 1128,
                from: "SIN",
                to: "LAX",
                city_name: "Singapore",
                destination: "Los Angeles",
                Flight_icon: <img src={Flight_Icon} alt="" />,
                sofa: <img src={Sofa} alt="" />,
                people: <img src={People} alt="" />,
                class: "Economy",
                adults: 2,
                booked_on: <span>Expedia</span>,
                time: 1
            },
            {
                Image: <img src={SIA} alt="" />,
                Flight_name: <h1>Singapore Airlines</h1>,
                price: 1128,
                from: "SIN",
                to: "LAX",
                city_name: "Singapore",
                destination: "Los Angeles",
                Flight_icon: <img src={Flight_Icon} alt="" />,
                sofa: <img src={Sofa} alt="" />,
                people: <img src={People} alt="" />,
                class: "Economy",
                adults: 2,
                booked_on: <span>Expedia</span>,
                time: 1
            },
            {
                Image: <img src={SIA} alt="" />,
                Flight_name: <h1>Singapore Airlines</h1>,
                price: 1128,
                from: "SIN",
                to: "LAX",
                city_name: "Singapore",
                destination: "Los Angeles",
                Flight_icon: <img src={Flight_Icon} alt="" />,
                sofa: <img src={Sofa} alt="" />,
                people: <img src={People} alt="" />,
                class: "Economy",
                adults: 2,
                booked_on: <span>Expedia</span>,
                time: 1
            },
        ])

    return (
        book.map((val) => {
            return (
                <>
                    <div className='Booking_card'>
                        {/* 1 */}
                        <div>
                            <div>
                                {val.Image}
                                {val.Flight_name}
                            </div>
                            <div>
                                <h1>${val.price}</h1>
                            </div>
                        </div>
                        {/* 2 */}
                        <div>
                            <div>
                                <h1>{val.from}</h1>
                                <h2>{val.city_name}</h2>
                            </div>
                            {val.Flight_icon}
                            <div>
                                <h1>{val.to}</h1>
                                <h2>{val.destination}</h2>
                            </div>
                        </div>
                        {/* 3 */}
                        <div>
                            <div>
                                {val.sofa}
                                <h1>{val.class}</h1>
                            </div>
                            <div>
                                {val.people}
                                <h1>{val.adults} Adults</h1>
                            </div>
                        </div>
                        <div>
                            <h1>Booked on {val.booked_on}</h1>                            
                            <h1>{val.time}s ago!</h1>
                        </div>
                    </div>
                </>
            )

        })
    )
}

export default Recently_Booked
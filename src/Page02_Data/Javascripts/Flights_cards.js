import React from 'react'
import { useState } from 'react'
import '../Styles/Flights_card.css'
import America from '../Images/american-airlines.png'
import Japan from '../Images/japan.png'
import Turkey from '../Images/turkish.png'
import ANA from '../Images/ANA.png'
import SIA from '../Images/SIA.png'
import FlightIcon from '../Images/FlightIcon.png'

function Flights_cards() {
    const [card, setCard] = useState(
        [
            {
                airline_image: <img src={Turkey} alt="" />,
                FlightIcon: <img src={FlightIcon} alt="" />,
                airline_name: 'Turkish Airlines',
                dep_time:'11:35 PM',
                Arrival_time:'4:45 PM',
                from:'SIN',
                TO:'LAX',
                Flight_time:'33H 10M',
                No_Of_Stops:'1',
                Flight_price:723
            },
            {
                airline_image: <img src={SIA} alt="" />,
                FlightIcon: <img src={FlightIcon} alt="" />,
                airline_name: 'Singapore Airlines',
                dep_time:'11:35 PM',
                Arrival_time:'4:45 PM',
                from:'SIN',
                TO:'LAX',
                Flight_time:'33H 10M',
                No_Of_Stops:'1',
                Flight_price:723
            },
            {
                airline_image: <img src={Japan} alt="" />,
                FlightIcon: <img src={FlightIcon} alt="" />,
                airline_name: 'Turkish Airlines',
                dep_time:'11:35 PM',
                Arrival_time:'4:45 PM',
                from:'SIN',
                TO:'LAX',
                Flight_time:'33H 10M',
                No_Of_Stops:'1',
                Flight_price:723
            },
            {
                airline_image: <img src={ANA} alt="" />,
                FlightIcon: <img src={FlightIcon} alt="" />,
                airline_name: 'Turkish Airlines',
                dep_time:'11:35 PM',
                Arrival_time:'4:45 PM',
                from:'SIN',
                TO:'LAX',
                Flight_time:'33H 10M',
                No_Of_Stops:'1',
                Flight_price:723
            },
            {
                airline_image: <img src={Turkey} alt="" />,
                FlightIcon: <img src={FlightIcon} alt="" />,
                airline_name: 'Turkish Airlines',
                dep_time:'11:35 PM',
                Arrival_time:'4:45 PM',
                from:'SIN',
                TO:'LAX',
                Flight_time:'33H 10M',
                No_Of_Stops:'1',
                Flight_price:723
            },
            {
                airline_image: <img src={Japan} alt="" />,
                FlightIcon: <img src={FlightIcon} alt="" />,
                airline_name: 'Turkish Airlines',
                dep_time:'11:35 PM',
                Arrival_time:'4:45 PM',
                from:'SIN',
                TO:'LAX',
                Flight_time:'33H 10M',
                No_Of_Stops:'1',
                Flight_price:723
            },
            {
                airline_image: <img src={Turkey} alt="" />,
                FlightIcon: <img src={FlightIcon} alt="" />,
                airline_name: 'Turkish Airlines',
                dep_time:'11:35 PM',
                Arrival_time:'4:45 PM',
                from:'SIN',
                TO:'LAX',
                Flight_time:'33H 10M',
                No_Of_Stops:'1',
                Flight_price:723
            },
        ])

    return (
        <>
            {card.map((val) => {
                return (
                    <>
                        <div className='Flight_cards'>
                            <div className='Airline_section'>
                                {val.airline_image}
                                <h1 className='airline_name'>{val.airline_name}</h1>
                            </div>
                            <div className='Flights_details_section'>
                                <div className='departure_details'>
                                    <h1>{val.dep_time}</h1>
                                    <h2>{val.from}</h2>
                                </div>
                                <div className='Flight_duration'>
                                    {val.FlightIcon}
                                    <h2>{val.Flight_time},{val.No_Of_Stops}-Stop</h2>
                                </div>
                                <div className='departure_details'>
                                    <h1>{val.Arrival_time}</h1>
                                    <h2>{val.TO}</h2>
                                </div>
                            </div>
                            <div className='Flight_price'>
                                <h1>S$ {val.Flight_price}</h1>
                            </div>
                        </div>
                    </>
                )
            })}

        </>
    )
}

export default Flights_cards
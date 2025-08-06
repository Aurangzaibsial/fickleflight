import React from 'react'
import { useState } from 'react'
import Bed from '../Images/Bed.png'
import Cutlery from '../Images/Cutlery.png'
import Movie from '../Images/Movie.png'
import Taxi from '../Images/Taxi.png'
import Ticket from '../Images/Ticket.png'
import Train from '../Images/Train.png'
import Home_content from '../styles/Home_contents.css'

function Prepare_menu() {
    const [arr, setArr] = useState(
        [{
            image: <img style={{
                backgroundColor:"#F9668D",padding:"15px",borderRadius:"16px"
            }} src={Bed} alt="" />,
            names: 'Hotel'
        },
        {
            image: <img style={{
                backgroundColor:"#FF9B53",padding:"15px",borderRadius:"16px"
            }} src={Ticket} alt="" />,
            names: 'Attractions'
        },
        {
            image: <img style={{
                backgroundColor:"#36DA76",padding:"15px",borderRadius:"16px"
            }} src={Cutlery} alt="" />,
            names: 'Eats'
        },
        {
            image: <img style={{
                backgroundColor:"#FDBF00",padding:"15px",borderRadius:"16px"
            }} src={Train} alt="" />,
            names: 'Commute'
        },
        {
            image: <img style={{
                backgroundColor:"#4DABFF",padding:"15px",borderRadius:"16px"
            }} src={Taxi} alt="" />,
            names: 'Taxi'
        },
        {
            image: <img style={{
                backgroundColor:"#4DABFF",padding:"15px",borderRadius:"16px"
            }} src={Movie} alt="" />,
            names: 'Movies'
        }]
    )

    return (
        <>
            {arr.map((val) => {
                return (
                    <div style={{
                        display:"flex",flexDirection:"column"
                    }} className='trip_menu_items'>
                        <div className='image'><a href="">{val.image}</a></div>
                        <div className='names'><h1>{val.names}</h1></div>
                    </div>
                )
            })}
        </>
    )
}

export default Prepare_menu
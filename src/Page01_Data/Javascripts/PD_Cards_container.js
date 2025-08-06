import React, { useState } from 'react'
import ParisImage from '../Images/ParisImage.png'
import GreeceImage from '../Images/GreeceImage.png'
import NorwayImage from '../Images/NorwayImage.png'
import TuscanyImage from '../Images/TuscanyImage.png'
import '../styles/Pop_destination.css'

function PD_Cards_container() {
    const [array, setArra] = useState(
        [{
            city_image: <img src={ParisImage} alt="ParisImage" />,
            city: 'Paris',
            price: '$699'
        },
        {
            city_image: <img src={GreeceImage} alt="GreeceImage" />,
            city: 'Greece',
            price: '$1079'
        },
        {
            city_image: <img src={NorwayImage} alt="NorwayImage" />,
            city: 'Norway',
            price: '$895'
        },
        {
            city_image: <img src={TuscanyImage} alt="TuscanyImage" />,
            city: 'Tuscany',
            price: '$1245'
        }]
    )
    return (
        <>
            {array.map((val) => {
                return (
                    <>
                        <div className='col'>
                            <div className='city_card'>
                                {val.city_image}
                                <div className='cards_details'>
                                    <h1 className='city_name'>{val.city}</h1>
                                    <div className='cards_info'>
                                        <h1 className='from'>FROM</h1>
                                        <h1 className='price'>{val.price}</h1>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                )
            })}
        </>
    )
}

export default PD_Cards_container
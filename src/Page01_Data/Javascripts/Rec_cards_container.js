import React, { useState } from 'react'
import Holiday1 from '../Images/Holiday1.png'
import Holiday2 from '../Images/Holiday2.png'
import Holiday3 from '../Images/Holiday3.png'
import Holiday4 from '../Images/Holiday4.png'

const Rec_cards_container = () => {
    const [rh, setRh] = useState(
        [{
            city_image: <img src={Holiday1} alt="ParisImage" />,
            city: 'Bali',
            city_code: '4D3N',
            price: '$899'
        },
        {
            city_image: <img src={Holiday2} alt="ParisImage" />,
            city: 'Swiss',
            city_code: '6D5N',
            price: '$900'
        },
        {
            city_image: <img src={Holiday3} alt="ParisImage" />,
            city: 'Boracy',
            city_code: '5D4N',
            price: '$699'
        },
        {
            city_image: <img src={Holiday4} alt="ParisImage" />,
            city: 'Palawan',
            city_code: '4D3N',
            price: '$789'
        }]
    )

    return (
        <>
            {rh.map((val) => {
                return (
                    <>
                        <div className='Rec_cards'>
                            <a href="">
                                <div className='city_image'>
                                    {val.city_image}
                                </div>
                                <div className='city_info'>
                                    <div className='Name_Code'>
                                        <h1 className='city_name'>{val.city}</h1>
                                        <h1 style={{
                                            color: '#999999'
                                        }} className='country_code'>{val.city_code}</h1>
                                    </div>
                                    <h1 className='city_price'>{val.price}</h1>
                                </div>
                            </a>
                        </div>
                    </>
                )
            })}
        </>
    )
}

export default Rec_cards_container
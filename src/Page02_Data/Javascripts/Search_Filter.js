import React from 'react'
import { useState } from 'react'

function Search_Filter () {
    const [filter, setFilter] = useState([
        {
            manu: 'Stop',
            checkbox1: <input type="checkbox" />,
            checkbox2: <input type="checkbox" />,
            checkbox_info1: "1 Stop",
            checkbox_info2: "2 Stop"
        },
        {
            manu: 'Stop',
            checkbox1: <input type="checkbox" />,
            checkbox2: <input type="checkbox" />,
            checkbox_info1: "Book on Fickleflight",
            checkbox_info2: "Official Airline Websites"
        },
        {
            manu: 'Stop',
            checkbox1: <input type="checkbox" />,
            checkbox2: <input type="checkbox" />,
            checkbox_info1: "Official Airline Websites",
            checkbox_info2: "No long stop-overs"
        },
        {
            manu: 'Stop',
            checkbox1: <input type="checkbox" />,
            checkbox2: <input type="checkbox" />,
            checkbox_info1: "Singapore Airlines",
            checkbox_info2: "Qatar Airways"
        }
    ])
    return (
        <>
            {filter.map((val) => {
                return (
                    <>  
                        <div className='Filter_menu'>
                            <h1 className='Filter_option'>{val.manu}</h1>
                            <div className='Filter_data'>
                                {val.checkbox1} <span>{val.checkbox_info1}</span><br />
                            </div>
                            <div className='Filter_data'>
                                {val.checkbox2} <span>{val.checkbox_info2}</span>
                            </div>
                        </div>
                    </>
                )
            })}
        </>
    )
}

export default Search_Filter
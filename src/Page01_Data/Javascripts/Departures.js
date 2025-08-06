import React from 'react'
import Flight_icons from '../Images/Flight icons.png'
import { useState } from 'react'

function Departures() {
    const [dep, setDep] = useState(
        [{
            image: <img src={Flight_icons} alt="" />,
            from: "SIN",
            to: "LAX",
            time: "Depart on: 7 Sep 2021"
        },
        {
            image: <img src={Flight_icons} alt="" />,
            from: "MY",
            to: "DUB",
            time: "Depart on: 9 Sep 2021"
        }]
    )

    return (
        <>
            {dep.map((val) => {
                return (
                    <>
                        <div className="departure">
                            <div className="to_earn">
                                <div className="from_details">
                                    <h1>{val.from}</h1>
                                </div>
                                <div className="duration">
                                    {val.image}
                                </div>
                                <div className="to_details">
                                    <h1>{val.to}</h1>
                                </div>
                            </div>
                            <div className="dep_time"><span>{val.time}</span></div>
                        </div>
                    </>
                )
            })
            }
        </>
    )
}

export default Departures
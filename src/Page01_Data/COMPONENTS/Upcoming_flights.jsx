import React from 'react'
import Flight_icons from '../Images/Flight icons.png'
import Prepare_menu from '../Javascripts/Prepare_menu'
import Pop_destination_main from '../COMPONENTS/Pop_destination_main'
import Departures from '../Javascripts/Departures'

const Upcoming_flights = () => {
  return (
    <div className="upcoming_flights">
      <h1 className='recent_searches'>Recent Searches</h1>
      <div className="flight_details">
        <div className="departures">
          <Departures/>
        </div>
      </div>
      <div className="prepare_menu">
        <h1 className='menu_title'>Prepare for your trip</h1>
        <div className="trips_menu">
          <Prepare_menu />
        </div>
      </div>
    </div>
  )
}

export default Upcoming_flights
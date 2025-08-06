import React from 'react'
import '../styles/Home_contents.css'
import '../styles/Pop_destination.css'
import Prepare_menu from '../Javascripts/Prepare_menu'
import Upcoming_flights from './Upcoming_flights' 
import Pop_destination_main from './Pop_destination_main'
import Recommended_holidays_main from './Recommended_holidays_main'
import Popular_stays_main from '../COMPONENTS/Popular_stays_main'

const Home_content = () => {
  return (
    <div className="Home_content">
      <Upcoming_flights/>
      <Pop_destination_main/>
      <Recommended_holidays_main/>
      <Popular_stays_main/>
    </div>
  )
}

export default Home_content
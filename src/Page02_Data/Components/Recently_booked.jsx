import React from 'react'
import '../Styles/Recently_booked.css'
import Recently_Booked from '../Javascripts/Recently_Booked'
import arrow from  '../Images/arrow.png'

const Recently_booked = () => {
  return (
    <div className="Recently_booked">
      <h1 className='Recent_banner'>RECENTLY BOOKED</h1>
      <div className='Bookings_showcase'>
        <Recently_Booked />
        <button>
          <h1>Show more</h1>
          <img src={arrow} alt="" />
        </button>
      </div>
    </div>
  )
}

export default Recently_booked
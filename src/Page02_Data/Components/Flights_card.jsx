import React from 'react'
import Flights_cards from '../Javascripts/Flights_cards'
import '../Styles/Flights_card.css'

const Flights_card = () => {
  return (
    <div className="Flights_Showcase">
      <p>10 out of 177 Results</p>
      <Flights_cards />
      <button className='Show_more_btn'>Show More Results</button>
    </div>
  )
}

export default Flights_card
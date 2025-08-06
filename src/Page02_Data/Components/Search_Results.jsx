import React from 'react'
import '../Styles/Search_results.css'
import Search_filter from './Search_filter'
import Flights_card from './Flights_card'
import Recently_booked from './Recently_booked'

const Search_Results = () => {
  return (
    <div className="Search_results">
      <Search_filter />
      <div className="Results_section">
        <Flights_card />
        <Recently_booked />
      </div>
    </div>
  )
}

export default Search_Results
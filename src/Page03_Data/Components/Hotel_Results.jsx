import React from 'react'
import No_Of_Results from '../Javascripts/No_Of_Results'
import filters from '../Images/filters.png'

export default function Hotel_Results() {
    return (
        <div className='Hotel_Results'>
            <div className='Results_Sumary'>
                <div className="top_results">
                    <No_Of_Results />
                </div>
                <div className="Filters">
                    <h1>Filters</h1>
                    <img src={filters} alt="" />
                </div>
            </div>
            <div className="Results_Section">
                
            </div>
        </div>
    )
}

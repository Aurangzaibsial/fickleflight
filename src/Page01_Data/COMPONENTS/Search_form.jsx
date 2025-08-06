import React from 'react'
import Search_from_imputs from './Search_from_imputs'

const Search_form = () => {
    return (
        <div className="search_form">
            <div className="form_inputs">
                <div className="form_title">
                    <h1>Search Flights</h1>
                    <div className="flight_options">
                        <div className="radio1">
                            <input className='btn' id='radio1' type="radio" name='radio' />
                            <label className='lab' htmlFor="radio1">Return</label>
                        </div>
                        <div className="radio2">
                            <input className='btn' id='radio2' type="radio" name='radio' />
                            <label className='lab' htmlFor="radio2">One-Way</label>
                        </div>
                    </div>
                </div>
                <Search_from_imputs/>
            </div>
        </div>
    )
}

export default Search_form
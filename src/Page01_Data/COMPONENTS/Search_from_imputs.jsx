import '../styles/Hero_section.css'

const Search_from_imputs = () => {
    return (
        <div className="inputs_row">
            <div className="departure, field">
                <div className="input_field">
                    <label className='label_container' htmlFor="">Departure</label><br />
                    <input className='input_container' type="text" placeholder='Singapore (SIN)' />
                </div>
            </div>
            <div className="arrival, field">
                <div className="input_field">
                    <label className='label_container' htmlFor="">Arrival</label><br />
                    <input className='input_container' type="text" placeholder='Los Santos (LS)' />
                </div>
            </div>
            <div className="date, field">
                <div className="input_field">
                    <label className='label_container' htmlFor="">Date</label><br />
                    <input className='input_container' type="date" />
                </div>
            </div>
            <div className="button_group">
                <button className='Search_button' type='submit'>Search flights</button>
            </div>
        </div>
    )
}

export default Search_from_imputs
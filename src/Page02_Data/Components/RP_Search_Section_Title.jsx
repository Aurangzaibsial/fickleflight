import React, { useState } from 'react'
// import { useSearchParams } from 'react-router-dom'
import Search_from_imputs from '../../Page01_Data/COMPONENTS/Search_from_imputs'


function RP_Search_Section_Title() {
    const [search, setSearch] = useState("Where are you off too?")

    return (
        <div className="Search_Title">
            <div className="Search_form_Title">
                <h1>{search}</h1>
            </div>
            <div className="Search_form">
                <Search_from_imputs />
            </div>
        </div>
    )
}

export default RP_Search_Section_Title
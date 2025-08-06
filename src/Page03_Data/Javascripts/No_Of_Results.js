import React from 'react'
import { useState } from 'react'

function No_Of_Results() {
  const [Results, setResults] = useState([
    {
      no_of_results: 200
    }
])
  return (
    <>
      {Results.map((val)=>{
        return(
          <div className='results'>
            <h1>{val.no_of_results}+ Results</h1>
          </div>
        )  
      })}
    </>
  )
}

export default No_Of_Results
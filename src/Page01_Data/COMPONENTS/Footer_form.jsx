import React from 'react'

const Footer_form = () => {
  return (
    <div className="footer_form">
        <p className="form_text">Fill in your details to join the party!</p>
        <div className="form_fields">
            <input className='username' placeholder='Your name' type="text" />
            <input className='Email' placeholder='Email address' type="text" />
            <button type='submit'>Submit</button>
        </div>
    </div>
  )
}

export default Footer_form
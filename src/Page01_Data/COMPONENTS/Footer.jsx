import React from 'react'
import '../styles/Footer.css'
import Fickle_Flight_symbol from '../Images/Fickle_Flight_symbol.png'
import Facebook_with_cicrle from '../Images/facebook-with-circle.png'
import Instagram_with_circle from '../Images/instagram-with-circle.png'
import Twitter_with_circle from '../Images/twitter-with-circle.png'

const Footer = () => {
    return (
        <div className="Footer">
            <div className="Bio">
                <img src={Fickle_Flight_symbol} alt="" />
                <p>Fickle Flight is your one-stop travel portal. We offer hassle free flight and hotel bookings. We also have all your flight needs in you online shop.</p>
                <div className="social_icons">
                    <di className="Icons">
                        <img src={Facebook_with_cicrle} alt="" />

                    </di>
                    <di className="Icons">
                        <img src={Instagram_with_circle} alt="" />

                    </di>
                    <di className="Icons">
                        <img src={Twitter_with_circle} alt="" />

                    </di>
                </div>
            </div>
            <div className="line"></div>
            <div className="Links">
                <div className="Footer_links">
                    <h1>Company</h1>
                    <ul>
                        <a href=""><li>About</li></a>
                        <a href=""><li>News</li></a>
                        <a href=""><li>Careers</li></a>
                        <a href=""><li>How we work</li></a>
                    </ul>
                </div>
                <div className="Footer_links">
                    <h1>Support</h1>
                    <ul>
                        <a href=""><li>Account</li></a>
                        <a href=""><li>Support Center</li></a>
                        <a href=""><li>FAQ</li></a>
                        <a href=""><li>News</li></a>
                    </ul>
                </div>
                <div className="Footer_links">
                    <h1>More</h1>
                    <ul>
                        <a href=""><li>Covid Advisory</li></a>
                        <a href=""><li>Airline Fees</li></a>
                        <a href=""><li>Tips</li></a>
                        <a href=""><li>Quarantine Rules</li></a>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Footer
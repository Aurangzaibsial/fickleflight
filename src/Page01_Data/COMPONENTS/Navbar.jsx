import React from 'react'
import icon from '../Images/notification bell.png'
import person from '../Images/profile picture.png'
import Logo from '../Images/Symbols.png'
import '../styles/Navbar.css'
import { BrowserRouter as Router, Link, Routes, Route, Switch, BrowserRouter } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className="Navbar">
            <div className="logo"><Link to="/"><img src={Logo} alt="" /></Link></div>
            <div className="Navigation">
                <ul className='Navigation_menu'>

                    <li><Link style={{
                        textDecoration: "none",
                        color: "#1262AF"
                    }} to="/">Explore</Link></li>

                    <li><Link to="/Search">Search</Link></li>
                    <li><Link to="/Hotels">Hotels</Link></li>
                    <li><Link to="/Offers">Offers</Link></li>
                </ul>
                <div className="profile">
                    <a href=""><img className='bell' src={icon} alt="" /></a>
                    <a href=""><img className='DP' src={person} alt="" /></a>
                </div>
            </div>

        </div>
    )
}

export default Navbar
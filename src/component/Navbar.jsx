import React from 'react'
import './Navbar.css/'
import logo from "../assets/LOGO.png"

function Navbar() {
  return (
    <div className="nav">
         <img src={logo} alt="logo" />
      <ul>
        <li><a href="okohfrancis194@gmail.com">Email</a></li>
        <li><a href="+2348027744097">Contact</a></li>
        <li><a href="">About</a></li>
      </ul>
      <button className='SubBtn'>Subscribe</button>
      
    </div>
  )
}

export default Navbar
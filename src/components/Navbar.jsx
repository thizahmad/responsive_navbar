import React from 'react'
import { useState } from 'react'
import './Navbar.css'
import Logo from '../image/logo.png'
import { FaBars, FaTimes } from 'react-icons/fa'

const Navbar = () => {
  const [nav, setNav] = useState(false)

  const handleNav = () => {
    console.log("clicked")
    setNav(!nav)
  }

  return (
    <div className='navbar'>
        <div className='logo'>
          <img src={Logo} alt="logoo" />
        </div>
        <ul className={nav ? 'nav-menu active' : 'nav-menu'}>
          <li className='nav-item'><a href="/">Home</a></li>
          <li className='nav-item'><a href="/">About</a></li>
          <li className='nav-item'><a href="/">FAQ</a></li>
          <li className='nav-item'><a href="/">Contact</a></li>
        </ul>
        <div onClick={handleNav} className='hamburger'>
          {nav ? (<FaTimes size={30} style={{color: '#f8f8f8'}}/>) : <FaBars size={30} style={{color: '#f8f8f8'}}/>}
          
        </div>
    </div>
  )
}

export default Navbar
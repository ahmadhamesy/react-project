import React from 'react'
import  '../Style/NavBar.css'

import {Link} from 'react-router-dom';

const NavBar = () => {
  return (
    <div className="navbar">
     <h2>My Restaurant</h2>
        <div className="hiddenLinks">
          <Link to="/"> Home </Link>
          <Link to="/ManageMenu"> Add Menu </Link>
          <Link to="/About"> About </Link>
          <Link to="/Contact"> Contact </Link>
        </div>
      
      <div className="rightSide">
       <Link to="/"> Home </Link>
          <Link to="/ManageMenu"> Add Menu </Link>
          <Link to="/About"> About </Link>
          <Link to="/Contact"> Contact </Link>
        
      </div>
    </div>
  )
}

export default NavBar


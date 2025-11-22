import React from 'react';
import './Navb.css'
import { Link } from 'react-router-dom';

function Navb() {
  return (
    <div className='navbar-home'>
  <nav className="navbar bg-body-tertiary">
    <div className="container-fluid nav-inner">
      <span className="logo">
        <span className="logo-icon">Resume</span>Builder</span>
      <div className="nav-links">
        <Link to="/">HOME</Link>
        <Link to="/create-resume">CREATE</Link>
        <Link to="/view-resume">VIEW RESUMES</Link>
      </div>
    </div>
  </nav>
</div>

  )
}

export default Navb
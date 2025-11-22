import React from 'react';
import './Home.css'
import { Link } from 'react-router-dom';
import resimg from '../Components/Image/resume-new-business-launch-plan-concept.jpg'

function Home() {
  return (
    <div className='rb-bg'>
      <div className='row'>
      <div className='txt col-md-6'>
      <span className='rb-hd'><h1>Welcome to <span> Resume Builder </span><br/>Your Gateway to a professional Future!</h1></span>
      <p>Build a standout resume in minutes with our easy-to-use resume builder. <br/>
       Choose from customizable templates, get expert tips, <br/>
       and take the next step toward your dream job – all in one place!</p>
      <Link to={'/create-resume'}><button className='rb-btn-1'>Create New</button></Link>
      </div>
      <div className='resumimg col-md-6'>
        <img src={resimg}/>
      </div>
      </div>
    </div>
  )
}

export default Home
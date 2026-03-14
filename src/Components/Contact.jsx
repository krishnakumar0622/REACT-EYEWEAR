import React from 'react'
import '../styes/contact.css'
import Navbar from './Navbar'

import PlaceIcon from '@mui/icons-material/Place';
import EmailIcon from '@mui/icons-material/Email';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import Footer from './Footer';
const Contact = () => {
  return (
    <>
    <div className="bg">
      {/* <Navbar/> */}

      <h2>CONTACT</h2>

      
    </div>
    <div className="container">
        <div className="touch">
          <div className="to">
            <h3>Get in touch</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut id leo tempor, congue justo at, lobortis orci.</p>
          <p id='p1'><PlaceIcon/>123 Fifth Avenue, New York, NY 10160</p>
          <p id='p1'><EmailIcon/>contact@info.com</p>
         <p id='p1'><LocalPhoneIcon/>9486789352</p>
          </div>
         

          
        </div>
        <div className="form">
          <form >
            <h4>NAME <sup>*</sup></h4>
            <input id='i1' type="text"  placeholder='First Name'/>
            <input id='i1' type="text" placeholder='Second Name' />
            <h4>EMAIL<sup>*</sup></h4>
            <input type="text" />
            <h4>MESSAGE</h4>
            <textarea></textarea>
            <br />
            <button>SEND</button>
          </form>

        </div>
  

      </div>
            <div className="map">
          <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.9951431576765!2d77.62578477500551!3d13.035980913463625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae10d44b95e597%3A0x4991aa1f4c90c4d1!2sJSpiders%20Hebbal!5e0!3m2!1sen!2sin!4v1771305972311!5m2!1sen!2sin"
  width="1420"
  height="450"
  style={{ border: 0 }}
  // allowFullScreen
  // loading="lazy"
  // referrerPolicy="no-referrer-when-downgrade"
></iframe>

        </div>
        <Footer/>
    </>
  )
}

export default Contact
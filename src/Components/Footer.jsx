import React from 'react'

import '../styes/footer.css'
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
const Footer = () => {
  return (
 <>
 <div className="footer">
   <div className="fo1">
    
         <span>
                Riccardo
            </span>
            <br />
            <h5>Eyewear</h5>
    
   </div>
   <div className="fo1">
    <h2>About Us</h2>
    <ul className='op1'>
        <li>Home</li>
        <li>Men</li>
        <li>Women</li>
        <li>About Us</li>
        <li>Contact</li>
    </ul>
    

   </div>
   <div className="fo1">
    <h2>Useful Links</h2>
    <ul className='op1'>
        <li>Privacy Policy</li>
        <li>Refund Policy</li>
        <li>Shipping Informations</li>
        <li> Terms and Conditions</li>
        <li>FAQ,s</li>
    </ul>

   </div>
   <div className="fo1">
    <h2>Contact</h2>
    <ul className='op2'>
        <li >123 Fifth Avenue, New York, NY 10160</li>
        <li>kk2898501@gmail.com</li>
        <li>+91 9486789352</li>
    </ul>

   </div>
 </div>
 
 <div className="footer2">
    <div className="copy">
        <h1>Copyright © 2026 Eyewear Store | Powered by Eyewear Store</h1>

    </div>
    <div className="social">
       <div className="pic">
         <FacebookIcon/>
        <TwitterIcon/>
        <InstagramIcon/>
       </div>


    </div>
 </div>
 </>
  )
}

export default Footer
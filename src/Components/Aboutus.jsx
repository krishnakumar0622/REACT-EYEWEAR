import React from 'react'
import Navbar from './Navbar'
import '../styes/about.css'
import img1 from '../assets/img/bgabout3.jpeg'
import DiscountIcon from '@mui/icons-material/Discount';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PaymentsIcon from '@mui/icons-material/Payments';
import Footer from '../Components/Footer';
const Aboutus = () => {
    return (

        <>
            <div className="aboutus">
                {/* <Navbar /> */}

                <h2>About Us</h2>

            </div>
            <div className="cont">
                <h2>About us</h2>
                <h3>We are an  <br />eyewear brand <br /> from Milan, <br /> Italy</h3>
                <p>Lorem ipsum dolor sit amet, consectetur  <br />adipiscing elit. Nunc iaculis sapien erat. <br /> Sed ornare lectus sit amet felis posuere, <br /> semper sodales risus iaculis. Sed quis <br /> sodales magna. Ut in efficitur leo. Proin vel <br /> commodo justo, vitae pellentesque enim. <br /> Curabitur ultrices fringilla cursus. Nulla sed <br /> laoreet risus.</p>
            </div>
            <div className="bg2">

            </div>
            <div className="cont2">
                <div className="img">
                    <h2>Our <br />
                        Vision</h2>
                    <img src={img1} />

                </div>
                <div className="para">
                    <div className="cont31">
                         <h2>Metus eu nisl vehicula</h2>
                    <h3>Integer tristique metus eu nisl vehicula et</h3>
                    <p>Vivamus sem enim, viverra et maximus eget, volutpat pellentesque lacus. Proin non felis dictum, lacinia enim in, tristique ex. Fusce ac aliquam est. Nunc molestie sapien lacus. Nam sagittis, tortor feugiat sodales lobortis, sapien ex efficitur sem, vel pharetra ante turpis ut purus. Phasellus dignissim mollis auctor. Quisque egestas turpis et sem semper bibendum. Praesent eleifend turpis nec ex blandit, non vehicula dui congue. Mauris interdum mauris dolor.</p>
                    <p>Sed in mauris tortor. Maecenas ullamcorper nisi a maximus consequat. Donec imperdiet tempus nisl id aliquam. Nunc aliquet quis orci nec pharetra.</p>


                    </div>
                   
                       
                </div>
            </div>
            <div className="cont4">
              
              <div className="box1">
               <div className="img">
                 <DiscountIcon/>
               </div>
               <h1>Big discounts</h1>
               <p>Integer euismod  <br /> blandit nunc sit amet <br /> sollicitudin. Fusce <br /> quis orci viverra, <br /> cursus justo lipsum <br /> dolor.</p>

              </div>
              <div className="box1">
               <div className="img">
                 <LocalShippingIcon/>
               </div>
               <h1>Free Shipping</h1>
 <p>Integer euismod  <br /> blandit nunc sit amet <br /> sollicitudin. Fusce <br /> quis orci viverra, <br /> cursus justo lipsum <br /> dolor.</p>
                
              </div>
              <div className="box1">
             <div className="img">
                <PaymentsIcon />
             </div>
             <h1>Secure payments</h1>
             <p>Integer euismod  <br /> blandit nunc sit amet <br /> sollicitudin. Fusce <br /> quis orci viverra, <br /> cursus justo lipsum <br /> dolor.</p>
              </div>
              
            </div>
            <Footer/>
            
        </>
    )
}

export default Aboutus
import React from 'react'
import Navbar from './Navbar'
import '../styes/home.css'
import DiscountIcon from '@mui/icons-material/Discount';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PaymentsIcon from '@mui/icons-material/Payments';
import Footer from '../Components/Footer'
import Loading from './Loading';

const Home = () => {
  return (
    <>
    <div className="home">
      {/* <Navbar/> */}
      <div className="h1">
    <h5>    
     Original Sunglasses</h5>
     <h1>Original Sunglasses</h1>
     <p>Fusce scelerisque tellus eget nisl vulputate, et eleifend  <br /> sapien tempor nulla tristique.</p>
     <button>SHOP NOW</button>
      
</div>

        
    </div>
    <div className="cont1">
  <div className="box1">

    <h5>Text Here</h5>
    <h1>A few words about  us</h1>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
    <button>READ MORE</button>
  </div>
  <div className="box2"></div>
  <div className="box3"></div>
</div>
<div className="cont3">
  <h1>Be different in your own way!</h1>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
  <button>SHOP NOW</button>
    
</div>
<div className="client-reviews">
     <h5>Clients’ reviews</h5>
     <h2>Testimonials</h2>
     <div className="rate">
      ⭐⭐⭐⭐⭐⭐
     </div>
     <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repellendus assumenda odit repudiandae corrupti temporibus officiis tempore, doloribus perspiciatis sit praesentium autem numquam quae cum explicabo eveniet, sunt dolores dicta consequatur.</p>
     <button>READ MORE</button>
</div>
<div className="cont5">
  <div className="text">
    <h1>How to take care of your eyewear</h1>
    <p>Curabitur neque ex, facilisis id venenatis in, tincidunt at augue. Etiam lobortis commodo tristique. Aliquam convallis pulvinar facilisis.

</p> <button>RAED MORE</button>

  </div>
  <div className="imgbg">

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
  {/* <Loading/> */}
            <Footer/>
    </> 
  )
}

export default Home
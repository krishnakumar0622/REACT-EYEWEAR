import React from 'react'
import '../styes/navbar.css'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

import SearchIcon from '@mui/icons-material/Search';
import { NavLink } from 'react-router-dom';


const Navbar = ({setShowform}) => {
 
  return (
    <div className="navbar">
        <ul>
            <li><NavLink to='/'>HOME</NavLink></li>
            <li><NavLink to='/men'>MEN</NavLink></li>
            <li><NavLink to='/women'>WOMEN</NavLink></li>
            <li><NavLink to='/about'> ABOUT US</NavLink></li>
           <li> <NavLink to='/contact'>CONTACT</NavLink></li>
            
        </ul>
        <div className="logo">
            <span>
                Riccardo
            </span>
            <br />
            <h5>Eyewear</h5>

        </div>
      <div className="login">
        <div className="search">
          <SearchIcon/>

        </div>
        
        <div className="cart">
            {/* <span>$0.0</span> */}
            
            <NavLink to='/cart'><ShoppingCartIcon/></NavLink>


        </div>
        <div className="log"  onClick={()=>setShowform(true)}>
            LOG IN
        </div>

      </div>
    </div>
  )
}

export default Navbar
import React, { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Contact from './Components/Contact'
import Home from './Components/Home'
import Aboutus from './Components/Aboutus'
import { FoodBankTwoTone } from '@mui/icons-material'
import Footer from './Components/Footer'
import Men from './Components/Men'
import Womens from './Components/Womens'
import CartItems from './Components/CartItems'
import Loginpopup from './Components/Loginpopup'

const App = () => {
  let [showform,setShowform]=useState(false);
  return (
    <>
    {showform?<Loginpopup setShowform={setShowform}/>:<></>}
    
    <BrowserRouter>
    
<Navbar setShowform={setShowform}/>
    
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/contact' element={<Contact/>}></Route>
      <Route path='/about' element={<Aboutus/>}></Route>
      <Route path='/men' element={<Men/>}></Route>
      <Route path='/women' element={<Womens/>}></Route>
      <Route path='/cart' element={<CartItems/>}></Route>

       
    </Routes>
   
    </BrowserRouter>
    </>
     
  )
}

export default App
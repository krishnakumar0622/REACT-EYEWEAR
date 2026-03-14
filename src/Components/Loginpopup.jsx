import React from 'react'

import '../styes/loginpopup.css'
const Loginpopup = ({setShowform}) => {
  return (
    <div className="login-popup">
      <form  className='form-data'>
       
        <p className='btn1' onClick={()=>setShowform(false)}>X</p>
        <h2>LOGIN</h2>
        <input type="number" placeholder='enter your mobile number' />
        <input type="password" placeholder='enter your password' />
        <br />
        
        <button>LOGIN </button>
      </form>
    </div>
  )
}

export default Loginpopup;
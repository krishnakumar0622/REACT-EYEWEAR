import React, { useEffect, useState } from 'react'
import '../styes/cartItem.css'
import axios from 'axios'
import Navbar from './Navbar'
import Footer from './Footer'

const CartItems = () => {

    let [cart , setCart] = useState([])

    let Apifetch = async () => {
        let url = await fetch(`http://localhost:4000/cartitems`)
        // console.log(url)
        let res =  await url.json()
        setCart(res)
    }
    useEffect(()=>{
        Apifetch()
    },[])

    console.log(cart)

    let deleteCartitem = async (id) => {
        let bool = window.confirm(`Do you want to delete this cart item`)
        if(bool){
            await axios.delete(`http://localhost:4000/cartitems/${id}`)
            alert(`CartItem is Deleted`)
        }else {
            alert(`CartItem is Not Deleted`)
        }
    }
   const totalPrice = cart.reduce((sum, item) => {
  return sum + Number(item.price);
}, 0);

    return (
    <>
        <div className="cartitems">
            <div className="topic">
              
                <h1>CART ITEMS</h1>
            </div>
            <div className="table">
                <table border={1}>
                    <thead>
                        <tr>
                            <th>SI.NO</th>
                            <th>MODEL</th>
                            <th>PRICE</th>
                            <th>IMAGE</th>
                            
                            <th>REMOVE</th>
                            
                        </tr>
                    </thead>
                    <tbody>
                        {cart.map((elem,index)=>{
                            let {image, price, model,id} = elem
                            return(
                                    <tr>
                                        <td>{index+1}</td>
                                        <td>{model}</td>
                                        <td>{price}</td>
                                        <td><img src={image} alt="" /></td>
                                        <td><button onClick={()=>deleteCartitem(id)}>DELETE</button></td>
                                       
                                        
                                    </tr>
                            )
                        })}
                    </tbody>
                </table>
                <hr />
                <h2>Total Amount: ₹{totalPrice}</h2>

            </div>
            
        </div>
        <Footer/>
    </>
    )
}

export default CartItems
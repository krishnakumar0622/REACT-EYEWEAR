import React, { useEffect, useState } from 'react'
import Navbar from '../Components/Navbar'
import '../styes/men.css'
import Footer from '../Components/Footer'
import Womens from '../Components/Womens'

const Men = () => {
    let [eyedata , SetEyedata] = useState([])

        let fetchApi = async () => {
        let apiurl = await fetch(`http://localhost:4000/eyewear`)
        let res = await apiurl.json()
        SetEyedata(res)
    }
    useEffect(()=>{
        fetchApi()
    },[])
    // console.log(eyedata)

    let addtoCart = async (id) => {
        let cartData = eyedata.filter((elem)=>{
            return elem.id === id
        })

        let bool = window.confirm('Do you want to add the product to Cart...?')
        if(bool){
            fetch(`http://localhost:4000/cartitems` , {
                method : 'POST',
                headers : {'content-type' : 'application/json'},
                body : JSON.stringify(...cartData)
            })
            alert('Product is added to Cart')
        }else {
            alert('Product Item is not Added')
        }
    }


    let menData = eyedata.filter((elem)=>elem.gender === 'Men')
    let womenData = eyedata.filter((elem)=>elem.gender === 'Women')
    console.log(womenData)

    return (
    <>
        <div className="head">
            {/* <Navbar/> */}
           <h1> MENS </h1>

            <div className="contents">
                {menData.map((elem,index)=>{
                            let {image, price, model,id} = elem
                            return(
                                <div className='card' key={index}>
                                    <div className="image">
                                        <img src={image} alt="" />
                                    </div>
                                    <div className="rating">⭐⭐⭐⭐⭐</div>
                                    <div className="model">{model}</div>
                                    <div className="price">₹{price}</div> 
                                    <div className="btn"><button onClick={()=>addtoCart(id)} >Add to Cart</button></div>                                
                                
                                </div>
                            )
                            })}
            </div>
           
        </div> 
 
        <Footer/>
       
         
    </>
    )
}

export default Men






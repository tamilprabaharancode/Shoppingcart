import React from 'react'
// import testimg from "./imgages/apple.jpeg"
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import {useCart} from 'react-use-cart'

const Itemcart = (props) => {
  const {addItem} = useCart()
  return (
  <>
  <div className='col-2 ms-3 '>
    <div className="card p-0 over-flow-hidden h-100 mb-4 shadow">
        <img src={props.img} className='card-img-top img-fluid h-50' alt='nothing'></img>
    <div className='card-body'>
        <h5 className='card-title '>{props.itemname}</h5>
        <h5 className='card-title '>₹ {props.price} price</h5>
        <p className='card-text '>{props.desc}</p>
        <button className='btn btn-primary' onClick={()=>addItem(props)}>addd to card</button>
    </div>
    </div>
  </div>
  </>
  )
}

export default Itemcart

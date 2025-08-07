import React from 'react'
import Itemcart from './Itemcart'
import data from './data'


const Home = () => {
  return (
    <>
    <h1 className="text-center bg-info mt-5 mb-5">shopping cart craeted by tamilprabaharan fullstack mern</h1>
    <div className='row justify-content-center'>
      {
        data.productdata.map((item,intext)=>{
          return(
            <Itemcart img={item.img} itemname={item.itemname} description={item.description} price={item.price} id={item.id}></Itemcart>    
          )
        })
      }
    </div>
    </>
  )
}

export default Home

import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {
    const {products}=useContext(ShopContext);
    const [bestSeller,setBestSeller]=useState([]);
    useEffect(()=>{
        const bestProduct=products.filter((item)=>(item.bestSeller));
        setBestSeller(bestProduct.slice(0,5))
    },[products])
  return (
    <div className='my-16 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
        <div className='text-center py-6 mb-4'>
            <h2 className="font-prata text-xl sm:text-2xl md:text-3xl tracking-widest text-crimson font-bold uppercase">
              Bestsellers
            </h2>
        </div>
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-8'>

                    {
                        bestSeller.map((item, index) => (
                            <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} bestseller={item.bestseller} sizes={item.sizes} />
                        ))
                    }
                
                </div>
        
    </div>
  )
}

export default BestSeller
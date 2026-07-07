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
        <div className='text-center py-6'>
            <Title text1={"BEST"} text2={"SELLERS"}/>
               <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-500 max-w-2xl'>Selected favorites from our customers, representing the highest standards of hand-woven sarees and luxury silhouettes.</p>
        </div>
          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>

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
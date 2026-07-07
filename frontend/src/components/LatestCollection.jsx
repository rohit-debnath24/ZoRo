import React, { useState, useEffect, useContext } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {
    const { products } = useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState([]);
    // console.log("hi",products);
    useEffect(() => {
        setLatestProducts(products);
    }, [products])
    return (
        <>
            <div className='my-16 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
                <div className='text-center py-6'>
                    <Title
                        text1={'LATEST'} text2={'COLLECTIONS'}
                    />
                    <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-500 max-w-2xl'>Explore our newly launched arrivals of premium designer kurtas, sarees, and suits, tailored for every festive occasion.</p>
                </div>
                {/*Rendering Products  */}
                <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>

                    {
                        latestProducts.map((item, index) => (
                            <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} bestseller={item.bestseller} sizes={item.sizes} />
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default LatestCollection
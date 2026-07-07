import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';
const Cart = () => {
  const { products, currency, cartItems,updateQuantity ,navigate} = useContext(ShopContext)

  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    const tempData = [];
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        if (cartItems[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItems[items][item]

          })
        }
      }
    }
     setCartData(tempData); 
    console.log(tempData);
  }, [cartItems])
  return (
    <div className='border-t border-gray-100 pt-14 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] pb-20'>
      <div className='mb-8'>
        <Title text1={'YOUR'} text2={'CART'} />
      </div>
      <div className='flex flex-col gap-4'> 
        {
          cartData.map((item, index) => {
            const productsData = products.find((product) => product._id === item._id);
            if (!productsData) return null;
            return (
              <div key={index} className='py-5 border-b border-gray-100 text-charcoal grid grid-cols-[4fr_1fr_0.5fr] items-center gap-6'>
                  <div className='flex items-start gap-4 sm:gap-6'>
                    <div className='w-20 h-24 rounded-lg overflow-hidden border border-gray-100 bg-gray-50 flex-shrink-0'>
                      <img src={productsData.image[0]} className='w-full h-full object-cover' alt={productsData.name}/>
                    </div>
                    <div>
                      <p className='text-sm sm:text-base font-semibold text-charcoal/90 uppercase tracking-wide'>{productsData.name}</p>
                      <div className='flex items-center gap-5 mt-3'>  
                        <p className='text-sm font-bold text-crimson'>
                          {currency}{productsData.price}
                        </p>
                        <span className='px-2.5 py-0.5 border border-gold/30 bg-gold/5 text-gold text-[10px] sm:text-xs font-bold rounded-md uppercase'>
                          Size: {item.size}
                        </span>
                      </div>
                    </div>
                  </div>
                  <input 
                    onChange={(e)=>(e.target.value === '' || e.target.value === '0' ? null : updateQuantity(item._id,item.size,Number(e.target.value)))} 
                    className='border border-gray-200 focus:border-gold outline-none rounded-lg max-w-12 sm:max-w-20 px-2 py-1.5 text-center text-sm font-semibold' 
                    type="number" 
                    min={1} 
                    defaultValue={item.quantity} 
                  />
                  <button 
                    onClick={ ()=>updateQuantity(item._id,item.size,0) } 
                    className='text-gray-400 hover:text-crimson p-2 transition-colors duration-200 cursor-pointer flex justify-end w-full'
                    aria-label="Remove item"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
              </div>
            )
          })
        }
      </div>

      <div className='flex justify-end my-20'>
        <div className='w-full sm:w-[450px] bg-white border border-gray-100 rounded-2xl p-6 shadow-xs'>
          <CartTotal/>
          <div className='w-full flex justify-end mt-6'>
            <button 
              onClick={()=>navigate('/place-order')} 
              className='bg-crimson hover:bg-crimson-dark text-white font-semibold text-xs tracking-widest uppercase py-4 px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 w-full text-center cursor-pointer'
            >
              Proceed To CheckOut
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart 
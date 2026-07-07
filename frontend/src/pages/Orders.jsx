import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import axios from 'axios'

const Orders = () => {
  const { backend_url,token, currency } = useContext(ShopContext)
  const [orderData,setorderData]=useState([])
  const loadOrderData = async () =>{
    try {
      if (!token) {
        return null
      }
      const response = await axios.post(backend_url+'/api/order/userorders',{},{headers:{token}})
      // console.log(response.data,"now")
      if (response.data.success) {
        let allOrdersItem=[]
        response.data.orders.map((order)=>{
          order.items.map((item)=>{
            
            item['status']=order.status
            item['payment'] = order.payment
            item['paymentMethod']=order.paymentMethod
            item['date']=order.date
            allOrdersItem.push(item)
          })
        })
        setorderData(allOrdersItem.reverse())
      }
    } catch (error) {
      
    }
  }
  
  useEffect(()=>{
    loadOrderData()
    // setorderData(response.data)
},[token])

  return (
    <div className='pt-14 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] pb-20 border-t border-gray-100'>
      <div className='mb-8'>
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>
      <div className='flex flex-col gap-5'>
        {
          orderData.map((item, index) => (
            <div key={index} className='p-6 bg-white border border-gray-100 rounded-2xl shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-6 hover:shadow-md transition-shadow duration-300'>
              <div className='flex items-start gap-6 text-sm'>
                <div className='w-20 h-24 rounded-lg overflow-hidden border border-gray-100 bg-gray-50 flex-shrink-0'>
                  <img className='w-full h-full object-cover' src={item.image[0]} alt={item.name} />
                </div>
                <div className='flex flex-col gap-1.5'>
                  <p className='text-sm sm:text-base font-semibold text-charcoal/90 uppercase tracking-wide'>{item.name}</p>
                  <div className='flex flex-wrap items-center gap-3 text-sm text-gray-500 font-medium'>
                    <span className='text-crimson font-bold'>{currency}{item.price}</span>
                    <span>•</span>
                    <span>Quantity: {item.quantity}</span>
                    <span>•</span>
                    <span className='px-2 py-0.5 border border-gold/30 bg-gold/5 text-gold text-[10px] font-bold rounded-md uppercase'>Size: {item.size}</span>
                  </div>
                  <p className='text-xs text-gray-400 mt-1'>Date: <span className='text-charcoal/80 font-medium pl-1'>{new Date(item.date).toDateString()}</span></p>
                  <p className='text-xs text-gray-400'>Payment: <span className='text-charcoal/80 font-medium pl-1 uppercase'>{item.paymentMethod}</span></p>
                </div>
              </div>
              <div className='md:w-1/2 flex items-center justify-between gap-6'>
                <div className='flex items-center gap-2'>
                  <span className='w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-xs shadow-emerald-500/20 animate-pulse' />
                  <p className='text-sm font-semibold text-charcoal/80 capitalize'>{item.status}</p>
                </div>
                <button 
                  onClick={loadOrderData} 
                  className='border border-gold hover:bg-gold hover:text-white text-gold font-semibold text-xs tracking-widest uppercase py-3 px-6 rounded-lg transition-all duration-300 cursor-pointer shadow-xs active:scale-97'
                >
                  Track Order
                </button>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Orders
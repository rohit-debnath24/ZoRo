import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import {  useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios';
import {toast} from 'react-toastify'

const PlaceOrder = () => {
  const [method, setMethod] = useState('cod');
  const { navigate, backend_url, token, cartItems, setCartItems, getCartAmount, delivery_fee, products } = useContext(ShopContext);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
  })

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setFormData(data => ({ ...data, [name]: value }))

  }

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    try {
      let orderItems = []
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(products.find(product => product._id === items))
            if (itemInfo) {
              itemInfo.size = item
              itemInfo.quantity = cartItems[items][item]
              orderItems.push(itemInfo)
            }
          }
        }
      }
      console.log(orderItems,"coming from order placed")
      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee
        
      }
      // console.log(response.data,"coming after order placed")
      switch (method) {
        //api calls for COD
        case 'cod':
          const response =await axios.post(backend_url+'/api/order/place',orderData,{headers:{token}})
          
        console.log(response.data,"this is response data")
        // if(!token){
        //   toast.error("Please Log In")
        // }
          if (response.data.success) {
            setCartItems({})
            navigate('/orders')
            toast.success(response.data.message)
          }else{
            toast.error(response.data.message)
          }
          break;


          default:
          break;
      }

    } catch (error) {
 toast.error(error.message)
    }
  }
  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col md:flex-row justify-between gap-12 pt-14 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] pb-20 border-t border-gray-100'>
      {/* ------Left-Side------ */}
      <div className='flex flex-col gap-4 w-full md:max-w-[480px]'>
        <div className='mb-6'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name='firstName' value={formData.firstName} type='text' className='border border-gray-200 focus:border-gold outline-none rounded-lg py-2.5 px-4 w-full text-sm transition-colors duration-200' placeholder="First Name" />
          <input required onChange={onChangeHandler} name='lastName' value={formData.lastName} type='text' className='border border-gray-200 focus:border-gold outline-none rounded-lg py-2.5 px-4 w-full text-sm transition-colors duration-200' placeholder="Last Name" />
        </div>
        <input required onChange={onChangeHandler} name='email' value={formData.email} type='email' className='border border-gray-200 focus:border-gold outline-none rounded-lg py-2.5 px-4 w-full text-sm transition-colors duration-200' placeholder="Email Address" />
        <input required onChange={onChangeHandler} name='phone' value={formData.phone} type='number' className='border border-gray-200 focus:border-gold outline-none rounded-lg py-2.5 px-4 w-full text-sm transition-colors duration-200' placeholder="Phone" />
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name='zipcode' value={formData.zipcode} type='number' className='border border-gray-200 focus:border-gold outline-none rounded-lg py-2.5 px-4 w-full text-sm transition-colors duration-200' placeholder="Zipcode" />
          <input required onChange={onChangeHandler} name='country' value={formData.country} type='text' className='border border-gray-200 focus:border-gold outline-none rounded-lg py-2.5 px-4 w-full text-sm transition-colors duration-200' placeholder="Country" />
        </div>
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name='city' value={formData.city} type='text' className='border border-gray-200 focus:border-gold outline-none rounded-lg py-2.5 px-4 w-full text-sm transition-colors duration-200' placeholder="City" />
          <input required onChange={onChangeHandler} name='state' value={formData.state} type='text' className='border border-gray-200 focus:border-gold outline-none rounded-lg py-2.5 px-4 w-full text-sm transition-colors duration-200' placeholder="State" />
        </div>
        <input required onChange={onChangeHandler} name='street' value={formData.street} type='text' className='border border-gray-200 focus:border-gold outline-none rounded-lg py-2.5 px-4 w-full text-sm transition-colors duration-200' placeholder="Street" />
      </div>

      {/* ----------RIGHT-SIDE--------- */}
      <div className='flex-1 max-w-[500px]'>
        <div className='bg-white border border-gray-100 rounded-2xl p-6 shadow-xs'>
          <CartTotal />
        </div>

        <div className='mt-12'>
          <div className='mb-6'>
            <Title text1={"PAYMENT"} text2={"METHOD"} />
          </div>
          <div className='flex flex-col gap-3'>
            <div onClick={() => setMethod('stripe')} className={`flex items-center gap-3 border rounded-xl p-3 px-4 cursor-pointer hover:border-gold transition-colors duration-200 bg-white ${method === 'stripe' ? 'border-gold bg-gold/5' : 'border-gray-200'}`}>
              <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${method === 'stripe' ? 'border-gold' : 'border-gray-300'}`}>
                {method === 'stripe' && <span className='w-2 h-2 rounded-full bg-gold' />}
              </span>
              <img className='h-5 mx-4' src={assets.stripe_logo} alt='Stripe' />
            </div>

            <div onClick={() => setMethod('razor')} className={`flex items-center gap-3 border rounded-xl p-3 px-4 cursor-pointer hover:border-gold transition-colors duration-200 bg-white ${method === 'razor' ? 'border-gold bg-gold/5' : 'border-gray-200'}`}>
              <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${method === 'razor' ? 'border-gold' : 'border-gray-300'}`}>
                {method === 'razor' && <span className='w-2 h-2 rounded-full bg-gold' />}
              </span>
              <img className='h-5 mx-4' src={assets.razorpay_logo} alt='Razorpay' />
            </div>

            <div onClick={() => setMethod('cod')} className={`flex items-center gap-3 border rounded-xl p-3 px-4 cursor-pointer hover:border-gold transition-colors duration-200 bg-white ${method === 'cod' ? 'border-gold bg-gold/5' : 'border-gray-200'}`}>
              <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${method === 'cod' ? 'border-gold' : 'border-gray-300'}`}>
                {method === 'cod' && <span className='w-2 h-2 rounded-full bg-gold' />}
              </span>
              <span className='text-charcoal/80 text-xs font-bold tracking-wider mx-4 uppercase'>CASH ON DELIVERY</span>
            </div>
          </div>
        </div>

        <div className='w-full text-end mt-10'>
          <button type='submit' className='bg-crimson hover:bg-crimson-dark text-white font-semibold text-xs tracking-widest uppercase py-4 px-12 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 w-full text-center cursor-pointer'>
            PLACE ORDER
          </button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder
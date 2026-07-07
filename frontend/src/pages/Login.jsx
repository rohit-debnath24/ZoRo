import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast} from 'react-toastify';

export const Login = () => {
  const [currentState,setCurrentState]=useState('Login');
  const {token,setToken,navigate,backend_url}=useContext(ShopContext)
  const[name,setName]=useState('')
  const[email,setEmail]=useState('')
  const[password,setPassword]=useState('')


  const onSubmitHandler = async(event) =>{
    event.preventDefault();
    try {
      if (currentState === 'Sign Up') {

        const response = await axios.post(backend_url+'/api/user/register',{name,email,password})
        console.log(response.data)
        if(response.data.success){
          setToken(response.data.token)
          localStorage.setItem('token',response.data.token)
        }else{
         toast.error(response.data.message) 
        }
      }else{
          const response = await axios.post(backend_url+'/api/user/login',{email,password})
        console.log(response.data)
        if(response.data.success){
          setToken(response.data.token)
          localStorage.setItem('token',response.data.token)

        }else{
           toast.error(response.data.message) 
        }

      }
    } catch (error) {
      console.log(error)
      toast.error(error.message) 

    }
   
  }
   useEffect(()=>{
      if(token){
        navigate('/')
      }
    },[token])
  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-md m-auto mt-14 mb-20 gap-4 text-charcoal bg-white p-8 border border-gray-100 rounded-2xl shadow-xs'>
      <div className='flex flex-col items-center gap-2 mt-2 mb-8'>
        <h2 className='font-prata text-3xl font-semibold text-crimson uppercase tracking-wider'>{currentState}</h2>
        <div className='w-12 h-[1.5px] bg-gold mt-1' />
      </div>

      {currentState === 'Login' ? '' : (
        <input 
          onChange={(e) => setName(e.target.value)} 
          value={name} 
          type='text' 
          className='w-full px-4 py-2.5 border border-gray-200 focus:border-gold outline-none rounded-lg text-sm bg-white transition-colors duration-200' 
          placeholder='Name'
          required
        />
      )}
      <input 
        onChange={(e) => setEmail(e.target.value)} 
        value={email} 
        type='email' 
        className='w-full px-4 py-2.5 border border-gray-200 focus:border-gold outline-none rounded-lg text-sm bg-white transition-colors duration-200' 
        placeholder='E-Mail' 
        required
      />
      <input 
        onChange={(e) => setPassword(e.target.value)} 
        value={password} 
        type='password' 
        className='w-full px-4 py-2.5 border border-gray-200 focus:border-gold outline-none rounded-lg text-sm bg-white transition-colors duration-200' 
        placeholder='Password' 
        required
      />
      
      <div className='w-full flex justify-between text-xs text-gray-500 mt-1'>
        <p className='cursor-pointer hover:text-gold transition-colors'>Forgot your password?</p>
        {currentState === 'Login' ? (
          <p onClick={() => setCurrentState('Sign Up')} className='cursor-pointer hover:text-gold transition-colors font-semibold text-crimson'>Create Account</p>
        ) : (
          <p onClick={() => setCurrentState('Login')} className='cursor-pointer hover:text-gold transition-colors font-semibold text-crimson'>Login Here</p>
        )}
      </div>
      
      <button className='bg-crimson hover:bg-crimson-dark text-white font-semibold text-xs tracking-widest uppercase py-3 px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 w-full mt-4 active:scale-97 cursor-pointer'>
        {currentState === 'Login' ? 'Sign In' : 'Sign Up'}
      </button>
    </form>
  )
}

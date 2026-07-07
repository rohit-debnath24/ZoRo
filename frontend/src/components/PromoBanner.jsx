import React from 'react'
import { Link } from 'react-router-dom'
import sujata_threads_promo_banner from '../assets/sujata_threads_promo_banner.png'

const PromoBanner = () => {
  return (
    <div className='relative w-full h-[280px] sm:h-[350px] md:h-[400px] lg:h-[450px] overflow-hidden my-16'>
      <img
        src={sujata_threads_promo_banner}
        alt="Kurta Sets Promo Banner"
        className='w-full h-full object-cover object-center'
      />
      <div className='absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent' />

      <div className='absolute inset-0 flex flex-col justify-center px-6 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] text-white z-10'>
        <div className='max-w-md sm:max-w-lg md:max-w-xl'>
          <h3 className='font-prata text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight mb-2'>
            One Outfit.<br />
            Multiple Functions? <span className='text-gold font-semibold italic'>Risky.</span>
          </h3>
          <p className='text-xs sm:text-sm md:text-base text-gray-200 mb-4 font-light'>
            Don't settle for just one.
          </p>
          
          <div className='mb-6 border-l-2 border-gold pl-3'>
            <span className='text-xs uppercase tracking-widest text-gold block font-semibold'>Kurta Sets</span>
            <span className='font-prata text-lg sm:text-2xl md:text-3xl text-white font-bold'>Starting at ₹1995</span>
          </div>

          <Link
            to="/collection?category=Kurta-Sets"
            className='inline-block bg-white hover:bg-gold hover:text-white text-charcoal font-semibold text-xs tracking-widest uppercase py-3 px-8 rounded-xs shadow-md transition-all duration-300'
          >
            SHOP NOW
          </Link>
        </div>
      </div>
    </div>
  )
}

export default PromoBanner

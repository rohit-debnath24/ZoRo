import React from 'react'
import Title from '../components/Title'
import about_img from '../assets/about_img.png'

const About = () => {
  return (
    <div className='pt-14 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] pb-20 border-t border-gray-100'>
      <div className='mb-10'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='flex flex-col md:flex-row items-center gap-12 mb-20'>
        {/* Left: Brand Image */}
        <div className='w-full md:w-1/2 h-[450px] sm:h-[550px] rounded-2xl overflow-hidden shadow-md border border-gold/15 p-1 bg-white'>
          <img src={about_img} alt="About Sujata Threads" className='w-full h-full object-cover rounded-xl' />
        </div>

        {/* Right: Brand Text */}
        <div className='w-full md:w-1/2 flex flex-col gap-6 text-charcoal/80 leading-relaxed text-sm sm:text-base'>
          <h3 className='font-prata text-xl sm:text-2xl text-crimson font-medium tracking-wide uppercase'>
            Crafting Elegance for a Decade
          </h3>
          <p>
            At Sujata Threads, we believe that traditional Indian wear is not just clothing; it is a celebration of heritage, colors, and craftsmanship. Founded a decade ago, our mission has been to curate the most exquisite collection of sarees, unstitched salwar suits, and bridal lehengas, sourced directly from weaving hubs across the country.
          </p>
          <p>
            Each piece in our collection is handpicked by designer experts, ensuring that the threads, zariwork, and fabrics reflect the peak of quality and style. Whether you are dressing up for a festive puja, an office celebration, or your own wedding day, Sujata Threads promises to make you feel premium.
          </p>
          <div className='border-l-2 border-gold pl-4 mt-2 italic text-gray-500'>
            "Elegance is not about being noticed, it's about being remembered. We build styles that cherish your memories forever."
          </div>
        </div>
      </div>

      {/* Brand values */}
      <div className='text-center mb-8'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
        <div className='border border-gray-100 rounded-2xl p-8 bg-white shadow-xs flex flex-col gap-3 hover:shadow-md transition-shadow duration-300'>
          <span className='font-prata text-gold text-lg font-bold tracking-widest uppercase'>Quality Assurance</span>
          <p className='text-xs sm:text-sm text-gray-500 leading-relaxed'>Each garment undergoes meticulous double-pass inspection checks to ensure no missing embroidery, loose threads, or color bleed.</p>
        </div>
        <div className='border border-gray-100 rounded-2xl p-8 bg-white shadow-xs flex flex-col gap-3 hover:shadow-md transition-shadow duration-300'>
          <span className='font-prata text-gold text-lg font-bold tracking-widest uppercase'>Convenience</span>
          <p className='text-xs sm:text-sm text-gray-500 leading-relaxed'>Enjoy door-to-door delivery, flexible payment channels (Stripe, Razorpay, COD), and user orders tracking dashboard.</p>
        </div>
        <div className='border border-gray-100 rounded-2xl p-8 bg-white shadow-xs flex flex-col gap-3 hover:shadow-md transition-shadow duration-300'>
          <span className='font-prata text-gold text-lg font-bold tracking-widest uppercase'>Easy Policies</span>
          <p className='text-xs sm:text-sm text-gray-500 leading-relaxed'>We stand behind our traditional attire with a simple 3 days exchange and return policy, no questions asked.</p>
        </div>
      </div>
    </div>
  )
}

export default About
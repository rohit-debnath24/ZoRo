import React from 'react'
import Title from '../components/Title'
import contact_img from '../assets/contact_img.png'

const Contact = () => {
  return (
    <div className='pt-14 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] pb-20 border-t border-gray-100'>
      <div className='mb-10'>
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      <div className='flex flex-col md:flex-row items-center justify-between gap-12 max-w-6xl mx-auto'>
        {/* Left: Contact Image */}
        <div className='w-full md:w-1/2 h-[450px] rounded-2xl overflow-hidden shadow-md border border-gold/15 p-1 bg-white'>
          <img src={contact_img} alt="Contact Sujata Threads Store" className='w-full h-full object-cover rounded-xl' />
        </div>

        {/* Right: Contact Details and Form */}
        <div className='w-full md:w-1/2 flex flex-col gap-8'>
          <div>
            <h3 className='font-prata text-xl sm:text-2xl text-crimson font-medium tracking-wide uppercase mb-3'>
              Our Flagship Store
            </h3>
            <p className='text-gray-500 leading-relaxed text-sm sm:text-base'>
              102, Commercial Street Road,<br />
              Tasker Town, Shivaji Nagar,<br />
              Bengaluru, Karnataka - 560001
            </p>
            <p className='text-gray-500 text-sm mt-3'>
              <strong>Phone:</strong> +91 7029089847 <br />
              <strong>Email:</strong> support@sujatathreads.com
            </p>
          </div>

          <hr className='border-gray-100' />

          <div>
            <h3 className='font-prata text-xl text-gold font-medium tracking-wide uppercase mb-4'>
              Send a Query
            </h3>
            <form className='flex flex-col gap-4 text-sm' onSubmit={(e) => { e.preventDefault(); alert("Query received! We will contact you soon."); }}>
              <div className='flex gap-3'>
                <input required type='text' placeholder='Name' className='border border-gray-200 focus:border-gold outline-none rounded-lg py-2.5 px-4 w-full text-xs transition-colors' />
                <input required type='email' placeholder='Email' className='border border-gray-200 focus:border-gold outline-none rounded-lg py-2.5 px-4 w-full text-xs transition-colors' />
              </div>
              <textarea required rows={4} placeholder='Your Message' className='border border-gray-200 focus:border-gold outline-none rounded-lg py-2.5 px-4 w-full text-xs transition-colors resize-none' />
              <button type='submit' className='bg-crimson hover:bg-crimson-dark text-white font-semibold text-xs tracking-widest uppercase py-3 px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 active:scale-98 w-fit cursor-pointer'>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
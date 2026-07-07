import React from 'react'
import { Link } from 'react-router-dom'
import about_img from '../assets/about_img.png'
import sujata_threads_cat_saree from '../assets/sujata_threads_cat_saree.png'
import sujata_threads_cat_dress_materials from '../assets/sujata_threads_cat_dress_materials.png'
import contact_img from '../assets/contact_img.png'

const StealTheDeal = () => {
  const deals = [
    {
      title: "KURTA SETS",
      discount: "FLAT 40% OFF",
      image: about_img,
      to: "/collection?category=Kurta-Sets",
    },
    {
      title: "SAREES",
      discount: "FLAT 40% OFF",
      image: sujata_threads_cat_saree,
      to: "/collection?category=Sarees",
    },
    {
      title: "DRESS MATERIALS",
      discount: "FLAT 30%-50% OFF",
      image: sujata_threads_cat_dress_materials,
      to: "/collection?category=Dress-Materials",
    },
    {
      title: "PURE SILK SAREES",
      discount: "FLAT 30% OFF",
      image: contact_img,
      to: "/collection?category=Silk-Sarees",
    }
  ]

  return (
    <div className='my-16 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <div className='text-center py-6 mb-8'>
        <h2 className='font-prata text-2xl md:text-3xl tracking-widest text-crimson font-medium uppercase'>
          Steal The Deal
        </h2>
        <div className='w-16 h-[2px] bg-gold mx-auto mt-2' />
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
        {deals.map((deal, index) => (
          <Link
            key={index}
            to={deal.to}
            className='relative group h-[380px] sm:h-[450px] rounded-2xl overflow-hidden shadow-md block'
          >
            {/* Image */}
            <img
              src={deal.image}
              alt={deal.title}
              className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-700'
            />
            {/* Gradient Overlay */}
            <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent' />

            {/* Caption Overlay */}
            <div className='absolute bottom-0 left-0 right-0 p-6 text-center text-white z-10'>
              <h3 className='font-outfit text-sm tracking-widest text-white/90 uppercase font-medium mb-1'>
                {deal.title}
              </h3>
              <p className='font-prata text-lg md:text-xl text-gold font-bold tracking-wider'>
                {deal.discount}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default StealTheDeal

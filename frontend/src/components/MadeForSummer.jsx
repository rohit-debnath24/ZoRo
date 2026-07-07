import React from 'react'
import { Link } from 'react-router-dom'
import about_img from '../assets/about_img.png'
import contact_img from '../assets/contact_img.png'
import p_img20 from '../assets/p_img20.png'

const MadeForSummer = () => {
  const collections = [
    {
      title: "Floral Dresses",
      image: about_img,
      to: "/collection?category=Floral",
    },
    {
      title: "Summer Friendly Fabrics",
      image: contact_img,
      to: "/collection?category=Summer-Fabrics",
    },
    {
      title: "Pastel Dresses",
      image: p_img20,
      to: "/collection?category=Pastels",
    }
  ]

  return (
    <div className='my-16 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <div className='text-center py-6 mb-8'>
        <h2 className='font-prata text-2xl md:text-3xl tracking-widest text-crimson font-medium uppercase'>
          Made For Summer
        </h2>
        <div className='w-16 h-[2px] bg-gold mx-auto mt-2' />
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
        {collections.map((col, index) => (
          <Link
            key={index}
            to={col.to}
            className='relative group h-[400px] md:h-[480px] rounded-2xl overflow-hidden shadow-md block border border-gold/20 p-1 bg-white hover:border-gold transition-all duration-300'
          >
            <div className='w-full h-full rounded-xl overflow-hidden relative'>
              {/* Image */}
              <img
                src={col.image}
                alt={col.title}
                className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-700'
              />
              {/* Gradient Overlay */}
              <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent' />

              {/* Title */}
              <div className='absolute bottom-8 left-0 right-0 text-center z-10'>
                <h3 className='font-prata text-lg md:text-xl text-white font-bold tracking-widest uppercase px-4 drop-shadow-md group-hover:text-gold transition-colors duration-300'>
                  {col.title}
                </h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default MadeForSummer

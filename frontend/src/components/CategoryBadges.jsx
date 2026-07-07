import React from 'react'
import { Link } from 'react-router-dom'
import sujata_threads_cat_saree from '../assets/sujata_threads_cat_saree.png'
import sujata_threads_cat_dress_materials from '../assets/sujata_threads_cat_dress_materials.png'
import p_img10 from '../assets/p_img10.png'
import p_img11 from '../assets/p_img11.png'
import p_img12 from '../assets/p_img12.png'

const CategoryBadges = () => {
  const categories = [
    {
      type: 'badge',
      title: 'SALE',
      to: '/collection?category=Sale',
    },
    {
      type: 'image',
      title: 'SAREES',
      image: sujata_threads_cat_saree,
      to: '/collection?category=Sarees',
    },
    {
      type: 'image',
      title: 'DRESS MATERIALS',
      image: sujata_threads_cat_dress_materials,
      to: '/collection?category=Dress-Materials',
    },
    {
      type: 'image',
      title: 'LEHENGAS',
      image: p_img10,
      to: '/collection?category=Lehengas',
    },
    {
      type: 'image',
      title: 'PURE SILK SAREES',
      image: p_img11,
      to: '/collection?category=Silk-Sarees',
    },
    {
      type: 'image',
      title: 'GOWNS',
      image: p_img12,
      to: '/collection?category=Gowns',
    },
    {
      type: 'badge',
      title: 'NEW ARRIVAL',
      to: '/collection?category=New-Arrivals',
    }
  ]

  return (
    <div className="w-full py-8 overflow-x-auto flex items-center justify-start md:justify-center gap-6 px-4 md:px-0 scrollbar-none">
      {categories.map((cat, index) => {
        if (cat.type === 'badge') {
          return (
            <Link 
              key={index} 
              to={cat.to}
              className="flex-shrink-0 w-24 h-32 md:w-28 md:h-36 rounded-xl flex flex-col items-center justify-between p-3 card-gold-gradient relative overflow-hidden group shadow-md"
            >
              {/* Corner Ornaments */}
              <div className="absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t border-l border-gold/70 rounded-tl-xs" />
              <div className="absolute top-1.5 right-1.5 w-2.5 h-2.5 border-t border-r border-gold/70 rounded-tr-xs" />
              <div className="absolute bottom-1.5 left-1.5 w-2.5 h-2.5 border-b border-l border-gold/70 rounded-bl-xs" />
              <div className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b border-r border-gold/70 rounded-br-xs" />
              
              <div className="my-auto text-center">
                <span className="font-prata text-lg md:text-xl font-bold text-gold tracking-widest block leading-tight group-hover:scale-105 transition-transform duration-300">{cat.title}</span>
              </div>
            </Link>
          )
        }

        return (
          <Link 
            key={index} 
            to={cat.to}
            className="flex-shrink-0 flex flex-col items-center gap-2 group w-24 md:w-28"
          >
            {/* Image container with gold border spacing */}
            <div className="w-24 h-32 md:w-28 md:h-36 rounded-xl overflow-hidden border border-gold/40 p-1 bg-white shadow-xs group-hover:border-gold transition-all duration-300">
              <img 
                src={cat.image} 
                alt={cat.title} 
                className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500" 
              />
            </div>
            <span className="text-[10px] md:text-xs font-semibold tracking-wider text-charcoal/80 text-center uppercase group-hover:text-gold transition-colors duration-300">
              {cat.title}
            </span>
          </Link>
        )
      })}
    </div>
  )
}

export default CategoryBadges

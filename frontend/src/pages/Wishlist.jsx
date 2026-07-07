import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import ProductItem from '../components/ProductItem'
import { Link } from 'react-router-dom'

const Wishlist = () => {
  const { products, wishlist } = useContext(ShopContext)

  // Get products that are in the wishlist
  const wishlistedProducts = products.filter(product => wishlist.includes(product._id))

  return (
    <div className='min-h-[70vh] bg-gradient-to-b from-rose-50/40 via-ivory to-rose-50/10 pt-12 pb-24 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      {/* Page Header */}
      <div className='text-center mb-16'>
        <span className='text-xs text-rose-500 font-bold tracking-widest uppercase'>Your Favorites</span>
        <h1 className='font-prata text-2xl sm:text-3xl md:text-4xl text-rose-800 font-medium tracking-wide mt-1'>
          My Wishlist
        </h1>
        <div className='w-16 h-[2px] bg-rose-300 mx-auto mt-3' />
      </div>

      {wishlistedProducts.length === 0 ? (
        /* Empty State */
        <div className='max-w-md mx-auto text-center py-16 px-6 bg-white/60 backdrop-blur-xs rounded-3xl border border-rose-100 shadow-xs flex flex-col items-center gap-6'>
          <div className='w-20 h-20 rounded-full bg-rose-50 flex items-center justify-center text-rose-400 animate-pulse'>
            <svg className='w-10 h-10' fill='none' stroke='currentColor' strokeWidth='1.5' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' d='M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z' />
            </svg>
          </div>
          <div>
            <h2 className='font-prata text-xl text-rose-900 font-semibold'>Your wishlist is empty</h2>
            <p className='text-gray-500 text-sm mt-2 max-w-xs mx-auto leading-relaxed'>
              Explore our premium collections and add items you love to your personal wishlist.
            </p>
          </div>
          <Link 
            to='/collection' 
            className='bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs tracking-widest px-8 py-3 rounded-lg uppercase transition-all duration-300 shadow-xs active:scale-95'
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        /* Products Grid */
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-10'>
          {wishlistedProducts.map((item, index) => (
            <div key={index} className='bg-white/40 p-2 rounded-2xl border border-rose-100/50 hover:bg-white/80 transition-colors duration-300 shadow-xs hover:shadow-md'>
              <ProductItem 
                id={item._id} 
                image={item.image} 
                name={item.name} 
                price={item.price} 
                bestseller={item.bestseller} 
                sizes={item.sizes} 
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Wishlist

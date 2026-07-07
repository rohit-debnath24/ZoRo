import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom';

const ProductItem = ({ id, image, name, price, bestseller, sizes }) => {
  const { currency, wishlist, toggleWishlist, addToCart } = useContext(ShopContext);
  
  const isWishlisted = wishlist.includes(id);

  // Generate a stable rating based on the name length or ID
  const rating = ((id.charCodeAt(0) % 5) / 10 + 4.5).toFixed(1);
  
  // Simulate an original price for visual discount display
  const discountPercent = (id.charCodeAt(id.length - 1) % 3) * 10 + 30; // 30%, 40%, or 50%
  const originalPrice = Math.round(price / (1 - discountPercent / 100));

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const sizeToSelect = sizes && sizes.length > 0 ? sizes[0] : 'M';
    addToCart(id, sizeToSelect);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(id);
  };

  return (
    <Link to={`/product/${id}`} className='text-charcoal cursor-pointer group flex flex-col bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 border border-gray-100/50 p-2'>
      {/* Image and Overlays Container */}
      <div className='relative aspect-square w-full rounded-xl overflow-hidden bg-gray-50'>
        <img 
          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' 
          src={image && image[0] ? image[0] : ''} 
          alt={name}
        />
        
        {/* Wishlist Button */}
        <button 
          onClick={handleWishlistToggle}
          className='absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/80 backdrop-blur-xs flex items-center justify-center text-charcoal hover:text-crimson shadow-xs transition-colors duration-300'
          aria-label="Add to wishlist"
        >
          <svg 
            className={`w-5 h-5 ${isWishlisted ? 'fill-crimson text-crimson' : 'text-charcoal'}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Bestseller Badge */}
        {bestseller && (
          <span className='absolute bottom-3 left-3 bg-gold text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs shadow-sm z-20'>
            BESTSELLER
          </span>
        )}

        {/* Rating Badge */}
        <span className='absolute bottom-3 right-3 bg-white/90 backdrop-blur-xs text-charcoal text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 shadow-sm z-20'>
          {rating} <span className='text-gold'>★</span>
        </span>
      </div>

      {/* Product Details */}
      <div className='pt-3 pb-1 px-1 flex-grow flex flex-col justify-between'>
        <div>
          <h4 className='text-xs sm:text-sm font-medium tracking-wide text-charcoal/90 truncate uppercase'>
            {name}
          </h4>
        </div>
        
        <div className='flex items-center justify-between mt-2 pt-1 border-t border-gray-50'>
          {/* Price Block */}
          <div className='flex flex-wrap items-baseline gap-1.5'>
            <span className='text-xs sm:text-sm font-bold text-crimson'>
              {currency}{price}
            </span>
            <span className='text-[10px] sm:text-xs text-gray-400 line-through'>
              {currency}{originalPrice}
            </span>
            <span className='text-[10px] font-bold text-gold'>
              ({discountPercent}% OFF)
            </span>
          </div>

          {/* Quick Add Button */}
          <button 
            onClick={handleQuickAdd}
            className='w-8 h-8 rounded-lg bg-crimson hover:bg-crimson-dark text-white flex items-center justify-center shadow-xs transition-colors duration-300 cursor-pointer'
            aria-label="Add to cart"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>
        </div>
      </div>
    </Link>
  )
}

export default ProductItem
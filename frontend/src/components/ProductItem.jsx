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
    <Link to={`/product/${id}`} className='text-charcoal cursor-pointer group flex flex-col bg-transparent overflow-hidden transition-all duration-300'>
      {/* Image and Overlays Container */}
      <div className='relative aspect-[3/4] w-full overflow-hidden bg-gray-50'>
        <img 
          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' 
          src={image && image[0] ? image[0] : ''} 
          alt={name}
        />
        
        {/* Wishlist Button */}
        <button 
          onClick={handleWishlistToggle}
          className='absolute top-3.5 right-3.5 z-20 text-white hover:scale-110 transition-transform drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]'
          aria-label="Add to wishlist"
        >
          <svg 
            className={`w-6 h-6 ${isWishlisted ? 'fill-crimson text-crimson' : 'text-white'}`} 
            fill={isWishlisted ? 'currentColor' : 'none'} 
            stroke="currentColor" 
            strokeWidth="2.2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Promo tag (Top Left, e.g. '3 @ 30%') */}
        {discountPercent === 30 && (
          <span className='absolute top-0 left-0 bg-[#b3192f] text-white text-[9px] font-bold px-2.5 py-1 z-20 uppercase tracking-wider rounded-br-md shadow-xs'>
            3 @ 30%
          </span>
        )}

        {/* Bestseller Badge */}
        {bestseller && (
          <span 
            className='absolute bottom-0 left-0 bg-[#d5b27a] text-black text-[9px] font-bold uppercase tracking-widest px-3.5 py-1 z-20'
            style={{ clipPath: 'polygon(0 0, 88% 0, 100% 100%, 0 100%)' }}
          >
            BESTSELLER
          </span>
        )}

        {/* Rating Badge */}
        <span className='absolute bottom-3 right-3 bg-white text-charcoal text-[9.5px] font-bold px-2 py-0.5 rounded-md flex items-center gap-0.5 shadow-sm z-20'>
          {rating} <span className='text-[#388e3c] font-black'>★</span>
        </span>
      </div>

      {/* Product Details */}
      <div className='pt-3 pb-1 flex-grow flex flex-col justify-between'>
        <div className='flex items-start justify-between gap-3'>
          <h4 className='text-xs sm:text-sm font-semibold tracking-wide text-charcoal/80 leading-snug line-clamp-2 uppercase min-h-[32px] sm:min-h-[40px]'>
            {name}
          </h4>
          {/* Quick Add Button */}
          <button 
            onClick={handleQuickAdd}
            className='w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-crimson hover:bg-crimson-dark text-white flex items-center justify-center shadow-xs transition-colors duration-300 cursor-pointer flex-shrink-0'
            aria-label="Add to cart"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>
        </div>
        
        {/* Price Row */}
        <div className='flex items-center gap-2 mt-2 pt-1 border-t border-gray-50'>
          <span className='text-[10px] sm:text-xs text-gray-400 line-through font-medium'>
            {currency}{originalPrice}
          </span>
          <span className='text-xs sm:text-sm font-bold text-charcoal/90'>
            {currency}{price}
          </span>
          <span className='text-[10px] sm:text-xs font-bold text-[#b3192f]'>
            {discountPercent}% OFF
          </span>
        </div>
      </div>
    </Link>
  )
}

export default ProductItem
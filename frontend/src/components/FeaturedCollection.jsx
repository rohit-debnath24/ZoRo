import React, { useState, useEffect, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import sujata_threads_hero_1 from '../assets/sujata_threads_hero_1.png'
import sujata_threads_promo_banner from '../assets/sujata_threads_promo_banner.png'
import sujata_threads_cat_dress_materials from '../assets/sujata_threads_cat_dress_materials.png'
import contact_img from '../assets/contact_img.png'
import about_img from '../assets/about_img.png'

const FeaturedCollection = () => {
  const { products } = useContext(ShopContext)
  const [activeIndex, setActiveIndex] = useState(2)
  const [isHovered, setIsHovered] = useState(false)
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)
  const [carouselSlides, setCarouselSlides] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    if (products && products.length > 0) {
      // Find 5 completely unique products from the loaded list to ensure no image duplication
      const selectedIds = new Set();
      
      const getUniqueProduct = (keywords, fallbackIndex) => {
        const found = products.find(p => 
          !selectedIds.has(p._id) && 
          keywords.some(keyword => p.name.toLowerCase().includes(keyword))
        );
        if (found) {
          selectedIds.add(found._id);
          return found;
        }
        // If not found, look for any product not selected yet
        const anyUnselected = products.find(p => !selectedIds.has(p._id));
        if (anyUnselected) {
          selectedIds.add(anyUnselected._id);
          return anyUnselected;
        }
        // Absolute fallback
        return products[fallbackIndex] || products[0];
      };

      const churidarProd = getUniqueProduct(['churidar', 'material', 'unstitched', 'suit'], 0);
      const kurtiProd = getUniqueProduct(['kurti', 'kurta'], 1);
      const sareeProd = getUniqueProduct(['saree', 'sari'], 2);
      const lehengaProd = getUniqueProduct(['lehenga'], 3);
      const gownProd = getUniqueProduct(['gown'], 4);

      const loadedSlides = [
        {
          image: (churidarProd && churidarProd.image && churidarProd.image[0]) || sujata_threads_cat_dress_materials,
          tag: "NEW",
          category: "Churidar Collection",
          title: (churidarProd && churidarProd.name) || "Pastel Silk Churidar",
          price: churidarProd ? `₹${churidarProd.price}` : "₹1,794",
          to: churidarProd ? `/product/${churidarProd._id}` : "/collection",
        },
        {
          image: (kurtiProd && kurtiProd.image && kurtiProd.image[0]) || contact_img,
          tag: "TRENDING",
          category: "Kurti Collection",
          title: (kurtiProd && kurtiProd.name) || "Floral Printed Kurti",
          price: kurtiProd ? `₹${kurtiProd.price}` : "₹2,392",
          to: kurtiProd ? `/product/${kurtiProd._id}` : "/collection",
        },
        {
          image: (sareeProd && sareeProd.image && sareeProd.image[0]) || sujata_threads_hero_1,
          tag: "FESTIVE",
          category: "Featured Collection",
          title: (sareeProd && sareeProd.name) || "Sujata Formal Edition",
          price: sareeProd ? `₹${sareeProd.price}` : "₹3,490",
          to: sareeProd ? `/product/${sareeProd._id}` : "/collection",
        },
        {
          image: (lehengaProd && lehengaProd.image && lehengaProd.image[0]) || sujata_threads_promo_banner,
          tag: "SUMMER",
          category: "Lehengas",
          title: (lehengaProd && lehengaProd.name) || "Pastel Meadow Lehenga",
          price: lehengaProd ? `₹${lehengaProd.price}` : "₹1,995",
          to: lehengaProd ? `/product/${lehengaProd._id}` : "/collection",
        },
        {
          image: (gownProd && gownProd.image && gownProd.image[0]) || about_img,
          tag: "HOT",
          category: "Gown Collection",
          title: (gownProd && gownProd.name) || "Midnight Silk Gown",
          price: gownProd ? `₹${gownProd.price}` : "₹2,890",
          to: gownProd ? `/product/${gownProd._id}` : "/collection",
        }
      ];

      setCarouselSlides(loadedSlides);
    } else {
      setCarouselSlides([
        {
          image: sujata_threads_cat_dress_materials,
          tag: "NEW",
          category: "Churidar Collection",
          title: "Pastel Silk Churidar",
          price: "₹1,794",
          to: "/collection",
        },
        {
          image: contact_img,
          tag: "TRENDING",
          category: "Kurti Collection",
          title: "Floral Printed Kurti",
          price: "₹2,392",
          to: "/collection",
        },
        {
          image: sujata_threads_hero_1,
          tag: "FESTIVE",
          category: "Featured Collection",
          title: "Sujata Formal Edition",
          price: "₹3,490",
          to: "/collection",
        },
        {
          image: sujata_threads_promo_banner,
          tag: "SUMMER",
          category: "Salwar Suits",
          title: "Pastel Meadow Kameez",
          price: "₹1,995",
          to: "/collection",
        },
        {
          image: about_img,
          tag: "HOT",
          category: "Gown Collection",
          title: "Midnight Silk Gown",
          price: "₹2,890",
          to: "/collection",
        }
      ]);
    }
  }, [products]);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (isHovered || carouselSlides.length === 0) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % carouselSlides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [isHovered, carouselSlides.length])

  return (
    <div className='w-full py-16 overflow-hidden bg-ivory flex flex-col items-center justify-center'>
      {/* Title */}
      <div className='text-center mb-10'>
        <h2 className='font-prata text-xl sm:text-2xl md:text-3xl tracking-widest text-crimson font-medium uppercase'>
          Featured Collection
        </h2>
        <div className='w-12 h-[1.5px] bg-gold mx-auto mt-2' />
      </div>

      {/* Carousel Container */}
      <div 
        className='relative w-full max-w-[1200px] h-[480px] sm:h-[560px] md:h-[620px] flex items-center justify-center'
        style={{ perspective: '1200px' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {carouselSlides.map((slide, index) => {
          // Circular offset calculation
          let offset = index - activeIndex
          if (offset < -Math.floor(carouselSlides.length / 2)) offset += carouselSlides.length
          if (offset > Math.floor(carouselSlides.length / 2)) offset -= carouselSlides.length

          const isActive = offset === 0
          const isVisible = Math.abs(offset) <= 2

          if (!isVisible) return null

          // Responsive transformation styles
          // Center card: scale 100%, z-index 30
          // Adjacent cards: scale 85%, z-index 20, translated horizontally
          // Far cards: scale 70%, z-index 10, translated more
          let translateX = '0px'
          let scale = 1
          let rotateY = '0deg'
          let zIndex = 30 - Math.abs(offset) * 10
          let opacity = 1 - Math.abs(offset) * 0.12

          // Adjust translations for mobile screen vs desktop screen
          const isMobile = windowWidth < 640
          if (offset === -1) {
            translateX = isMobile ? '-75px' : '-220px'
            scale = 0.82
            rotateY = '15deg'
          } else if (offset === 1) {
            translateX = isMobile ? '75px' : '220px'
            scale = 0.82
            rotateY = '-15deg'
          } else if (offset === -2) {
            translateX = isMobile ? '-130px' : '-400px'
            scale = 0.68
            rotateY = '25deg'
          } else if (offset === 2) {
            translateX = isMobile ? '130px' : '400px'
            scale = 0.68
            rotateY = '-25deg'
          }

          return (
            <div
              key={index}
              onClick={() => setActiveIndex(index)}
              className='absolute w-[240px] sm:w-[320px] md:w-[360px] h-[380px] sm:h-[480px] md:h-[520px] transition-all duration-700 ease-out cursor-pointer select-none'
              style={{
                transform: `translateX(${translateX}) scale(${scale}) rotateY(${rotateY})`,
                zIndex: zIndex,
                opacity: opacity,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Card wrapper */}
              <div className='w-full h-full rounded-2xl bg-white border border-gray-100 shadow-lg relative p-3 flex flex-col group'>
                {/* Image panel */}
                <div className='w-full h-full rounded-xl overflow-hidden relative bg-gray-50 flex-grow'>
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className='w-full h-full object-cover group-hover:scale-102 transition-transform duration-500'
                  />
                  {/* Subtle vignette/gradient overlay */}
                  <div className='absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/30' />

                  {/* Top Left Tag: 'NEW' */}
                  <span className='absolute top-4 left-4 bg-white/90 backdrop-blur-xs text-charcoal text-[9px] font-bold tracking-widest px-2.5 py-1 rounded-full shadow-xs uppercase'>
                    {slide.tag}
                  </span>

                  {/* Vertical Tag on Right Border */}
                  <div 
                    className='absolute top-4 right-2 text-charcoal/40 text-[9px] font-semibold tracking-widest uppercase origin-top-left translate-x-3'
                    style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
                  >
                    {slide.category}
                  </div>

                  {/* Text Cap overlay (title & price) */}
                  <div className='absolute bottom-6 left-6 right-6 text-white'>
                    <h3 className='font-prata text-base sm:text-lg font-bold tracking-wide leading-tight drop-shadow-sm text-white/90'>
                      {slide.title}
                    </h3>
                    <p className='text-[10px] sm:text-xs text-white/70 mt-1 font-light tracking-wide'>
                      Start from <span className='text-gold font-bold'>{slide.price}</span>
                    </p>
                  </div>
                </div>

                {/* Floating Black Bag Button at active bottom center */}
                {isActive && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate(slide.to)
                    }}
                    className='absolute -bottom-5 left-1/2 -translate-x-1/2 w-11 h-11 bg-charcoal hover:bg-crimson text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 z-40'
                    aria-label="Shop now"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default FeaturedCollection

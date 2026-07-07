import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import sujata_threads_hero_1 from '../assets/sujata_threads_hero_1.png'
import about_img from '../assets/about_img.png'

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0)

  const slides = [
    {
      image: sujata_threads_hero_1,
      tagline: "Celebrating a Decade of Sujata Threads",
      title: "FLAT 30% - 50% OFF",
      sub: "SAREES | DRESS MATERIALS | KURTA SETS | LEHENGAS | PURE SILK SAREES",
      to: "/collection",
    },
    {
      image: about_img,
      tagline: "Exclusive Summer Collections",
      title: "ELEGANCE IN STEPS",
      sub: "DESIGNER SALWAR SUITS & FESTIVE GOWNS",
      to: "/collection",
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <div className='relative w-full h-[360px] sm:h-[480px] md:h-[580px] lg:h-[680px] overflow-hidden bg-charcoal'>
      {/* Slides */}
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image with Dark Overlay */}
          <img
            src={slide.image}
            alt="Hero Banner"
            className='w-full h-full object-cover object-center scale-102 animate-subtle-zoom'
          />
          <div className='absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-black/50' />

          {/* Text Content Overlay */}
          <div className='absolute inset-0 flex flex-col items-center justify-center text-center px-4 text-white z-20'>
            <div className='max-w-3xl transform translate-y-0 transition-all duration-700 ease-out'>
              {/* Logo / Badge */}
              <div className='flex items-center justify-center gap-2 mb-3'>
                <svg className="w-6 h-6 text-gold fill-current" viewBox="0 0 24 24">
                  <path d="M12 2a3 3 0 00-3 3 3 3 0 00-3-3 3 3 0 00-3 3 3 3 0 003 3 3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3 3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3 3 3 0 003-3 3 3 0 00-3-3 3 3 0 00-3 3 3 3 0 00-3-3z"/>
                </svg>
                <span className='font-prata text-sm tracking-widest text-gold uppercase'>{slide.tagline}</span>
              </div>

              {/* Title */}
              <h1 className='text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-prata tracking-wider font-medium mb-4 leading-tight'>
                {slide.title}
              </h1>

              {/* Subheading */}
              <p className='text-xs sm:text-sm md:text-base font-semibold tracking-widest text-gold mb-8 uppercase max-w-2xl mx-auto border-t border-b border-gold/30 py-2'>
                {slide.sub}
              </p>

              {/* Action Button */}
              <Link
                to={slide.to}
                className='inline-block bg-white hover:bg-gold hover:text-white text-charcoal font-semibold text-xs sm:text-sm tracking-widest uppercase py-3 px-8 sm:py-4 sm:px-12 rounded-xs shadow-lg transition-all duration-300 hover:-translate-y-1'
              >
                SHOP NOW
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className='absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-30'>
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveSlide(idx)}
            className={`w-3.5 h-1.5 rounded-full transition-all duration-300 ${
              idx === activeSlide ? 'w-8 bg-gold' : 'bg-white/50 hover:bg-white'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default Hero

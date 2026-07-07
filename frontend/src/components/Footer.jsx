import React from 'react'
import { Link } from 'react-router-dom'
import footerImg from '../assets/footer.png'

const Footer = () => {
    return (
        <footer className='bg-[#071816] text-white/90 pt-20 pb-8 mt-24 border-t border-gold/15 relative'>
            <div className='relative z-10 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
                {/* Upper part of Footer: Stunning Newsletter / Value Bar */}
                <div className='flex flex-col lg:flex-row justify-between items-center gap-8 pb-12 mb-16 border-b border-white/10'>
                    <div className='max-w-xl text-center lg:text-left'>
                        <span className='text-xs text-gold font-bold tracking-widest uppercase'>Exclusive Club</span>
                        <h3 className='font-prata text-xl sm:text-2xl md:text-3xl text-gold font-medium tracking-wide mt-1'>
                            Join the Sujata Threads Circle
                        </h3>
                        <p className='text-gray-400 text-xs sm:text-sm mt-2 leading-relaxed'>
                            Subscribe to receive first access to royal collections, private sales, and styling tips from our weavers.
                        </p>
                    </div>
                    <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing!') }} className='w-full lg:w-auto flex flex-col sm:flex-row gap-3 max-w-lg'>
                        <input 
                            type="email" 
                            placeholder="Enter your email address" 
                            className='bg-white/5 border border-white/15 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors min-w-[240px] sm:min-w-[320px]'
                            required
                        />
                        <button 
                            type="submit" 
                            className='bg-gold hover:bg-[#cfa55d] text-charcoal font-bold text-xs tracking-widest px-8 py-3.5 rounded-lg uppercase transition-all duration-300 transform active:scale-95 cursor-pointer flex-shrink-0'
                        >
                            Subscribe
                        </button>
                    </form>
                </div>

                {/* Main Link columns */}
                <div className='grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10 text-sm'>
                    {/* Brand Column */}
                    <div className='flex flex-col gap-5 col-span-2 lg:col-span-5'>
                        <div className='flex items-center gap-2 select-none'>
                            <svg className="w-6 h-6 text-gold" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M50 5C52 18 48 18 50 30C52 18 48 18 50 5Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                                <path d="M50 95C48 82 52 82 50 70C48 82 52 82 50 95Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                                <path d="M5 50C18 48 18 52 30 50C18 48 18 52 5 50Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                                <path d="M95 50C82 52 82 48 70 50C82 52 82 48 95 50Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                                <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="4"/>
                                <circle cx="50" cy="50" r="4" fill="currentColor"/>
                            </svg>
                            <span className="font-prata text-xl sm:text-2xl tracking-widest text-gold font-semibold lowercase">sujata threads</span>
                        </div>
                        <p className='text-gray-400 leading-relaxed text-xs sm:text-sm'>
                            Celebrating a decade of premium design, Sujata Threads is your ultimate destination for luxury Indian traditional wear. We specialize in bringing handpicked sarees, lehengas, and unstitched dress materials to redefine your festive look.
                        </p>
                    </div>

                    {/* Shop Collections Column */}
                    <div className='col-span-1 lg:col-span-3'>
                        <p className='text-gold font-bold tracking-wider mb-5 uppercase text-xs border-b border-white/5 pb-2'>Collections</p>
                        <ul className='flex flex-col gap-3 text-xs sm:text-sm text-gray-400'>
                            <li>
                                <Link to="/collection?category=Sarees" className='hover:text-gold hover:translate-x-1.5 transition-all duration-300 inline-block'>Sarees</Link>
                            </li>
                            <li>
                                <Link to="/collection?category=Kurta-Sets" className='hover:text-gold hover:translate-x-1.5 transition-all duration-300 inline-block'>Kurta Sets & Kurtis</Link>
                            </li>
                            <li>
                                <Link to="/collection?category=Dress-Materials" className='hover:text-gold hover:translate-x-1.5 transition-all duration-300 inline-block'>Salwar Dress Materials</Link>
                            </li>
                            <li>
                                <Link to="/collection?category=Lehengas" className='hover:text-gold hover:translate-x-1.5 transition-all duration-300 inline-block'>Designer Lehengas</Link>
                            </li>
                            <li>
                                <Link to="/collection?category=Gowns" className='hover:text-gold hover:translate-x-1.5 transition-all duration-300 inline-block'>Festive Gowns</Link>
                            </li>
                        </ul>
                    </div>


                    {/* Store Contact Column */}
                    <div className='col-span-1 lg:col-span-4'>
                        <p className='text-gold font-bold tracking-wider mb-5 uppercase text-xs border-b border-white/5 pb-2'>Visit Store</p>
                        <ul className='flex flex-col gap-3 text-xs sm:text-sm text-gray-400'>
                            <li className='leading-relaxed text-gray-400'>
                                <strong className='text-white/80 block text-xs mb-0.5'>Flagship Store:</strong>
                                Gourango Danga, Near Bajaj Showroom,<br />
                                Raniganj, West Bengal - 713358
                            </li>
                            <li className='hover:text-gold transition-colors duration-200'>
                                <strong className='text-white/80 block text-xs mb-0.5'>Call Us:</strong>
                                +91 7029089847
                            </li>
                            <li className='hover:text-gold transition-colors duration-200'>
                                <strong className='text-white/80 block text-xs mb-0.5'>Email:</strong>
                                support@sujatathreads.com
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Banner Image with Seamless Edge-Blending */}
                <div className='w-full overflow-hidden rounded-2xl mt-16 mb-8 shadow-2xl relative bg-[#071816] select-none'>
                    <img 
                        src={footerImg} 
                        alt="Sujata Threads Banner" 
                        className='w-full max-h-[220px] sm:max-h-[320px] md:max-h-[380px] object-cover object-center ' 
                    />
                    {/* Blending Edge Overlays */}
                    {/* Top edge fade */}
                    <div className='absolute top-0 inset-x-0 h-10 bg-gradient-to-b from-[#071816] to-transparent pointer-events-none' />
                    {/* Bottom edge fade */}
                    <div className='absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-[#071816] to-transparent pointer-events-none' />
                    {/* Left edge fade */}
                    <div className='absolute left-0 inset-y-0 w-12 sm:w-32 bg-gradient-to-r from-[#071816] to-transparent pointer-events-none' />
                    {/* Right edge fade */}
                    <div className='absolute right-0 inset-y-0 w-12 sm:w-32 bg-gradient-to-l from-[#071816] to-transparent pointer-events-none' />
                </div>

                {/* Copyright block */}
                <div className='mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500'>
                    <p>© 2026 Sujata Threads. All Rights Reserved.</p>
                    <p>Designed by Rohit Debnath.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
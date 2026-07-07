import React from 'react'

const Footer = () => {
    return (
        <footer className='bg-charcoal text-white/90 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] pt-16 pb-8 mt-24 border-t border-gold/10'>
            <div className='flex flex-col sm:grid grid-cols-[2fr_1fr_1fr] gap-12 text-sm'>
                {/* Brand Column */}
                <div className='flex flex-col gap-4'>
                    <div className='flex items-center gap-2 select-none'>
                        <svg className="w-6 h-6 text-gold" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M50 5C52 18 48 18 50 30C52 18 48 18 50 5Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                            <path d="M50 95C48 82 52 82 50 70C48 82 52 82 50 95Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                            <path d="M5 50C18 48 18 52 30 50C18 48 18 52 5 50Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                            <path d="M95 50C82 52 82 48 70 50C82 52 82 48 95 50Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                            <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="4"/>
                            <circle cx="50" cy="50" r="4" fill="currentColor"/>
                        </svg>
                        <span className="font-prata text-2xl tracking-widest text-gold font-semibold lowercase">sujata threads</span>
                    </div>
                    <p className='text-gray-400 max-w-sm leading-relaxed'>
                        Celebrating a decade of premium design, Sujata Threads is your ultimate destination for luxury Indian traditional wear. We specialize in bringing handpicked sarees, lehengas, and unstitched dress materials to redefine your festive look.
                    </p>
                </div>

                {/* Company Links Column */}
                <div>
                    <p className='text-gold font-semibold tracking-wider mb-5 uppercase text-xs'>Company</p>
                    <ul className='flex flex-col gap-2.5 text-gray-400'>
                        <li className='hover:text-gold cursor-pointer transition-colors duration-200'>Home</li>
                        <li className='hover:text-gold cursor-pointer transition-colors duration-200'>About Us</li>
                        <li className='hover:text-gold cursor-pointer transition-colors duration-200'>Delivery Policy</li>
                        <li className='hover:text-gold cursor-pointer transition-colors duration-200'>Privacy Policy</li>
                    </ul>
                </div>

                {/* Contact Column */}
                <div>
                    <p className='text-gold font-semibold tracking-wider mb-5 uppercase text-xs'>Get In Touch</p>
                    <ul className='flex flex-col gap-2.5 text-gray-400'>
                        <li className='hover:text-gold transition-colors duration-200'>Call: +91 7029089847</li>
                        <li className='hover:text-gold transition-colors duration-200'>Email: SujataDebnath@gmail.com</li>
                        <li className='hover:text-gold transition-colors duration-200'>Instagram: @sujata_threads</li>
                    </ul>
                </div>
            </div>

            {/* Copyright block */}
            <div className='mt-16 pt-6 border-t border-white/5'>
                <p className='text-center text-xs text-gray-500'>
                    All Copyrights Reserved © 2026 Sujata Threads. Designed by Rohit Debnath.
                </p>
            </div>
        </footer>
    )
}

export default Footer
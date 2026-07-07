import React, { useState, useContext } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';

const NavBar = () => {
    const [visible, setVisible] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { setShowSearch, getCartCount, navigate, token, setToken, setCartItems, wishlist } = useContext(ShopContext)

    const logout = () => {
        navigate('/login')
        setToken('')
        localStorage.removeItem('token')
        setCartItems({})
    }

    return (
        <header className='sticky top-0 z-50 bg-white border-b border-gray-100 shadow-xs px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
            <div className='flex items-center justify-between py-4'>
                {/* Left Side: Menu and Search */}
                <div className='flex items-center gap-5 w-1/3'>
                    <button 
                        onClick={() => setVisible(true)}
                        className='flex items-center gap-2 text-charcoal hover:text-gold transition-colors duration-300'
                        aria-label="Open Menu"
                    >
                        {/* Hamburger SVG */}
                        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h16M4 18h16'></path>
                        </svg>
                        <span className='hidden md:inline text-xs font-semibold tracking-widest uppercase'>MENU</span>
                    </button>

                    <NavLink 
                        to='/collection' 
                        onClick={() => setShowSearch(true)}
                        className='flex items-center gap-2 text-charcoal hover:text-gold transition-colors duration-300'
                        aria-label="Search Products"
                    >
                        {/* Search SVG */}
                        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'></path>
                        </svg>
                        <span className='hidden md:inline text-xs font-semibold tracking-widest uppercase'>SEARCH</span>
                    </NavLink>
                </div>

                {/* Center: Brand Logo */}
                <div className='flex justify-center w-1/3'>
                    <Link to="/" className='flex items-center gap-2 select-none'>
                        {/* Beautiful floral medallion */}
                        <svg className="w-7 h-7 text-crimson" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M50 5C52 18 48 18 50 30C52 18 48 18 50 5Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                            <path d="M50 95C48 82 52 82 50 70C48 82 52 82 50 95Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                            <path d="M5 50C18 48 18 52 30 50C18 48 18 52 5 50Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                            <path d="M95 50C82 52 82 48 70 50C82 52 82 48 95 50Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                            <path d="M18 18C28 28 26 26 38 38" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                            <path d="M82 82C72 72 74 74 62 62" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                            <path d="M82 18C72 28 74 26 62 38" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                            <path d="M18 82C28 72 26 74 38 62" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                            <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="3"/>
                            <circle cx="50" cy="50" r="4" fill="currentColor"/>
                        </svg>
                        <span className="font-prata text-2xl sm:text-3xl tracking-widest text-charcoal font-semibold lowercase">sujata threads</span>
                    </Link>
                </div>

                {/* Right Side: Wishlist, Cart, Profile */}
                <div className='flex items-center justify-end gap-6 w-1/3'>
                    {/* Wishlist */}
                    <Link to="/collection" className='relative text-charcoal hover:text-crimson transition-colors duration-300' aria-label="Favorites">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        {wishlist.length > 0 && (
                            <span className='absolute -top-1.5 -right-1.5 bg-crimson text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold'>
                                {wishlist.length}
                            </span>
                        )}
                    </Link>

                    {/* Cart */}
                    <Link to='/cart' className='relative text-charcoal hover:text-gold transition-colors duration-300' aria-label="Cart">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        <span className='absolute -top-1.5 -right-1.5 bg-gold text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold'>
                            {getCartCount()}
                        </span>
                    </Link>

                    {/* Profile */}
                    <div className='relative group'>
                        <button
                            onClick={() => token ? setIsMenuOpen(prev => !prev) : navigate('/login')}
                            className='text-charcoal hover:text-gold transition-colors duration-300 flex items-center'
                            aria-label="Profile Menu"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </button>
                        {token && isMenuOpen && (
                            <div className='absolute right-0 mt-3 w-48 bg-white border border-gray-100 rounded-lg shadow-lg py-2 z-50 animate-fade-in'>
                                <p onClick={() => { setIsMenuOpen(false); navigate('/orders'); }} className='px-4 py-2 text-sm text-charcoal hover:bg-gray-50 hover:text-gold cursor-pointer transition-colors duration-200'>My Orders</p>
                                <hr className='border-gray-50' />
                                <p onClick={() => { setIsMenuOpen(false); logout(); }} className='px-4 py-2 text-sm text-crimson hover:bg-gray-50 cursor-pointer transition-colors duration-200 font-medium'>Logout</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Sidebar Menu for Mobile/All screens drawer */}
            {visible && (
                <div className='fixed inset-0 z-100 flex'>
                    {/* Backdrop */}
                    <div onClick={() => setVisible(false)} className='fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity' />

                    {/* Drawer Content */}
                    <div className='relative w-80 max-w-sm bg-white h-full shadow-2xl flex flex-col p-6 transition-transform duration-300 animate-slide-in'>
                        <div className='flex items-center justify-between pb-6 border-b border-gray-100'>
                            <span className='font-prata text-xl tracking-wider text-charcoal font-semibold lowercase'>sujata threads</span>
                            <button onClick={() => setVisible(false)} className='text-charcoal hover:text-crimson' aria-label="Close menu">
                                <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M6 18L18 6M6 6l12 12'></path>
                                </svg>
                            </button>
                        </div>
                        <nav className='flex flex-col gap-6 py-8'>
                            <NavLink className={({isActive}) => `text-lg tracking-widest font-medium hover:text-gold transition-colors ${isActive ? 'text-gold' : 'text-charcoal'}`} onClick={() => setVisible(false)} to='/'>HOME</NavLink>
                            <NavLink className={({isActive}) => `text-lg tracking-widest font-medium hover:text-gold transition-colors ${isActive ? 'text-gold' : 'text-charcoal'}`} onClick={() => setVisible(false)} to='/collection'>COLLECTIONS</NavLink>
                            <NavLink className={({isActive}) => `text-lg tracking-widest font-medium hover:text-gold transition-colors ${isActive ? 'text-gold' : 'text-charcoal'}`} onClick={() => setVisible(false)} to='/about'>ABOUT</NavLink>
                            <NavLink className={({isActive}) => `text-lg tracking-widest font-medium hover:text-gold transition-colors ${isActive ? 'text-gold' : 'text-charcoal'}`} onClick={() => setVisible(false)} to='/contact'>CONTACT</NavLink>
                        </nav>
                        <div className='mt-auto pt-6 border-t border-gray-100 text-xs text-gray-400'>
                            <p>© 2026 Sujata Threads. All Rights Reserved.</p>
                        </div>
                    </div>
                </div>
            )}
        </header>
    )
}

export default NavBar
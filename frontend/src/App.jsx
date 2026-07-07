import React from 'react'
import { Routes,Route } from 'react-router-dom'
import { ToastContainer} from 'react-toastify';
import Home from './pages/Home'
import About from './pages/About'
import Collection from './pages/Collection'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Cart from './pages/Cart'
import { Login } from './pages/Login'
import PlaceOrder from './pages/PlaceOrder'
import Orders from './pages/Orders'
import Wishlist from './pages/Wishlist'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'

const App = () => {
  return (
    <div className='min-h-screen bg-ivory text-charcoal flex flex-col'>
     <ToastContainer/>
      <NavBar/>
      <SearchBar/>
      <main className='flex-grow'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/collection' element={<Collection/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/product/:productId' element={<Product/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/place-order' element={<PlaceOrder/>}/>
          <Route path='/orders' element={<Orders/>}/>
          <Route path='/wishlist' element={<Wishlist/>}/>
        </Routes>
      </main>
      <Footer/>
    </div>
  )
}

export default App
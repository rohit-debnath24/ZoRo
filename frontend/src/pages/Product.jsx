import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import RelatedProducts from '../components/RelatedProducts.jsx'

const Product = () => {
  const { productId } = useParams()
  const { products, currency ,addToCart } = useContext(ShopContext)
  const [productsData, setProductsData] = useState(false)
  const [image, setImage] = useState('')
  const [size, setSize] = useState('')
  const {navigate}=useContext(ShopContext)
  const fetchProductsData = async () => {

    products.map((item) => {
      if (item._id === productId) {
        setProductsData(item)
        // console.log(item)
        setImage(item.image[0])
        return null;
      }


    })

  }

  useEffect(() => {
    fetchProductsData()

  }, [productId, products])

  return productsData ? (
    <div className='pt-10 transition-opacity ease-in duration-500 opacity-100 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] pb-20'>
      {/* Products Data */}
      <div className='flex gap-12 flex-col md:flex-row'>
        {/* Products Images */}
        <div className='flex-1 flex flex-col-reverse gap-3 md:flex-row'>
          <div className='flex md:flex-col overflow-x-auto md:overflow-y-auto justify-between md:justify-normal md:w-[20%] w-full gap-2 scrollbar-none'>
            {productsData.image.map((item, index) => (
              <img 
                onClick={() => setImage(item)} 
                src={item} 
                key={index} 
                className={`w-[23%] md:w-full md:mb-3 flex-shrink-0 cursor-pointer rounded-lg border hover:border-gold transition-colors duration-300 ${item === image ? 'border-gold' : 'border-gray-200'}`} 
              />
            ))}
          </div>
          <div className='w-full md:w-[80%] rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 p-2'>
            <img className='w-full h-auto rounded-xl max-h-[600px] object-cover' src={image} alt={productsData.name} />
          </div>
        </div>

        {/* ----Product Info----- */}
        <div className='flex-1'>
          <h1 className='font-prata text-2xl md:text-3xl font-medium text-charcoal tracking-wide uppercase'>{productsData.name}</h1>
          <div className='flex items-center gap-1.5 mt-3'>
            <span className='text-gold flex'>
              ★ ★ ★ ★ <span className='text-gray-300'>★</span>
            </span>
            <p className='text-xs text-gray-500 font-medium pl-1'>(12 customer reviews)</p>
          </div>
          <p className='mt-5 text-3xl font-prata font-semibold text-crimson'>{currency}{productsData.price}</p>
          <p className='mt-4 text-sm text-gray-500 leading-relaxed max-w-xl'>{productsData.description}</p>
          
          <div className='flex flex-col gap-4 my-8'>
            <p className='text-sm font-semibold tracking-wider uppercase text-charcoal/80'>Select Size</p>
            <div className='flex gap-3'>
              {productsData.sizes.map((item, index) => (
                <button 
                  onClick={() => setSize(item)} 
                  className={`h-10 w-14 rounded-lg text-xs font-semibold tracking-wider transition-all duration-300 border cursor-pointer ${
                    item === size 
                      ? 'bg-gold border-gold text-white shadow-xs' 
                      : 'border-gray-200 hover:border-gold bg-white text-charcoal'
                  }`} 
                  key={index} 
                > 
                  {item} 
                </button>
              ))}
            </div>
          </div>
          
          <button 
            className='bg-crimson hover:bg-crimson-dark text-white font-semibold text-xs tracking-widest uppercase py-4 px-12 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 active:scale-98 cursor-pointer' 
            onClick={() => {
              addToCart(productsData._id, size);
              if (size) navigate('/cart');
            }}
          >
            ADD TO CART
          </button>
          
          <hr className='mt-8 border-gray-100'/>
          
          <div className='text-xs text-gray-500 mt-6 flex flex-col gap-2'>
            <p className='flex items-center gap-2'>
              <span className='w-1.5 h-1.5 rounded-full bg-gold' /> 100% Original Product from Sujata Threads stores.
            </p>
            <p className='flex items-center gap-2'>
              <span className='w-1.5 h-1.5 rounded-full bg-gold' /> Cash on delivery is available.
            </p>
            <p className='flex items-center gap-2'>
              <span className='w-1.5 h-1.5 rounded-full bg-gold' /> Easy Return and Exchange Policy within 3 days.
            </p>
          </div>
        </div>
      </div>

      {/* REVIEW AND DESCRIPTION */}
      <div className='mt-16'>
        <div className='flex border-b border-gray-200'>
          <button className='border-t border-l border-r border-gray-200 bg-white px-6 py-3.5 text-xs font-bold tracking-wider uppercase text-charcoal rounded-t-lg -mb-[1px]'>
            Description
          </button>
          <button className='px-6 py-3.5 text-xs font-medium tracking-wider uppercase text-gray-400 hover:text-gold transition-colors duration-200'>
            Reviews (122)
          </button>
        </div>
        <div className='flex flex-col gap-4 border-l border-r border-b border-gray-200 bg-white p-8 text-sm text-gray-500 leading-relaxed rounded-b-lg shadow-xs'>
          <p>This premium garment features exquisite craftsmanship, using finely chosen threads and luxury textiles. Designed to drape beautifully, it combines traditional Indian aesthetics with modern silhouettes to provide a stunning wear for festivals, weddings, and premium celebrations.</p>
          <p>Dry clean only. Handles delicate hand embroideries with care. Slight variations in color or motifs might occur due to the artisanal nature of weaving processes.</p>
        </div>
      </div>

      {/* Display related products */}
      <div className='mt-16'>
        <RelatedProducts category={productsData.category} subCategory={productsData.subCategory}/>
      </div>
    </div>
  ) : <div className='h-[400px] flex items-center justify-center text-gray-400'>Loading...</div>
}

export default Product
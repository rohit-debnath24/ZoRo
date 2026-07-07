import React from 'react'

const Title = ({text1,text2}) => {
  return (
    <div className='flex flex-col items-center justify-center mb-4'>
      <h2 className='font-prata text-xl sm:text-2xl md:text-3xl tracking-widest text-crimson font-medium uppercase'>
        {text1} <span className='text-gold'>{text2}</span>
      </h2>
      <div className='w-12 h-[1.5px] bg-gold mt-2' />
    </div>
  )
}

export default Title
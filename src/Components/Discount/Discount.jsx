import React from 'react'
import Button from '../Button/Button'
import FreshFruits from '../../assets/fresh-fruits.png'

function Discount() {
  return (
<section className='bg-zinc-100 bg-center bg- bg-cover' style={{backgroundImage:`URL(${FreshFruits})`}}>
    <div className=' md:bg-transparent bg-zinc-100 max-w-350 mx-auto px-10 flex md:flex-row flex-col md:items-center py-10'>
        <span className=' md:text-9xl text-5xl text-purple-500 font-bold md:-rotate-90 h-fit'>20%</span> 
       <div className='max-w-175'>
        <h3 className='md:text-7xl text-4xl text-zinc-800 font-bold mt-2'>First Order Discount!</h3>
        <p className='text-black my-6 '>Enjoy an exclusive first order discount on our grocery website! Shop fresh essentials and save big on your first purchase. Fast delivery and quality guaranteed.</p>
        <Button content ='Get a Discount'/>
       </div>

    </div>
</section>  )
}

export default Discount
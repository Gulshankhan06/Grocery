import React from 'react'
import grocery from '../../assets/grocery.png'
import Button from '../Button/Button'

function Hero() {
  return (
    <section className=' m-h-100vh'>
        <div className='  max-w-\[1400px] flex md:flex-row flex-col items-center mx-auto px-10 md:pt-25 pt-35'></div>
        {/* Hero Content */}
        <div className='flex-1 mt-4'>
            <span className='bg-purple-400 text-black-500 text-lg px-5 py-2 rounded-full ml-4 '>Export Best Quality....</span>
        </div>
        <h1 className='md:text-7xl/20 text-5xl/14 font-bold mt-4 ml-4 '>
          Tasty Organic <span className='text-purple-500' >Fruits</span >& <span className='text-purple-500'>Veggies</span> <br></br>In Your City 
        </h1>
        <p className='text-black md:text-lg text-md max-w-530px mt-5 mb-10 ml-4'>Bred for a high content of beneficial substances. Our products are all fresh and healthy.</p>
        <Button content='Shop Now'></Button>
        {/* hero image */}
        <div className='flex-1'>
            <img src={grocery} alt="Hero Image" />
        </div>

    </section>
  )
}

export default Hero
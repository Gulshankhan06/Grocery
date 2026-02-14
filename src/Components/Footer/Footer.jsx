import React from 'react'
import { IoIosArrowForward } from "react-icons/io";


function Footer() {
  return (
   <footer className='bg-zinc-100 py-20'>
   <div className='max-w-350 flex  gap-y-10flex-wrap mx-auto py-10 '>
     <div className='flex-1 basis-\[300px] '>
         {/* Logo */}
        <a href="#" className='text-3xl font-bold '>
          Gr<span className='text-purple-400'>o</span>cery-cart
        </a>
        <p className='text-black mt-6 max-w-350'>
        Bred for a high content of beneficial substances. Our products are all fresh and healthy.</p>
        <p>2026 &copy;All Rights Reserved </p>
    </div>
    <ul className='flex-1'>
        <li>
            <h5 className='text-zinc-800 text-2xl font-bold'>Company</h5>
        </li>
        <li className='mt-6'>
            <a href='#' className='text-black hover:text-purple-500'>About</a>
        </li>
        <li className='mt-6'>
         <a href='#' className='text-black hover:text-purple-500'>FAQ'S</a>

        </li>
    </ul>
    <ul className='flex-1'>
        <li>
            <h5 className='text-zinc-800 text-2xl font-bold'>Support</h5>
        </li>
        <li className='mt-6'>
            <a href='#' className='text-black hover:text-purple-500'>Support Center</a>
        </li>
        <li className='mt-6'>
         <a href='#' className='text-black hover:text-purple-500'>Feedback</a>

        </li>
         <li className='mt-6'>
         <a href='#' className='text-black hover:text-purple-500'>Contact us</a>

        </li>
    </ul>
    <div className='flex-1'>
        <h5 className='text-zinc-800 text-2xl font-bold'>Stay Connected</h5>
        <p className='mt-6 text-black'> 
            Questions or Feedback ?<br></br>
            We'd love to hear from you.
        </p>
        <div className=' flex bg-white p-1 rounded-lg mt-6 '>
         <input type='email' name='email' id='email' autoComplete='off' placeholder='Email Address' className='h-7 pl-4 flex-1 focus:outline-none '/> 
           <button className='bg-linear-to-b from-purple-400 to-purple-500 p-2 rounded-lg text-black text-2xl hover:to-purple-600 cursor-pointer'>
            <IoIosArrowForward />

        </button>  
        </div>
      
    </div>
   </div>
   </footer>
  )
}

export default Footer
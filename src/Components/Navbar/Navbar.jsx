import React, { useEffect, useState } from "react";
import {Link} from 'react-router-dom';
import { GoHeartFill } from "react-icons/go";
import { HiShoppingBag } from "react-icons/hi2";
import { IoSearchOutline } from "react-icons/io5";
import { TbMenu2 } from "react-icons/tb";
import { TbMenu3 } from "react-icons/tb";






function Navbar() {
    const[showMenu,setShowMenu] = useState(false);
    const[isScrolled , setIsScrolled] =useState(false);
    const toggleMenu =()=>{
     setShowMenu(!showMenu); 
    }
   useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 10);
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  return (
    <header
  className={`bg-white fixed top-0 right-0 left-0 z-50 transition-all duration-300
  ${isScrolled ? 'drop-shadow-[0_4px_25px_rgba(0,0,0,0.9)]' : ''}`}>
      <nav className=' max-w-350 mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center '>
        {/* Logo */}
        <Link to="/" className='text-3xl font-bold '>
          Gr<span className='text-purple-400'>o</span>cery-cart
        </Link>

        {/* Desktop Menu  */}
        <ul className='md:flex items-center gap-x-15 hidden'>
          <li>
            <a href="#" className='font-bold tracking-wider text-purple-500'>Home</a>
          </li>
          <li>
            <a href="#" className='font-semibold tracking-wider text-black-600  hover:text-purple-500'>About-Us</a>
          </li>

          <li>
            <a href="#" className='font-semibold tracking-wider text-black-600 hover:text-purple-500'>Contact</a>
          </li>
          <li>
            <a href="#" className='font-semibold tracking-wider text-back-600 hover:text-purple-500 '>Process</a>
          </li>
        </ul>
        {/* Nav Action */}
        <div className='flex items-center gap-x-5'>
            {/* input Field */}
            <div className='md:flex p-1 bg-purple-400  border-black rounded-full hidden'>
                 <input type="text" name="text" id="text"  placeholder=" Search..." autoComplete="off" className='flex-1 h-[5vh] px-3 outline-none'/>
                 <button className= ' bg-linear-to-b from-red-600 to-purple-400 text-black w-10 h-10 flex justify-center items-center text-xl rounded-full'>< IoSearchOutline/></button>
                 </div>
             <a href="#" className='text-2xl text-black'>< GoHeartFill /></a>    
            
             <a href="#" className='text-2xl text-black'>< HiShoppingBag/></a> 
             {/* Hamburgar */}
             <a href="#" className="text-black text-3xl md:hidden" onClick={toggleMenu}>{showMenu?<TbMenu3 />
:<TbMenu2 />}
</a>   

           
        
        </div>
        {/* mobile Menu */}
         <ul className={`flex flex-col gap-y-12 bg-purple-500/15 backdrop-blur- shadow-xl rounded-xl p-10 items-center gap-x-15 md:hidden absolute  top-30 -left-full transform -translate-x-1/2 transition-all duration-500 ${showMenu?'left-1/2':''} `}>
          <li>
            <a href="#" className='font-bold tracking-wider text-purple-500'>Home</a>
          </li>
          <li>
            <a href="#" className='font-semibold tracking-wider text-black-600  hover:text-purple-500'>About-Us</a>
          </li>

          <li>
            <a href="#" className='font-semibold tracking-wider text-black-600 hover:text-purple-500'>Contact</a>
          </li>
          <li>
            <a href="#" className='font-semibold tracking-wider text-back-600 hover:text-purple-500'>Process</a>
          </li>
           <li className='flex p-1 bg-purple-400  border-black rounded-full md:hidden'>
                 <input type="text" name="text" id="text"  placeholder="Search..." autoComplete="off" className='flex-1 h-[5vh] p-x-3 outline-none'/>
                 <button className= ' bg-linear-to-b from-red-600 to-purple-400 text-black w-10 h-10 flex justify-center items-center text-xl rounded-full'>< IoSearchOutline/></button>
                 </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar;

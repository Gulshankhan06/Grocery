import React, { useState } from 'react'
import Headings from '../Headings/Headings'
import ProductList from '../ProductList/ProductList.js'
import Cards from '../Cards/Cards.jsx'
import { Link } from 'react-router-dom'
function Products() {

 const categories =['All','Fruits','Vegetables','Dairy','SeaFood']
 const [activeTab, setActiveTab]= useState('All')

 let filterItems = activeTab=== 'All'? ProductList : ProductList.filter(item=>item.category === activeTab)
 const renderCards = filterItems.slice(0,8).map(product=>{
    return(
        <Cards image={product.image} name={product.name} price={product.price}/>
    )
 })


  return (
   <section>
    <div className='max-w-350 mx-auto px-10 py-20 '>
        <Headings highlight='Our'  headings=" Products"></Headings>
        {/* Tabs */}
        <div className='flex flex-wrap gap-3 justify-center mt-10'> 
            {categories.map(category=>{
                return(
                <button key={category}
                 className={` px-5 py-2 text-lg rounded-lg cursor-pointer
                    ${activeTab === category ? 'bg-linear-to-b from-purple-400 to-purple-500':'bg-zinc-100'}`}
                    onClick={()=>setActiveTab(category)}>
                        {category}</button>)
            })}
        </div>
        {/* Products Listing */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-9 mt-20'>
            {renderCards}
        </div>
        <div className='mt-15 mx-auto w-fit   '>
                    <Link to='/allproducts' className ="bg-linear-to-b from-purple-500 to-purple-700 text-black px-8 py-3 rounded-lg md:text-lg hover:scale-105 hover:to-purple-600 transition-all duration-300 cursor-pointer ml-4" >View All</Link>

        </div>
    </div>
   </section>
  )
}

export default Products
 
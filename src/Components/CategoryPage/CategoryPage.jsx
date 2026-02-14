import React from 'react'
import ProductList from '../ProductList/ProductList'
import Banner from '../Banner/Banner'
import Cards from '../Cards/Cards'

function CategoryPage({title,bgImage,categories=[]}) {
    let filterItems = categories.includes('All')? ProductList : ProductList.filter(item=>categories.includes(item.category))


    const renderProduct =filterItems.map(product=>{
        return(
            <Cards image={product.image} name={product.name} price={product.price}/>
        )
    })
  return (
    <div >
        <Banner title={title} bgImage={bgImage} />
        <div className='grid grid-cols-1 md:grid-cols-4 gap-9 py-20 max-w-350 mx-auto px-10 '>
            {renderProduct}
        </div>
    </div>
  )
}

export default CategoryPage
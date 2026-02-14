import React from 'react'
import Headings from '../Headings/Headings'
import FruitsCat from '../../assets/fruits-and-Veggies.png'
import SeaFoodCat from '../../assets/meat-and-seafood.png'
import DairyCat from '../../assets/dairy-and-eggs.png'
import { Link } from 'react-router-dom'

function Category() {
  const renderCards = category.map(card => {
    return (
      <div className='flex-1 basis-75' key={card.id}>
        {/* card Image */}
        <div className='w-full min-h-[30vh] -mb-10'>
          <img src={card.image} />
        </div>

        {/* Card Content */}
        <div className='bg-zinc-100 pt-17 p-8 rounded-xl'>
          <h3 className='text-zinc-800 text-3xl font-bold'>
            {card.title}
          </h3>

          <p className='text-zinc-600 mt-3 mb-9'>
            {card.description}
          </p>

          <Link
            to={card.path}
            className='bg-linear-to-b from-purple-500 to-purple-700 text-black px-8 py-3 rounded-lg md:text-lg hover:scale-105 hover:to-purple-600 transition-all duration-300 cursor-pointer ml-4'
          >
            See All
          </Link>
        </div>
      </div>
    )
  })

  return (
    <div className='max-w-350 mx-auto px-10 py-20 text-black'>
      <Headings highlight='Shop' headings=' By Category' />

      {/* Category Cards */}
      <div className='flex flex-wrap gap-10 md:mt-15 mt-5'>
        {renderCards}
      </div>
    </div>
  )
}

export default Category

const category = [
  {
    id: 1,
    title: 'Fruits & Veggies',
    description: 'Fresh, organic produce sourced daily from local fruits',
    image: FruitsCat,
    path: '/fruits',
  },
  {
    id: 2,
    title: 'Dairy & eggs',
    description:
      'Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.',
    image: DairyCat,
    path: '/dairy',
  },
  {
    id: 3,
    title: 'Meat & Sea food',
    description:
      'High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.',
    image: SeaFoodCat,
    path: '/SeaFood',
  },
]
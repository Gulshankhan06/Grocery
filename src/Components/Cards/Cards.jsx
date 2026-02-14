import React from "react";
import { FaHeart } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import Button from "../Button/Button";

function Cards({image,name,price}) {
  return (
    <div className="bg-zinc-100 p-5 rounded-xl ">
      {/* Card icons */}
      <div className="flex justify-between">
        <span className="text-3xl text-zinc-300">
          <FaHeart />
        </span>

        <button className="bg-linear-to-b from-purple-500 to-purple-700 text-black text-xl px-4 py-3 rounded-lg" >
          <FaPlus />
        </button>
      </div>
      {/* Card image */}
      <div className="w-full h-50 ">
        <img src={image} className="w-full h-full mx-auto object-contain "/>
      </div>
      {/* Card content */}
      <div className="text-center">
        <h3 className="text-2xl font-semibold">{name}</h3>
        <p className="text-2xl font-bold mt-4 mb-3">${price.toFixed(2)}</p>
        <Button content="Shop Now" />
      </div>
    </div>
  );
}

export default Cards;

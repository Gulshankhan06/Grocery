import React from "react";
import Headings from "../Headings/Headings";
import { FaLeaf } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaShieldAlt } from "react-icons/fa";
import { FaSeedling } from "react-icons/fa";



import Basket from "../../assets/basket-full-vegetables.png";

function Values() {
  const leftValues = Value.slice(0,2).map(item=>{
return (
  <div className="flex  items-center md:flex-row-reverse gap-7" key={item.id}>
    <div>
      <span className=" flex justify-center items-center text-3xl text-black bg-linear-to-b from-purple-400 to-purple-500 w-15 h-15 rounded-full">
      {item.icons}</span>
</div>
    <div className="md:text-right">
      <h3 className="text-black text-3xl  font-bold">{item.title}</h3>
      <p className=" text-black mt-2">{item.para}</p>
    </div>
  </div>
)
  })


  const rightValues = Value.slice(2).map(item=>{
return (
  <div className="flex items-center gap-7 " key={item.id}>
    <div>
      <span className=" flex justify-center items-center text-3xl text-black bg-linear-to-b from-purple-400 to-purple-500 w-15 h-15 rounded-full">
      {item.icons}</span>
</div>
    <div>
      <h3 className="text-black text-3xl font-bold">{item.title}</h3>
      <p className=" text-black mt-2 ">{item.para}</p>
    </div>
  </div>
)
  })
  return (
    <section>
      <div className="max-w-350 mx-auto px-10 py-10">
        <Headings highlight="Our" headings=" Values" />
        <div className="flex md:flex-row flex-col gap-15 md:gap-5 mt-15">
          {/* Left Values */}
          <div className="md:min-h-100 flex flex-col gap-15 justify-between" >
            {leftValues}</div>
          <div>
            <img className=" md:flex justify-centert hidden" src={Basket} />
          </div>
          {/* Right Values */}
          <div className="md:min-h-100 flex flex-col gap-15 justify-between"> {rightValues}</div>
        </div>
      </div>
    </section>
  );
}

const Value = [
  {
    id: 1,
    title: "Trust",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icons: <FaHeart />
,
  },
  {
    id: 2,
    title: "Always fresh ",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icons: <FaLeaf />
  },
  {
    id: 3,
    title: "Food Safety",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icons: <FaShieldAlt />
  },
  {
    id: 4,
    title: "100% Organic",
    para: "It is a long established fact that a reader will be distracted by the readable.",
    icons: <FaSeedling />
  },
];

export default Values;

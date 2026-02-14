import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/navigation';

import Headings from "../Headings/Headings";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";

import Customer1 from "../../assets/customer1.jpg";
import Customer2 from "../../assets/customer2.jpg";

import Customer3 from "../../assets/customer3.jpg";
import Customer4 from "../../assets/customer4.jpg";
import { FaStar } from "react-icons/fa";


function Testimonials() {
  return (
    <section>
      <div className="max-w-350 px-10 py-20 mx-auto">
        <Headings highlight="Customers" headings=" Saying" />
        <div className="flex justify-end items-center gap-x-3 py-5">
          <button className=" custom-prev text-2xl text-zinc-800  rounded-lg w-11 h-11 bg-zinc-100 hover:bg-linear-to-b hover:from-purple-400 hover:to-purple-500 hover:text-white cursor-pointer">
            <IoIosArrowBack />
          </button>
          <button className="custom-next text-2xl text-zinc-800  rounded-lg w-11 h-11 bg-zinc-100  hover:bg-linear-to-b hover:from-purple-400 hover:to-purple-500 hover:text-white cursor-pointer">
            <IoIosArrowForward />
          </button>
        </div>
        <Swiper navigation={{nextEl:".custom-next",
          prevEl:'.custom-prev',
        }}
        loop={true}
        breakpoints={{
          640:{slidesPerView:1,spaceBetween:20},
                    768:{slidesPerView:2,spaceBetween:20},
          1024:{slidesPerView:3,spaceBetween:20},

        }}
         modules={[Navigation]} className="mySwiper">
          {review.map((item) => {
            return( 
            <SwiperSlide className=" bg-zinc-100 rounded-xl p-8  ">
              <div className="flex gap-5 items-center">
                <div className=" w-16 h-16 rounded-full outline-2 outline-purple-400 outline-offset-4 overflow-hidden">
                  <img src={item.image} className="w-full h-full  "/>
                    </div>
                  <div>
                    <h5 className="text-xl font-bold">{item.name}</h5>
                    <p className="text-black">{item.Proffesion}</p>
                    <span className="flex text-yellow-400 mt-3 text-xl gap-1 ">{Array.from({length:item.rating},(_,index)=>(
                      <FaStar />

                    ))}</span>
                  </div>
              
              </div>
              <div className="mt-10 min-h\[15vh]">
                <p className="text-zinc-600">
                 {item.Para}
                </p>
              </div>
            </SwiperSlide>)
           
          })}
        </Swiper>
       
      </div>
    </section>
  );
}

export default Testimonials;

const review = [
  {
    id: 1,
    name: "Gulshan Khan",
    Proffesion: "Food Blogger",
    rating: "4.5",
    Para: "FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, and the delivery is super fast. I love the user-friendly interface and variety of organic options!",
    image: Customer1,
  },
  {
    id: 2,
    name: "Mahima patidar",
    Proffesion: "Chef",
    rating: "5",
    Para: "As a chef, quality ingredients are everything. FreshBasket consistently delivers the best vegetables, herbs, and pantry staples. Highly recommended!",
    image: Customer2,
  },
  {
    id: 3,
    name: "Jyoti Baisa",
    Proffesion: "Model",
    rating: "3.9",
    Para: "Shopping online with FreshBasket has saved me so much time. I trust them for my familys weekly groceries—always fresh, affordable, and reliable.",
    image: Customer3,
  },
  {
    id: 4,
    name: "Neelam banodah",
    Proffesion: "Fitness Coach",
    rating: "4",
    Para: "I appreciate the selection of healthy foods and clean-label products. FreshBasket has been a great partner in my wellness journey!",
    image: Customer4,
  },
];

import React from "react";
import {
  TbCircleNumber1Filled,
  TbCircleNumber2Filled,
  TbCircleNumber3Filled,
  TbCircleNumber4Filled,
} from "react-icons/tb";
import { PiFactory, PiPlant } from "react-icons/pi";
import { BsTruck } from "react-icons/bs";
import { RiPoliceBadgeLine } from "react-icons/ri";
import Headings from "../Headings/Headings";

function Process() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-10">
        <Headings highlight="Our" headings=" Process" />

        {/* ZIG-ZAG CONTAINER */}
        <div className="flex flex-rows gap-16 mt-20 relative">
          {steps.map((item, index) => (
            <div
              key={item.id}
              className={`
                  bg-white rounded-2xl p-8
                w-full md:w-[50%]
                transition-all duration-300
                ${index % 2 === 0 ? "self-start" : "self-end"}
              `}
            >
              {/* Number */}
              <div className="mb-6 text-8xl text-black w-fit rounded-full  outline-2 outline-dotted outline-zinc-800 outline-offset-8">
                {item.number}
              </div>

              {/* Icon */}
              <div className="w-14 h-14 bg-purple-400 rounded-full flex items-center justify-center text-3xl mb-4  ">
                {item.icon}
              </div>

            
 
              {/* Content */}
              <h4 className="text-lg font-bold mb-1">
                {item.title}
              </h4>
              <p className="text-black">
                {item.para}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;

const steps = [
  {
    id: 1,
    number: <TbCircleNumber1Filled />,
    title: "Sourcing",
    para: "It is a long established fact that a reader",
    icon: <PiPlant />,
  },
  {
    id: 2,
    number: <TbCircleNumber2Filled />,
    title: "Manufacturing",
    para: "It is a long established fact that a reader",
    icon: <PiFactory />,
  },
  {
    id: 3,
    number: <TbCircleNumber3Filled />,
    title: "Quality Control",
    para: "It is a long established fact that a reader",
    icon: <RiPoliceBadgeLine />,
  },
  {
    id: 4,
    number: <TbCircleNumber4Filled />,
    title: "Logistics",
    para: "It is a long established fact that a reader",
    icon: <BsTruck />,
  },
];
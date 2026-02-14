import React from "react";

function Headings(props) {
  return (
    <div className=" w-fit mx-auto  ">
      <h2 className="text-5xl font-bold">
        <span className="text-purple-400">{props.highlight}</span>{props.headings}
        <div className="w-34 h-1 bg-purple-400 md:mt-6 mt-3 ml-auto"></div>
      </h2>
    </div>
  );
}

export default Headings;

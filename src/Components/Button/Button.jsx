import React from "react";

function Button(props) {
  return (
    <div>
      <button className ="bg-linear-to-b from-purple-500 to-purple-700 text-black px-8 py-3 rounded-lg md:text-lg hover:scale-105 hover:to-purple-600 transition-all duration-300 cursor-pointer ml-4">
        {props.content}
      </button>
    </div>
  );
}

export default Button;

import React from "react";
function Achievecard({ description }) {
  return (
    <div className="w-auto h-full p-4  rounded-lg shadow-md overflow-hidden transform  transition-transform duration-300">
      <div className="p-3">
        <p className="text-gray-400 ">{description}</p>
      </div>
    </div>
  );
}

export default Achievecard;

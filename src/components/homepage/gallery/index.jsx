import React from "react";

const Gallery = () => {
  return (
    <div className="py-10">
      <div>
        <div className="">
          <div className="flex items-center justify-center px-4 ">
            <span className="bg-[#1a1443] text-white px-5 py-3 text-xl rounded-md">
              Glimpses of My Past Experience and Achievements
            </span>
            <span className="w-full h-[2px] bg-[#1a1443]"></span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap sm:flex-nowrap gap-4 h-full">
        {/* Box 1: Half width */}
        <div className="w-full sm:w-1/2 p-4 flex items-center justify-center">
          <div className="h-80 w-full relative">
            <img
              src="/achievement/3.jpg"
              alt="photo"
              className="w-full h-full rounded-lg object-cover"
            />
          </div>
        </div>

        {/* Box 2: Quarter width */}
        <div className="w-full sm:w-1/4 p-4 flex items-center justify-center">
          <div className="h-80 w-full relative">
            <img
              src="/achievement/9.jpg"
              alt="photo"
              className="w-full h-full rounded-lg object-cover sm:h-full"
            />
          </div>
        </div>

        {/* Box 3: Quarter width */}
        <div className="w-full sm:w-1/4 p-4 flex items-center justify-center">
          <div className="h-80 w-full relative">
            <img
              src="/achievement/4.jpg"
              alt="photo"
              className="w-full h-full rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap sm:flex-nowrap gap-4 h-full">
        {/* Box 1: Quarter width */}
        <div className="w-full sm:w-1/4 p-4 flex items-center justify-center">
          <div className="h-80 w-full relative">
            <img
              src="/achievement/6.jpg"
              alt="photo"
              className="w-full h-full rounded-lg object-cover"
            />
          </div>
        </div>

        {/* Box 2: Quarter width */}
        <div className="w-full sm:w-1/4 p-4 flex items-center justify-center">
          <div className="h-80 w-full relative">
            <img
              src="/achievement/8.jpg"
              alt="photo"
              className="w-full h-full  rounded-lg object-cover"
            />
          </div>
        </div>

        {/* Box 3: Half width */}
        <div className="w-full sm:w-1/2 p-4 flex items-center justify-center">
          <div className="h-80 w-full relative">
            <img
              src="/achievement/1.jpg"
              alt="photo"
              className="w-full h-full rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;

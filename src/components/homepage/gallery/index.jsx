import React from "react";

const Gallery = () => {
  return (
    <section id="gallery" className="py-10 border-t border-[#25213b] my-12 lg:my-24">
      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-12 md:w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-lg md:text-xl rounded-md font-bold uppercase tracking-wide shadow-lg text-center">
            Highlights &amp; Milestones
          </span>
          <span className="w-12 md:w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="flex flex-wrap sm:flex-nowrap gap-4 h-full">
        {/* Box 1: Half width */}
        <div className="w-full sm:w-1/2 p-4 flex items-center justify-center">
          <div className="h-80 w-full relative overflow-hidden rounded-xl border border-white/10">
            <img
              loading="lazy"
              src="/achievement/3.jpg"
              alt="Hackathon and achievement milestone 1"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Box 2: Quarter width */}
        <div className="w-full sm:w-1/4 p-4 flex items-center justify-center">
          <div className="h-80 w-full relative overflow-hidden rounded-xl border border-white/10">
            <img
              loading="lazy"
              src="/achievement/9.jpg"
              alt="Hackathon and achievement milestone 2"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Box 3: Quarter width */}
        <div className="w-full sm:w-1/4 p-4 flex items-center justify-center">
          <div className="h-80 w-full relative overflow-hidden rounded-xl border border-white/10">
            <img
              loading="lazy"
              src="/achievement/4.jpg"
              alt="Hackathon and achievement milestone 3"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap sm:flex-nowrap gap-4 h-full">
        {/* Box 1: Quarter width */}
        <div className="w-full sm:w-1/4 p-4 flex items-center justify-center">
          <div className="h-80 w-full relative overflow-hidden rounded-xl border border-white/10">
            <img
              loading="lazy"
              src="/achievement/6.jpg"
              alt="Hackathon and achievement milestone 4"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Box 2: Quarter width */}
        <div className="w-full sm:w-1/4 p-4 flex items-center justify-center">
          <div className="h-80 w-full relative overflow-hidden rounded-xl border border-white/10">
            <img
              loading="lazy"
              src="/achievement/8.jpg"
              alt="Hackathon and achievement milestone 5"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Box 3: Half width */}
        <div className="w-full sm:w-1/2 p-4 flex items-center justify-center">
          <div className="h-80 w-full relative overflow-hidden rounded-xl border border-white/10">
            <img
              loading="lazy"
              src="/achievement/1.jpg"
              alt="Hackathon and achievement milestone 6"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;

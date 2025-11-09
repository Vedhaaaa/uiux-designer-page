import React, { useState } from "react";
import WorkImage1 from "../assets/WorkImage1.png";
import WorkImage2 from "../assets/WorkImage2.png";
import WorkImage3 from "../assets/WorkImage3.png";
import Doodles2 from "../assets/Doodles2.png";

const Works = () => {
  const [active, setActive] = useState("All");
  const filters = ["All", "UI", "UX", "Web Design"];
  const works = [WorkImage1, WorkImage2, WorkImage3];

  const handleFilter = (category) => {
    setActive(category);
    switch (category) {
      case "UI":
        window.open("https://dribbble.com/tags/ui_design", "_blank");
        break;

      case "UX":
        window.open("https://uxdesign.cc/", "_blank");
        break;

      case "Web Design":
        window.open("https://www.awwwards.com/websites/", "_blank");
        break;

      default:
        break;
    }
  };

  return (
    <section
      id="works"
      className="relative w-full bg-[#222832] py-32 md:py-30 mt-20 md:mt-32"
      style={{
        backgroundImage: `url(${Doodles2})`,
        backgroundRepeat: "repeat",
        backgroundSize: "auto",
        backgroundPosition: "center",
        opacity: 1, // makes doodles subtle 
      }}
    >
      {/* Optional overlay to blend background more smoothly */}
      <div className="absolute inset-0 bg-[#222832]/40"></div>

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 relative z-10">
        <h2 className="text-[36px] sm:text-[42px] md:text-[52px] font-bold text-white mb-6 text-center md:text-left">
          My recent <span className="text-[#00ADB5]">works</span>
        </h2>

        <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-8">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => handleFilter(f)}
              className={`px-5 sm:px-6 py-2 rounded-full text-sm sm:text-base transition ${
                active === f
                  ? "bg-[#00ADB5] text-white"
                  : "bg-[#3d4451] text-white hover:bg-[#4a5264]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid of Works */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {works.map((img, i) => (
            <div
              key={i}
              className="bg-[#393E46]/70 rounded-2xl overflow-hidden p-10 shadow-xl border-2 
                          border-transparent hover:shadow-[0_0_15px_#00ADB5] transition-all duration-300 
                          hover:-translate-y-2 cursor-pointer" >
              <img
                src={img}
                alt={`work-${i}`}
                className="w-full h-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;

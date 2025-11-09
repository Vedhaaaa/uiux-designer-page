import React from "react";
import Doodles2 from "../assets/Doodles2.png";
import Curve2 from "../assets/Curve2.png";
import PersonTwo from "../assets/PersonTwo.png";
import Ellipse2 from "../assets/Ellipse2.png";
import Music from "../assets/Music.png";
import Bulb from "../assets/Bulb.png";
import Z from "../assets/zz.png";

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full bg-[#222831] py-20 mb-48 md:py-28 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24">
        
        {/* MOBILE & TABLET VIEW (up to md) */}
        <div className="md:hidden">
          {/* Text Section - Mobile */}
          <div className="text-center mb-12">
            <h2 className="font-bold text-[40px] sm:text-[48px] leading-tight mb-6">
              <span className="text-white">About </span>
              <span className="text-[#00ADB5]">me</span>
            </h2>
            <p className="text-[#EEEEEE] text-[15px] sm:text-[16px] leading-relaxed max-w-[500px] mx-auto opacity-90">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per
              inceptos himenaeos. Curabitur tempus urna at turpis condimentum
              lobortis. Ut commodo efficitur neque.{" "}
              <span className="text-[#00ADB5] font-semibold hover:underline cursor-pointer">
                Read more
              </span>
            </p>
          </div>

          {/* Illustration Section - Mobile */}
          <div className="relative flex items-center justify-center h-[450px] sm:h-[500px]">
            <img
              src={Doodles2}
              alt="doodles"
              className="absolute w-full top-[10%] opacity-50 pointer-events-none"
            />
            <div className="relative w-full flex justify-center items-center">
              <img
                src={PersonTwo}
                alt="person two"
                className="w-[280px] sm:w-[320px] object-contain relative z-10"
              />
              <img
                src={Ellipse2}
                alt="shadow"
                className="absolute bottom-[-10%] sm:bottom-[-8%] left-1/2 -translate-x-1/2 w-[240px] sm:w-[280px] opacity-85 z-0"
              />
              <img
                src={Z}
                alt="zzz"
                className="absolute top-[20%] sm:top-[18%] left-[58%] w-6 sm:w-7 opacity-90 z-20"
              />
            </div>
          </div>
        </div>

        {/* DESKTOP VIEW (md and up) */}
        <div className="hidden md:grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT TEXT - Desktop */}
          <div className="text-left">
            <h2 className="font-bold text-[56px] leading-tight mb-6 tracking-tight">
              <span className="text-white">About </span>
              <span className="text-[#00ADB5]">me</span>
            </h2>
            <p className="text-[#EEEEEE] text-[16px] leading-relaxed max-w-[460px] opacity-90">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per
              inceptos himenaeos. Curabitur tempus urna at turpis condimentum
              lobortis. Ut commodo efficitur neque.{" "}
              <span className="text-[#00ADB5] font-semibold hover:underline cursor-pointer">
                Read more
              </span>
            </p>
          </div>

          {/* RIGHT ILLUSTRATION - Desktop */}
          <div className="relative flex items-center justify-end">
            <img
              src={Doodles2}
              alt="doodles"
              className="absolute w-[95%] right-0 top-[2%] transform translate-x-6 opacity-60 pointer-events-none"
            />
            <img
              src={Bulb}
              alt="bulb"
              className="absolute top-[16%] left-[-60%] w-14 lg:w-16 opacity-90"
            />
            <img
              src={Music}
              alt="music"
              className="absolute top-[4%] left-[-105%] w-10 lg:w-12 opacity-90"
            />
            <img
              src={Z}
              alt="zzz"
              className="absolute top-[42%] left-[52%] w-7 lg:w-8 opacity-90 z-20"
            />
            <div className="relative z-10 flex flex-col items-center translate-y-[15%] lg:translate-y-[28%]">
              <img
                src={PersonTwo}
                alt="person two"
                className="w-[360px] lg:w-[420px] object-contain"
              />
            </div>
            <img
              src={Ellipse2}
              alt="shadow"
              className="absolute bottom-[8%] lg:bottom-[-30%] left-[64%] -translate-x-1/2 w-[300px] lg:w-[340px] opacity-85 z-0"
            />
            <img
              src={Curve2}
              alt="curve"
              className="absolute bottom-[-22%] left-[-70%] w-16 lg:w-24 opacity-90 -rotate-6 z-0"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
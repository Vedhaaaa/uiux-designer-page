import React from "react";
import { Download, ArrowDown } from "lucide-react";
import Doodles from "../assets/doodles.png";
import CurveOne from "../assets/curve1.png";
import PersonOne from "../assets/person1.png";
import Ellipse from "../assets/Ellipse.png";
import Swal from "sweetalert2";

const handleHireMe = () => {
  Swal.fire({
    title: "Let's work together!",
    text: "Fill out the details in the contact section!!",
    icon: "success",
    confirmButtonColor: "#00ADB5",
    background: "#393E46",
    color: "#fff",
    confirmButtonText: "Got it!",
  });
};
const Home = () => {
  return (
    <section
      id="home"
      className="relative w-full bg-[#222831] min-h-screen flex items-center overflow-hidden pt-[88px] md:pt-[96px] lg:pt-[104px]"
    >
      <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-10 md:px-12 lg:px-16 xl:px-24 flex flex-col md:flex-row items-start justify-between gap-8 md:gap-10 lg:gap-12">
        <div
          className="
            w-full md:w-1/2 flex flex-col
            items-center md:items-start
            text-center md:text-left
            mt-[-40px] sm:mt-[-60px] md:mt-[-80px] lg:mt-[-80px]
            md:pl-[40px] lg:pl-[64px] xl:pl-[80px]">
          <div className="space-y-0">
            <h1 className="font-extrabold text-white leading-[0.92] text-[40px] xs:text-[48px] sm:text-[56px] md:text-[52px] lg:text-[64px] xl:text-[72px]">
              CREATIVE UI
            </h1>
            <h1 className="font-extrabold text-[#00ADB5] leading-[0.92] text-[40px] xs:text-[48px] sm:text-[56px] md:text-[52px] lg:text-[64px] xl:text-[72px]">
              DESIGNER
            </h1>
          </div>
          {/* Buttons */}
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center md:items-start gap-3 sm:gap-4 w-full sm:w-auto">
            <button onClick={handleHireMe} className="w-full sm:w-auto bg-[#00ADB5] hover:bg-[#00969e] text-white px-6 sm:px-8 py-3 rounded-full font-semibold shadow-lg transition-colors">
              Hire me
            </button>

            <button className="w-full sm:w-auto bg-[#393E46] hover:bg-[#4a5057] text-white px-5 sm:px-6 py-3 rounded-full font-medium shadow-lg flex items-center justify-center gap-2 transition-colors">
              Download CV
              <Download size={16} />
            </button>
          </div>
        </div>

        {/* RIGHT-side */}
        <div
          className="
            w-full md:w-1/2
            flex items-end justify-center md:justify-start
            relative
            pt-20 sm:pt-28 md:pt-0           /* ADDED: Top Padding to push it down from text on mobile */
            pb-24 sm:pb-28 md:pb-0           /* ADDED: Bottom Padding to prevent arrow collision */
            mt-4 md:mt-0
            overflow-visible
            md:-mb-24 lg:-mb-32 xl:-mb-32 2xl:-mb-40">
          {/* doodles behind */}
          <img
            src={Doodles}
            alt="Doodles"
            className="absolute
                        left-1/2 -translate-x-1/2        /* Centered on mobile */
                        sm:left-[15%] sm:-translate-x-0  /* Offset on small screens */
                        md:left-[5%]
                        lg:left-[8%] xl:left-[10%]
                        top-[8%] sm:top-[10%] md:top-[8%] lg:top-[10%] xl:top-[-40%]
                        w-[80%] sm:w-[85%] md:w-[88%] lg:w-[90%] xl:w-[85%]
                        opacity-90 pointer-events-none"/>
          {/* person + shadow */}
          <div className="
            relative
            w-[55%] xs:w-[50%] sm:w-[45%] md:w-[58%] lg:w-[56%] xl:w-[62%]  /* ADJUSTED: Reduced width on mobile to show more doodle */
            right-[-10px] sm:right-0 md:right-auto
            md:translate-x-[40px]"
            /* Changed from fixed translate-x-[40px] to md:translate-x-[40px] for mobile fix */
            >
            <img
              src={Ellipse}
              alt="shadow"
              className="absolute bottom-[18%] w-[65%] sm:w-[70%] md:w-[75%] lg:w-[78%] xl:w-[80%] opacity-90"
            />
            <img src={PersonOne} alt="person" className="relative w-full h-auto object-contain z-10" />
          </div>
        </div>

        {/* decorative curve */}
        <div className="hidden md:block absolute left-2 sm:left-8 lg:left-[66px] xl:left-36 top-[10%] sm:top-[12%] md:top-[15%] lg:top-[18%] xl:top-[28%] w-[40px] sm:w-[48px] md:w-[56px] lg:w-[64px] xl:w-[70px] opacity-80 z-10">
          <img src={CurveOne} alt="curve" className="w-full h-full -rotate-6" />
        </div>
      </div>

      {/* scroll arrow centered at bottom */}
      <div className="absolute bottom-[30px] sm:bottom-[40px] md:bottom-[50px] left-1/2 -translate-x-1/2 z-20"
      onClick={() => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  }}>
        <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-[#393E46]/80 square-2xl flex items-center justify-center transition hover:bg-[#393E46] animate-bounce group-hover:scale-110">
          <ArrowDown className="text-white animate-pulse" size={18} />
        </div>
      </div>
    </section>
  );
};

export default Home;
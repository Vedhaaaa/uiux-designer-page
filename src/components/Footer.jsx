import React from "react";
import { Home, User, Phone, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#222832] py-16 px-6 sm:px-10 md:px-16 lg:px-20">
      <div className="max-w-[1440px] mx-auto text-center flex flex-col items-center justify-center">
        
        {/* NAV LINKS */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-12 mb-10">
          <a href="#home" className="flex items-center gap-2 text-[#EEEEEE] hover:text-[#00ADB5] transition text-base">
            <Home size={18} />
            <span>Home</span>
          </a>
          <a href="#about" className="flex items-center gap-2 text-[#EEEEEE] hover:text-[#00ADB5] transition text-base">
            <User size={18} />
            <span>About me</span>
          </a>
          <a href="#contact" className="flex items-center gap-2 text-[#EEEEEE] hover:text-[#00ADB5] transition text-base">
            <Phone size={18} />
            <span>Contact</span>
          </a>
        </div>

        {/* SOCIAL ICONS */}
        <div className="flex justify-center flex-wrap gap-5 sm:gap-6 mb-8">
          {[
            { Icon: Facebook, label: "Facebook" },
            { Icon: Instagram, label: "Instagram" },
            { Icon: Twitter, label: "Twitter" },
            { Icon: Youtube, label: "YouTube" },
          ].map(({ Icon, label }, i) => (
            <a
              key={i}
              href="#"
              aria-label={label}
              className="w-11 h-11 sm:w-12 sm:h-12 bg-[#393E46] rounded-full flex items-center justify-center text-white hover:bg-[#00ADB5] transition"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
</div>
        {/* COPYRIGHT / TERMS */}
        <p className="text-[#EEEEEE]/70 text-sm sm:text-base text-right">
          Terms of Service · Privacy Policy
        </p>
      
    </footer>
  );
};

export default Footer;

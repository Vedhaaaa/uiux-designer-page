import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-[#222832]">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between h-[88px] px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="font-oswald text-[#EEEEEE] text-[22px] md:text-[24px] font-bold">
          SaulDesign
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10 text-[#EEEEEE]">
          <a href="#home" className="hover:text-[#00ADB5] transition">Home</a>
          <a href="#about" className="hover:text-[#00ADB5] transition">About Me</a>
          <a href="#contact" className="hover:text-[#00ADB5] transition">Contact</a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-[#EEEEEE]"
          onClick={() => setOpen((s) => !s)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#1e2428] border-t border-[#393E46]">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-6 flex flex-col gap-4 items-center">
            <a href="#home" onClick={() => setOpen(false)} className="text-[#EEEEEE] hover:text-[#00ADB5]">Home</a>
            <a href="#about" onClick={() => setOpen(false)} className="text-[#EEEEEE] hover:text-[#00ADB5]">About Me</a>
            <a href="#contact" onClick={() => setOpen(false)} className="text-[#EEEEEE] hover:text-[#00ADB5]">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

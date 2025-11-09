import React, { useState } from "react";
import { Send } from "lucide-react";
import Scratch from "../assets/Scratch.png";
import Curve3 from "../assets/Curve3.png";
import PersonThree from "../assets/PersonThree.png";
import Ellipse3 from "../assets/Ellipse3.png";
import MailIcon from "../assets/Mail.png";

const Contact = () => {
  const [data, setData] = useState({ name: "", email: "", message: "" });

  const onChange = (e) => setData({ ...data, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
    setData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#222831] py-20 md:py-28 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 grid md:grid-cols-2 gap-12 items-center">
        {/* title */}
        <div className="text-center md:text-left">
          <h2 className="text-[40px] sm:text-[46px] md:text-[56px] font-extrabold mb-6 leading-tight">
            <span className="block text-white">Got a project in</span>
            <span className="block text-[#00ADB5]">mind?</span>
          </h2>

          {/* Illustration container */}
          <div className="relative w-[200px] sm:w-[260px] md:w-[300px] lg:w-[340px] mx-auto md:mx-0 mt-6">
            <img
              src={Scratch}
              alt="scratch"
              className="absolute translate-y-[-190%] translate-x-[660%] w-20 sm:w-24 md:w-28 opacity-60 pointer-events-none"
            />
            <img
              src={Curve3}
              alt="curve"
              className="absolute top-4 left-0 translate-y-[120%] translate-x-[-20%] w-20 sm:w-24 md:w-28 object-contain opacity-100 pointer-events-none" />            
            <img src={MailIcon} alt="mail" className="relative translate-y-[670%] translate-x-[2200%] w-16 sm:w-12 md:w-22 opacity-100 pointer-events-none" />

            {/* Person + Ellipse */}
            <div className="relative z-10 flex items-end justify-center">
              <img
                src={PersonThree}
                alt="person three"
                className="w-[90%] sm:w-[85%] md:w-[80%] lg:w-[90%] h-auto object-contain translate-x-16 -translate-y-8 sm:-translate-y-10 md:-translate-y-12"/>
              <img
                src={Ellipse3}
                alt="shadow"
                className="absolute bottom-[24px] left-1/2 -translate-x-1/2 w-[180px] sm:w-[220px] opacity-100" />              
            </div>
          </div>
        </div>

        {/* Right-side form */}
        <form
          onSubmit={onSubmit}
          className="w-full max-w-xl mx-auto md:mx-0"
        >
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="flex-1">
              <label className="block text-[#EEEEEE] text-sm mb-2">
                Your name
              </label>
              <input
                name="name"
                value={data.name}
                onChange={onChange}
                placeholder="Name"
                className="w-full bg-[#393E46]/80 rounded-xl px-4 py-3 placeholder-gray-400 outline-none"
                required
              />
            </div>
            <div className="flex-1">
              <label className="block text-[#EEEEEE] text-sm mb-2">
                Your email
              </label>
              <input
                name="email"
                value={data.email}
                onChange={onChange}
                type="email"
                placeholder="Email"
                className="w-full bg-[#393E46]/80 rounded-xl px-4 py-3 placeholder-gray-400 outline-none"
                required
              />
            </div>
          </div>
          <div className="mb-6">
            <label className="block text-[#EEEEEE] text-sm mb-2">Your Message</label>
            <textarea
              name="message"
              value={data.message}
              onChange={onChange}
              rows="6"
              placeholder="Message"
              className="w-full bg-[#393E46]/80 rounded-xl px-4 py-3 placeholder-gray-400 outline-none resize-none"
              required />
          </div>
          <button
            type="submit"
            className="bg-[#00ADB5] hover:bg-[#00959c] text-white rounded-full px-8 py-3 inline-flex items-center gap-2">
            Send Message
            <Send size={16} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;

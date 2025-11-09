import React from "react";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Works from "./Works";
import Contact from "./Contact";
import Footer from "./Footer";


const LandingPage = () => {
  return (
    <div className="bg-[#222831] text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Home />
        <About />
        <Works />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;

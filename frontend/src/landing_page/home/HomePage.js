import React from "react";
// import Hero from "./Hero";
import Awards from "./Awards";
import Stats from "./Stats";
import Pricing from "./Pricing";
import Education from "./Education";
import HeroSection from "./HeroSection";

import OpenAccount from "../OpenAccount";
// import Navbar from "../Navbar";
// import Footer from "../Footer";


function HomePage() {
  return (
    <>
      {/* <Navbar /> */}
      <HeroSection />
      <Awards />
      <Stats />
      <Pricing />
      <Education />
      <OpenAccount />
      {/* <Footer /> */}
    </>
  );
}

export default HomePage;
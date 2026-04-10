import React from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Problem from "./Components/Problem";
import Solution from "./Components/Solution";
import Process from "./Components/Process";
import Proof from "./Components/proof";
import Offer from "./Components/Offer";
import Contact from "./Components/Contact"; 
import Footer from "./Components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Process />
      <Proof />
      <Offer />
      <Contact /> 
      <Footer/> 
    </>
  );
}

export default App;
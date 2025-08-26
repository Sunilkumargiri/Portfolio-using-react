import React from "react";
import Navbar from "./sectin/Navbar";
import Hero from "./sectin/Hero";
import About from "./sectin/About";
import Projects from "./sectin/Projects";
import Experiences from "./sectin/Experiences";
import Testimonial from "./sectin/Testimonial";
import Contact from "./sectin/Contact";
import Footer from "./sectin/Footer";







function App() {
  return (
    <div className="container mx-auto max-w-7xl">
      <Navbar />
      <Hero />
      <About/>
      <Projects/>
      <Experiences/>
      <Testimonial/>
      <Contact/>
      <Footer/>
     
    </div>
  );
}

export default App;

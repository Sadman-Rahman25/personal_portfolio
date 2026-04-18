import React from 'react';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import CourseWork from './sections/CourseWork';
import ExtraCarricular from './sections/ExtraCarricular';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
const App = () => {
  return(
    <div className='w-full overflow-x-hidden'>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <CourseWork />
      {/* <Experiences/> */}
      <ExtraCarricular />
      <Contact/>
      <Footer />
    </div>
  );
};

export default App;
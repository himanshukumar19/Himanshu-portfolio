import React from "react";
import SEO from "../Components/Ui/SEO";
import Hero from "../Components/Sections/Hero";
import About from "../Components/Sections/About";
import Projects from "../Components/Sections/Projects";
import Skills from "../Components/Sections/Skills";
import EducationAndAchievements from "../Components/Sections/EducationAndAchievements";
import Contact from "../Components/Sections/Contact";

const Home: React.FC = () => {
  return (
    <>
      <SEO />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <EducationAndAchievements />
      <Contact />
    </>
  );
};

export default Home;

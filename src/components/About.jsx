import { motion } from "framer-motion";
import { useState } from "react";
import AboutSection from "./AboutSection";
import SkillsSection from "./SkillsSection";

const About = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [triggerAnimation, setTriggerAnimation] = useState(false);

  const sections = [
    <AboutSection key="about" />, 
    <SkillsSection key="skills" triggerAnimation={triggerAnimation} />
  ];

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -100 && currentIndex < sections.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setTriggerAnimation((prev) => !prev);
    } else if (info.offset.x > 100 && currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setTriggerAnimation((prev) => !prev);
    }
  };

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center text-white overflow-hidden">
      {/* Wrapper utama */}
      <div className="relative text-center w-full py-24">
        <h1 className="text-7xl tracking-widest">Beyond The Code:</h1>

        {/* Carousel Container */}
        <div className="w-full overflow-hidden mt-10">
        <motion.div
          className="w-full flex"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={handleDragEnd}
        >
          {sections.map((Component, index) => (
            <motion.div
              key={index}
              className="w-full shrink-0 flex justify-center items-center"
              animate={{ x: `-${currentIndex * 100}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {Component}
            </motion.div>
          ))}
        </motion.div>
        </div>

        {/* Dots Indicator */}
        <div className="mt-16 flex justify-center space-x-2">
          {sections.map((_, index) => (
            <div
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                setTriggerAnimation((prev) => !prev);
              }}
              className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
                currentIndex === index ? "bg-white scale-125" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;

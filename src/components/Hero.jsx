import React from "react";
import { Typewriter } from 'react-simple-typewriter';

const Hero = () => {
  return (
    <div className="relative w-full h-screen flex items-center justify-center text-white">
      {/* Container teks */}
      <div className="text-center">
        <h1 className="text-7xl tracking-widest">
            Welcome Aboard!
        </h1>
        <h2 className="text-5xl tracking-wider">
            I'm {' '}
            <span className="text-white">
                <Typewriter
                words={['Ivan Putra Pratama', 'Fullstack Web Developer', 'Machine Learning Engineer', 'iOS Developer']}
                loop={true}
                cursor
                cursorStyle="_"
                typeSpeed={100}
                deleteSpeed={50}
                delaySpeed={1500}
                />
            </span>
        </h2>
      </div>
    </div>
  );
};

export default Hero;

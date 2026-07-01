import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const images = ["/111.png", "/222.png", "/333.png", "/444.png"];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[110vh] flex flex-col lg:flex-row items-center overflow-hidden bg-[#FDFBF7]">
      
      {/* Left Side: Modern Sans-Serif Text */}
      <div className="w-full lg:w-1/2 px-6 lg:px-24 z-10 mt-10 lg:mt-0 flex flex-col justify-center">
        {/* Modern, bold sans-serif heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-[#3E2723] mb-6 uppercase tracking-tighter leading-none">
          FAIQ AHSAN
        </h1>
        {/* Hire Me Button - Back to original style, positioned below text */}
        <div>
          <div>
            <p className="text-[#4E342E] text-sm md:text-base font-medium uppercase tracking-wide mb-4 justify-start leading-relaxed text-justify">
              HI. I AM A COMPUTER SCIENCE STUDENT AT FAST NUCES LAHORE. I AM CURRENTLY OPEN TO NEW OPPORTUNITIES AND PROJECTS. FEEL FREE IN REACHING OUT TO ME VIA EMAIL OR CHECK OUT MY WORK.
            </p>
          </div>
          <a 
            href="#contact" 
            className="inline-block bg-[#4E342E] text-white px-8 py-3 rounded-full hover:bg-[#3E2723] transition font-bold uppercase tracking-wider text-sm cursor-pointer shadow-lg"
          >
            Hire Me
          </a>
        </div>
      </div>

      {/* Right Side: Image */}
      <div className="w-full lg:w-1/2 h-[50vh] lg:h-full relative mt-8 lg:mt-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={images[index]}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
            style={{ clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)" }}
          >
            <img 
              src={images[index]} 
              alt="Faiq Ahsan" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-[#3E2723] mix-blend-multiply opacity-15"></div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
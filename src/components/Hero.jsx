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
    <section className="relative w-full min-h-screen flex flex-col lg:flex-row items-center overflow-hidden bg-[#FDFBF7]">
      
      {/* Left Side: Modern Sans-Serif Text */}
      <div className="w-full lg:w-1/2 px-6 md:px-12 lg:px-24 z-10 py-16 flex flex-col justify-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-[#3E2723] mb-6 uppercase tracking-tighter leading-none">
          FAIQ AHSAN
        </h1>
        <div>
          <p className="text-[#4E342E] text-sm md:text-base font-medium uppercase tracking-wide mb-8 leading-relaxed max-w-lg">
            HI. I AM A COMPUTER SCIENCE STUDENT AT FAST NUCES LAHORE. I AM CURRENTLY OPEN TO NEW OPPORTUNITIES AND PROJECTS. FEEL FREE IN REACHING OUT TO ME VIA EMAIL OR CHECK OUT MY WORK.
          </p>
          <a 
            href="#contact" 
            className="inline-block bg-[#4E342E] text-white px-8 py-3 rounded-full hover:bg-[#3E2723] transition font-bold uppercase tracking-wider text-sm cursor-pointer shadow-lg"
          >
            Hire Me
          </a>
        </div>
      </div>

      {/* Right Side: Image */}
      <div className="w-full lg:w-1/2 h-[400px] lg:h-screen relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={images[index]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
            className="lg:[clip-path:polygon(15%_0,_100%_0,_100%_100%,_0%_100%)] w-full h-full"
          >
            <img 
              src={images[index]} 
              alt="Faiq Ahsan" 
              className="w-full h-full object-cover object-top lg:object-center"
            />
            <div className="absolute inset-0 bg-[#3E2723] mix-blend-multiply opacity-15"></div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
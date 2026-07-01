import React from 'react';

const NavBar = () => {
  return (
    <nav className="w-full flex flex-col md:flex-row justify-between items-center px-6 py-4 bg-[#FDFBF7] bg-opacity-90 backdrop-blur-sm">
      <div className="font-bold text-[#4a3728]">FAIQ AHSAN</div>
      <div className="flex gap-4 md:gap-8 mt-4 md:mt-0 text-sm md:text-base font-bold text-[#4a3728]">
        <a href="#home" className="hover:text-[#8D6E63]">HOME</a>
        <a href="#projects" className="hover:text-[#8D6E63]">PROJECTS</a>
        <a href="#skills" className="hover:text-[#8D6E63]">SKILLS</a>
        <a href="#about" className="hover:text-[#8D6E63]">ABOUT</a>
      </div>
    </nav>
  );
};

export default NavBar;
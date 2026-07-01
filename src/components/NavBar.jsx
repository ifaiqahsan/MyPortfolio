import React from 'react';

// components/NavBar.jsx
const NavBar = () => {
  return (
    /* No 'fixed' here, the parent in App.jsx handles it */
    <nav className="w-full bg-[#FCF9F6]/80 backdrop-blur-md px-10 py-6 flex justify-between">
      <div className="font-bold text-[#4a3728]">FAIQ AHSAN</div>
      <div className="flex gap-8">
        <a href="#home" className="hover:text-[#8D6E63]">HOME</a>
        <a href="#projects" className="hover:text-[#8D6E63]">PROJECTS</a>
        <a href="#skills" className="hover:text-[#8D6E63]">SKILLS</a>
        <a href="#about" className="hover:text-[#8D6E63]">ABOUT</a>
      </div>
    </nav>
  );
};

export default NavBar;
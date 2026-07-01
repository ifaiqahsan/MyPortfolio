import React from 'react';
import TopBar from './components/TopBar';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#FCF9F6] min-h-screen">
      {/* 1. Container for TopBar and NavBar to sit on top of everything */}
      <div className="fixed top-0 w-full z-50">
        <TopBar />
        <NavBar />
      </div>
      
      {/* 2. Hero now starts at top-0 because we removed pt-24 */}
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <section id="projects"><Projects /></section>
        <section id="skills"><Skills /></section>
        <section id="about"><Contact /><Footer /></section>
      </main>
    </div>
  );
}

export default App;
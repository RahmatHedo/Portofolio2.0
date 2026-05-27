import React, { useState } from 'react';
import { Terminal, Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="sticky top-0 z-50 w-full bg-cyberBg/90 backdrop-blur-md border-b border-cyberBorder">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between relative z-50">
        
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group font-mono text-sm tracking-wider">
          <Terminal className="w-4 h-4 text-neonGreen group-hover:animate-bounce" />
          <span className="text-white group-hover:text-neonGreen transition-colors duration-200 uppercase font-bold">
            RHEDO<span className="text-neonPink">_</span>ALFIKRI
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 font-mono text-xs tracking-widest uppercase">
          <a 
            href="#home" 
            className="text-gray-400 hover:text-neonGreen hover:bg-neonGreen/5 px-3 py-1.5 rounded transition-all duration-200 border border-transparent hover:border-neonGreen/20"
          >
            <span className="text-neonGreen mr-1 font-bold">01.</span>Home
          </a>
          <a 
            href="#projects" 
            className="text-gray-400 hover:text-neonPink hover:bg-neonPink/5 px-3 py-1.5 rounded transition-all duration-200 border border-transparent hover:border-neonPink/20"
          >
            <span className="text-neonPink mr-1 font-bold">02.</span>Projects
          </a>
          <a 
            href="#about" 
            className="text-gray-400 hover:text-neonCyan hover:bg-neonCyan/5 px-3 py-1.5 rounded transition-all duration-200 border border-transparent hover:border-neonCyan/20"
          >
            <span className="text-neonCyan mr-1 font-bold">03.</span>About
          </a>
          <a 
            href="#contact" 
            className="text-gray-400 hover:text-neonGreen hover:bg-neonGreen/5 px-3 py-1.5 rounded transition-all duration-200 border border-transparent hover:border-neonGreen/20"
          >
            <span className="text-neonGreen mr-1 font-bold">04.</span>Contact
          </a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button 
          className="md:hidden text-gray-400 hover:text-neonGreen transition-colors"
          onClick={toggleMenu}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div 
        className={`md:hidden fixed top-0 left-0 w-full h-screen bg-cyberBg/95 backdrop-blur-lg flex flex-col items-center justify-center space-y-8 font-mono text-sm tracking-widest uppercase transition-all duration-300 z-40 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <a 
          href="#home" 
          onClick={toggleMenu}
          className="text-gray-400 hover:text-neonGreen px-4 py-2 border border-transparent hover:border-neonGreen/20 rounded transition-all duration-200"
        >
          <span className="text-neonGreen mr-2 font-bold">01.</span>Home
        </a>
        <a 
          href="#projects" 
          onClick={toggleMenu}
          className="text-gray-400 hover:text-neonPink px-4 py-2 border border-transparent hover:border-neonPink/20 rounded transition-all duration-200"
        >
          <span className="text-neonPink mr-2 font-bold">02.</span>Projects
        </a>
        <a 
          href="#about" 
          onClick={toggleMenu}
          className="text-gray-400 hover:text-neonCyan px-4 py-2 border border-transparent hover:border-neonCyan/20 rounded transition-all duration-200"
        >
          <span className="text-neonCyan mr-2 font-bold">03.</span>About
        </a>
        <a 
          href="#contact" 
          onClick={toggleMenu}
          className="text-gray-400 hover:text-neonGreen px-4 py-2 border border-transparent hover:border-neonGreen/20 rounded transition-all duration-200"
        >
          <span className="text-neonGreen mr-2 font-bold">04.</span>Contact
        </a>
      </div>
    </header>
  );
}

import React from 'react';
import { Terminal } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-cyberBg/80 backdrop-blur-md border-b border-cyberBorder">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group font-mono text-sm tracking-wider">
          <Terminal className="w-4 h-4 text-neonGreen group-hover:animate-bounce" />
          <span className="text-white group-hover:text-neonGreen transition-colors duration-200 uppercase font-bold">
            RHEDO<span className="text-neonPink">_</span>ALFIKRI
          </span>
        </a>

        {/* Navigation */}
        <nav className="flex items-center space-x-6 font-mono text-xs tracking-widest uppercase">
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
      </div>
    </header>
  );
}

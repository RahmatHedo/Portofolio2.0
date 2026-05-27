import React from 'react';
import useTypewriter from '../hooks/useTypewriter';
import Terminal from './Terminal';
import Socials from './Socials';
import { Cpu } from 'lucide-react';

export default function Hero() {
  const titles = ['Fullstack Engineer', 'React Developer', 'Data Enthusiast', 'Software Engineer'];
  const typedTitle = useTypewriter(titles, 100, 50, 2000);

  return (
    <section id="home" className="min-h-[calc(100vh-4rem)] flex items-center py-16 md:py-24 relative overflow-hidden">
      
      {/* Decorative ambient glowing grids */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-neonGreen/10 rounded-full filter blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-neonPink/10 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        
        {/* Left column - Intro Text */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyberBorder/30 border border-cyberBorder/60 rounded-full w-fit">
            <Cpu className="w-4 h-4 text-neonGreen" />
            <span className="text-[10px] font-mono text-cyberMuted uppercase tracking-widest">
              SYSTEM_BOOT_SEQUENCE_OK
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-wide leading-tight text-white">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonGreen to-neonCyan">
                Rahmat Hedo
              </span>
              <br />
              <span className="text-white hover:text-neonPink transition-colors duration-300">
                Alfikri
              </span>
            </h1>

            {/* Typewriter Title */}
            <div className="flex items-center font-mono text-lg md:text-xl text-neonPink min-h-[2rem]">
              <span>&gt; {typedTitle}</span>
              <span className="w-2.5 h-5 bg-neonPink ml-1 animate-blink" />
            </div>
          </div>

          <p className="text-sm md:text-base text-cyberMuted font-mono leading-relaxed max-w-xl">
            Welcome to my digital gateway. I engineer modern, end-to-end web applications with a focus on React architectures, efficient database systems, and secure full-stack networks. Standing on the shoulders of open source giants.
          </p>

          {/* Social media connections */}
          <div className="pt-6 border-t border-cyberBorder flex flex-col gap-4">
            <span className="text-[10px] font-mono text-cyberMuted uppercase tracking-widest">
              Establish connection:
            </span>
            <Socials />
          </div>
        </div>

        {/* Right column - Interactive Terminal */}
        <div className="lg:col-span-5 w-full">
          <div className="relative group">
            {/* Hologram boundary layout */}
            <div className="absolute -inset-1 bg-gradient-to-r from-neonGreen via-neonPink to-neonCyan rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
            <Terminal />
          </div>
        </div>

      </div>
    </section>
  );
}

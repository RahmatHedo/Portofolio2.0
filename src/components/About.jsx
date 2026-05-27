import React from 'react';
import { User, Cpu, Shield, Database, Layout } from 'lucide-react';

const SKILLS = [
  { name: 'React.js', icon: <Layout className="w-4 h-4" /> },
  { name: 'Node.js', icon: <Cpu className="w-4 h-4" /> },
  { name: 'FastAPI', icon: <Cpu className="w-4 h-4" /> },
  { name: 'TypeScript', icon: <Layout className="w-4 h-4" /> },
  { name: 'Python', icon: <Database className="w-4 h-4" /> },
  { name: 'Flutter & Dart', icon: <Layout className="w-4 h-4" /> },
  { name: 'PostgreSQL', icon: <Database className="w-4 h-4" /> },
  { name: 'Git & Docker', icon: <Shield className="w-4 h-4" /> },
];

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-cyberBorder relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neonCyan/10 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 mb-12 relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold uppercase tracking-wider text-neonCyan">
          WHO I AM <br/>
          <span className="text-gray-300">IN THE SPRAWL</span>
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
        
        {/* Left Side: Photo and Contact */}
        <div className="md:col-span-5 lg:col-span-4 flex flex-col space-y-4">
          {/* Photo Placeholder */}
          <div className="border border-cyberBorder bg-cyberCard rounded-md p-2 overflow-hidden relative group">
            <div className="absolute inset-0 scanlines pointer-events-none opacity-50 z-10" />
            {/* GANTI src DI BAWAH INI DENGAN FOTO ANDA */}
            <div className="aspect-[3/4] bg-cyberBg flex items-center justify-center text-cyberMuted font-mono text-xs border border-cyberBorder overflow-hidden">
              <img 
                 src="https://via.placeholder.com/400x500/111116/00ff88?text=PHOTO+PLACEHOLDER" 
                 alt="Rahmat Hedo Alfikri" 
                 className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
          
          {/* Contact Links */}
          <div className="space-y-2 mt-4">
            <div className="flex items-center gap-3 p-3 bg-cyberCard border border-cyberBorder text-gray-400 text-sm font-mono rounded-sm">
              <span className="text-neonCyan">📍</span> South Sumatera, Indonesia
            </div>
            <a href="mailto:rahmathedo@gmail.com" className="flex items-center gap-3 p-3 bg-cyberCard border border-cyberBorder text-gray-400 text-sm font-mono rounded-sm hover:border-neonGreen hover:text-neonGreen transition-colors">
              <span className="text-neonGreen">✉</span> rahmathedo@gmail.com
            </a>
            <a href="https://linkedin.com/in/rahmathedo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-cyberCard border border-cyberBorder text-gray-400 text-sm font-mono rounded-sm hover:border-neonPink hover:text-neonPink transition-colors">
              <span className="text-neonPink">🔗</span> linkedin.com/in/rahmathedo
            </a>
          </div>
        </div>

        {/* Right Side: Bio & Skills Grid */}
        <div className="md:col-span-7 lg:col-span-8 space-y-12">
          
          {/* Name & Title */}
          <div>
            <h3 className="text-3xl lg:text-4xl font-extrabold text-neonGreen uppercase tracking-widest mb-1">
              RAHMAT HEDO ALFIKRI
            </h3>
            <h4 className="text-lg lg:text-xl font-bold text-gray-400 uppercase tracking-widest">
              FULLSTACK ENGINEER & DATA ENTHUSIAST
            </h4>
          </div>

          {/* Bio text */}
          <div className="space-y-4 font-mono text-sm leading-relaxed text-gray-300">
            <p>
              <span className="text-neonGreen">$</span> I am a dedicated and results-oriented <span className="text-neonGreen font-bold">Fullstack Engineer</span> with professional experience and a passionate <span className="text-neonPink font-bold">Data Enthusiast</span>.
            </p>
            <p>
              <span className="text-neonGreen">$</span> My passion lies in engineering solutions in the form of systems that solve real-world problems. I thrive in collaborative environments and am always eager to learn new technologies.
            </p>
            <p>
              <span className="text-neonGreen">$</span> When I'm not coding, I explore data structures, collaborate on innovative projects, and keep up with the latest tech trends in the sprawl.
            </p>
          </div>

          {/* Core Competencies */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Cpu className="w-5 h-5 text-neonGreen" /> CORE COMPETENCIES
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {SKILLS.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 bg-cyberCard border border-cyberBorder text-cyberMuted rounded-sm hover:border-neonGreen hover:text-neonGreen hover:shadow-neon-green transition-all duration-300 cursor-default group"
                >
                  <div className="text-cyberMuted group-hover:text-neonGreen transition-colors duration-300">
                    {skill.icon}
                  </div>
                  <span className="text-xs font-mono font-semibold text-gray-200 group-hover:text-white transition-colors duration-300">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

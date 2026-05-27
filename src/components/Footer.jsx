import React from 'react';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="pt-16 pb-8 border-t border-cyberBorder bg-[#0a0a0f] relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold uppercase tracking-widest text-white flex items-center gap-2">
              <span className="text-neonGreen">{'>_'}</span> RAHMATHEDO.COM
            </h3>
            <p className="text-sm font-mono text-gray-400 leading-relaxed">
              <span className="text-neonGreen">$</span> Standing on the shoulders of giants. Discovering new insights at the intersection of technology and research.
            </p>
            <div className="flex items-center gap-2 text-neonGreen text-xs font-mono font-bold pt-2">
              <span className="w-2 h-2 rounded-full bg-neonGreen animate-pulse" />
              SYSTEM ONLINE
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="text-neonGreen font-bold font-mono uppercase tracking-widest mb-6">NAVIGATE</h4>
            <ul className="space-y-3 font-mono text-sm text-gray-400">
              <li><a href="#hero" className="hover:text-neonGreen transition-colors">{'>'} Home</a></li>
              <li><a href="#projects" className="hover:text-neonGreen transition-colors">{'>'} Projects</a></li>
              <li><a href="#about" className="hover:text-neonGreen transition-colors">{'>'} About</a></li>
              <li><a href="#contact" className="hover:text-neonGreen transition-colors">{'>'} Contact</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-neonCyan font-bold font-mono uppercase tracking-widest mb-6">RESOURCES</h4>
            <ul className="space-y-3 font-mono text-sm text-gray-400">
              <li><a href="https://github.com/rahmathedo" target="_blank" rel="noopener noreferrer" className="hover:text-neonCyan transition-colors flex items-center gap-2">{'>'} Repository <span className="text-[10px]">↗</span></a></li>
              <li><a href="#" className="hover:text-neonCyan transition-colors flex items-center gap-2">{'>'} Documentation <span className="text-[10px]">↗</span></a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-neonPink font-bold font-mono uppercase tracking-widest mb-6">CONNECT</h4>
            <div className="flex gap-3">
              <a href="https://github.com/rahmathedo" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-sm bg-cyberCard border border-cyberBorder flex items-center justify-center text-gray-400 hover:text-neonPink hover:border-neonPink transition-all">
                <GithubIcon className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com/in/rahmat-hedo-alfikri" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-sm bg-cyberCard border border-cyberBorder flex items-center justify-center text-gray-400 hover:text-neonPink hover:border-neonPink transition-all">
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a href="https://instagram.com/rhmtdho_" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-sm bg-cyberCard border border-cyberBorder flex items-center justify-center text-gray-400 hover:text-neonPink hover:border-neonPink transition-all">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href="mailto:hedorahmat@gmail.com" className="w-10 h-10 rounded-sm bg-cyberCard border border-cyberBorder flex items-center justify-center text-gray-400 hover:text-neonPink hover:border-neonPink transition-all">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cyberBorder flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] text-cyberMuted">
          <div className="flex items-center gap-2">
            <span className="text-neonGreen">{'<'}</span>
            © {currentYear} rahmathedo.my.id | All rights reserved 
            <span className="text-neonGreen">{'/>'}</span>
          </div>
          <div className="flex gap-4 uppercase tracking-widest">
            <span><span className="text-neonCyan">Protocol:</span> HTTPS</span>
            <span><span className="text-neonPink">Build:</span> v1.0.0</span>
            <span className="flex items-center gap-1"><span className="text-neonGreen">Status:</span> <span className="w-1.5 h-1.5 rounded-full bg-neonGreen animate-pulse"/> Active</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

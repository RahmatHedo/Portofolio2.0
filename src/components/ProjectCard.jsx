import React, { useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectCard({ number, title, description, tags, githubUrl, liveUrl, imageUrl }) {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // mouse x within card
    const y = e.clientY - rect.top;  // mouse y within card

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation angle (max 15 degrees)
    const rotateX = ((centerY - y) / centerY) * 15;
    const rotateY = ((x - centerX) / centerX) * 15;

    setTransformStyle(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`
    );
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ 
        transform: transformStyle,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.1s ease-out, box-shadow 0.3s ease'
      }}
      className="relative flex flex-col bg-cyberCard border border-cyberBorder rounded-lg overflow-hidden group hover:border-neonGreen hover:shadow-neon-green"
    >
      {/* Decorative top header line */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-cyberBorder bg-black/40">
        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
        <span className="text-[10px] font-mono text-cyberMuted ml-auto uppercase tracking-wider">
          PROJECT_0{number}
        </span>
      </div>

      {/* Floating Card Number Badge */}
      <div className="absolute top-8 left-4 w-9 h-9 border border-cyberBorder bg-black text-neonGreen font-mono font-bold text-sm flex items-center justify-center rounded-sm z-10">
        0{number}
      </div>

      {/* Card Content */}
      <div className="flex-grow flex flex-col relative" style={{ transform: 'translateZ(30px)' }}>
        
        {/* Image Placeholder */}
        <div className="relative h-48 w-full border-b border-cyberBorder overflow-hidden bg-cyberBg">
          <img 
            src={imageUrl || `https://via.placeholder.com/600x400/111116/00ff88?text=PROJECT+0${number}+IMAGE`}
            alt={title}
            className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cyberCard via-transparent to-transparent opacity-80" />
        </div>

        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-bold uppercase tracking-wide text-white group-hover:text-neonGreen transition-colors duration-300 mb-2 mt-4">
            {title}
          </h3>
          
          <p className="text-sm text-cyberMuted font-mono leading-relaxed mb-6 flex-grow">
            {description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag, index) => (
            <span 
              key={index} 
              className="text-[10px] font-mono font-semibold px-2 py-0.5 border border-neonPink/20 bg-neonPink/5 text-neonPink uppercase tracking-widest rounded-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons: Live and Github */}
        <div className="flex gap-3">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2 bg-black border border-cyberBorder text-white font-mono text-xs uppercase tracking-wider rounded-sm hover:border-neonGreen hover:text-neonGreen transition-all duration-300 hover:shadow-neon-green"
            >
              <GithubIcon className="w-4 h-4" />
              Source Code
            </a>
          )}
          
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2 bg-black border border-cyberBorder text-white font-mono text-xs uppercase tracking-wider rounded-sm hover:border-neonPink hover:text-neonPink transition-all duration-300 hover:shadow-neon-pink"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
      
      {/* Laser corners effect */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-neonGreen opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-neonGreen opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-neonGreen opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-neonGreen opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}

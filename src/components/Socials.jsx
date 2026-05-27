import React from 'react';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';

export default function Socials() {
  const socials = [
    {
      name: 'GitHub',
      url: 'https://github.com/rahmathedo', // placeholder
      icon: <GithubIcon className="w-5 h-5" />,
      hoverColor: 'hover:text-white hover:border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.4)]',
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/rahmat-hedo-alfikri', // placeholder
      icon: <LinkedinIcon className="w-5 h-5" />,
      hoverColor: 'hover:text-neonCyan hover:border-neonCyan hover:shadow-[0_0_15px_rgba(0,212,255,0.4)]',
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/rahmathedo', // placeholder
      icon: <InstagramIcon className="w-5 h-5" />,
      hoverColor: 'hover:text-neonPink hover:border-neonPink hover:shadow-[0_0_15px_rgba(255,0,255,0.4)]',
    },
    {
      name: 'Email',
      url: 'mailto:rahmathedo@gmail.com', // placeholder
      icon: <Mail className="w-5 h-5" />,
      hoverColor: 'hover:text-neonGreen hover:border-neonGreen hover:shadow-[0_0_15px_rgba(0,255,136,0.4)]',
    },
  ];

  return (
    <div className="flex gap-4 flex-wrap">
      {socials.map((social, index) => (
        <a
          key={index}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          title={social.name}
          className={`flex items-center justify-center p-3 bg-black border border-cyberBorder text-cyberMuted transition-all duration-300 rounded-md ${social.hoverColor}`}
        >
          {social.icon}
        </a>
      ))}
    </div>
  );
}

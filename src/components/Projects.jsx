import React from 'react';
import ProjectCard from './ProjectCard';
import { Code2 } from 'lucide-react';

const PROJECT_TEMPLATES = [
  {
    number: 1,
    title: 'SUTRA',
    description: 'Sistem Informasi untuk sertifikasi panen dan manajemen hasil panen yang memastikan kualitas dan proses pelacakan dari kebun hingga ke tangan konsumen secara akurat dan real-time.',
    tags: ['React.js', 'Node.js', 'PostgreSQL', 'Tailwind', 'Express Js'],
    githubUrl: 'https://github.com/RahmatHedo/sutra-PPLBO',
    liveUrl: 'https://sistem-manajemen-agraria.vercel.app/login',
    imageUrl: '/sutra.png',
  },
  {
    number: 2,
    title: 'Veranda Reality',
    description: 'Perusahaan properti yang berfokus pada penjualan hunian premium. Menyediakan platform eksklusif untuk membantu klien menemukan properti idaman dan investasi masa depan yang menguntungkan.',
    tags: ['React.js', 'PostgreSQL', 'Prisma', 'QR Code'],
    githubUrl: 'https://github.com/RahmatHedo/Veranda-reality',
    liveUrl: 'https://veranda-reality.vercel.app/',
    imageUrl: '/tes2.png',
  },
  {
    number: 3,
    title: 'Hair Connect (On Progress)',
    description: 'Sistem reservasi dan antrian barber pintar. Membantu pelanggan dalam memesan jadwal dan barber dalam mengatur antrian untuk efisiensi layanan secara optimal.',
    tags: ['React Native', 'PostgreSQL', 'Express.js', 'Redis', 'Midtrans', 'Qr Code'],
    githubUrl: 'https://github.com/RahmatHedo/Hair-Connect',
    liveUrl: '#',
    imageUrl: '/tes3.png',
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-cyberBorder relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-neonPink/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-neonCyan/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <Code2 className="w-5 h-5 text-neonPink" />
            <span className="text-[10px] font-mono text-neonPink uppercase tracking-widest">[ Featured_Creations ]</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold uppercase tracking-wider text-white">
            ARCHIVE <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonPink to-neonCyan">PROJECTS</span>
          </h2>
          <p className="mt-3 text-sm text-cyberMuted font-mono max-w-2xl leading-relaxed">
            A curated list of applications showcasing software architecture, security, and full-stack solutions. Move your cursor over the cards to interact with the 3D grid alignment.
          </p>
        </div>

        {/* 3D Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECT_TEMPLATES.map((project) => (
            <ProjectCard
              key={project.number}
              number={project.number}
              title={project.title}
              description={project.description}
              tags={project.tags}
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
              imageUrl={project.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

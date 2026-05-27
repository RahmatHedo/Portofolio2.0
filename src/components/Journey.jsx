import React from 'react';
import { Briefcase, Code2 } from 'lucide-react';

const JOURNEY_DATA = [
  {
    id: 1,
    role: "Member Backend Development",
    organization: "GDG on Campus Universitas Sriwijaya",
    date: "Jan 2026 - Present",
    description: "Berkontribusi aktif dalam perancangan dan pengembangan infrastruktur backend. Terlibat langsung dalam implementasi 3 proyek utama serta memimpin proses redesain sistem untuk 2 website guna mengoptimalkan skalabilitas dan performa keseluruhan.",
    icon: <Code2 className="w-5 h-5 text-neonCyan" />
  },
  {
    id: 2,
    role: "Staff Dinas Human Recruitment",
    organization: "HMIF Universitas Sriwijaya",
    date: "Jan 2025 - Jan 2026",
    description: "Bertanggung jawab dalam proses rekrutmen dan pengembangan kapabilitas sumber daya manusia mahasiswa. Mengelola dan memonitor berbagai program seleksi, orientasi, serta pembinaan anggota himpunan untuk membangun lingkungan kerja kolaboratif.",
    icon: <Briefcase className="w-5 h-5 text-neonGreen" />
  }
];

export default function Journey() {
  return (
    <section id="journey" className="py-20 bg-black/40 relative">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-white">
          <span className="text-neonPink">{'<'}</span>
          Professional_Journey 
          <span className="text-neonPink">{'>'}</span>
        </h2>

        <div className="relative border-l-2 border-cyberMuted/30 ml-4 md:ml-6 space-y-12">
          {JOURNEY_DATA.map((item) => (
            <div key={item.id} className="relative pl-8 md:pl-12 group">
              {/* Timeline dot/icon */}
              <div className="absolute -left-[21px] top-1 bg-cyberBg border-2 border-neonPink w-10 h-10 rounded-full flex items-center justify-center group-hover:border-neonCyan transition-colors duration-300 shadow-[0_0_10px_rgba(255,0,255,0.4)] group-hover:shadow-[0_0_15px_rgba(0,212,255,0.6)]">
                {item.icon}
              </div>

              {/* Content Card */}
              <div className="bg-cyberBg/60 border border-cyberBorder p-6 rounded-lg backdrop-blur-sm hover:-translate-y-1 hover:border-neonPink transition-all duration-300">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-neonPink group-hover:text-neonCyan transition-colors">
                      {item.role}
                    </h3>
                    <p className="text-cyberMuted font-medium text-sm mt-1">
                      {item.organization}
                    </p>
                  </div>
                  <span className="inline-block px-3 py-1 bg-neonGreen/10 border border-neonGreen/30 text-neonGreen text-xs rounded-full whitespace-nowrap">
                    {item.date}
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

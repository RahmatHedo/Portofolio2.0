import React, { useState } from 'react';
import { Mail, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:hedorahmat@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)}`;
    window.location.href = mailtoLink;
  };
  return (
    <section id="contact" className="py-24 border-t border-cyberBorder relative overflow-hidden bg-cyberBg">
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-neonGreen/10 rounded-full filter blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold uppercase tracking-widest text-neonGreen mb-4 drop-shadow-[0_0_15px_rgba(0,255,136,0.3)]">
            INITIATE<br/>
            COMMUNICATION
          </h2>
          <p className="text-cyberMuted font-mono text-sm max-w-2xl mx-auto leading-relaxed">
            I'm always excited to discuss new projects, creative ideas, or opportunities to collaborate. Drop me a message and let's build something extraordinary together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side: Form */}
          <div className="lg:col-span-7 bg-black/60 border-l-2 border-b-2 border-neonGreen p-6 sm:p-8 rounded-tr-lg relative">
            {/* Terminal decoration */}
            <div className="flex items-center gap-2 mb-8 pb-4 border-b border-cyberBorder">
              <span className="text-neonGreen font-bold">{'>_'}</span>
              <span className="text-xs font-mono text-cyberMuted uppercase tracking-widest">MESSAGE_PROTOCOL.INIT()</span>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-neonGreen font-bold flex gap-2">
                    <span>$</span> USER_NAME
                  </label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter your identifier..." 
                    className="w-full bg-cyberCard border border-cyberBorder text-white px-4 py-3 rounded-sm focus:outline-none focus:border-neonGreen focus:shadow-[0_0_10px_rgba(0,255,136,0.2)] transition-all font-mono text-sm placeholder-cyberMuted/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-neonGreen font-bold flex gap-2">
                    <span>$</span> EMAIL_ADDR
                  </label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="your.email@domain.net" 
                    className="w-full bg-cyberCard border border-cyberBorder text-white px-4 py-3 rounded-sm focus:outline-none focus:border-neonGreen focus:shadow-[0_0_10px_rgba(0,255,136,0.2)] transition-all font-mono text-sm placeholder-cyberMuted/50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-neonGreen font-bold flex gap-2">
                  <span>$</span> SUBJECT_LINE
                </label>
                <input 
                  type="text" 
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  placeholder="Message topic..." 
                  className="w-full bg-cyberCard border border-cyberBorder text-white px-4 py-3 rounded-sm focus:outline-none focus:border-neonGreen focus:shadow-[0_0_10px_rgba(0,255,136,0.2)] transition-all font-mono text-sm placeholder-cyberMuted/50"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-neonGreen font-bold flex gap-2">
                  <span>$</span> MESSAGE_BODY
                </label>
                <textarea 
                  rows="5"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Enter your transmission..." 
                  className="w-full bg-cyberCard border border-cyberBorder text-white px-4 py-3 rounded-sm focus:outline-none focus:border-neonGreen focus:shadow-[0_0_10px_rgba(0,255,136,0.2)] transition-all font-mono text-sm placeholder-cyberMuted/50 resize-none"
                ></textarea>
              </div>

              <button 
                type="button" 
                onClick={handleSubmit}
                className="inline-flex items-center justify-center gap-2 bg-neonGreen text-black font-bold font-mono text-sm px-6 py-3 rounded-sm hover:bg-white transition-all shadow-[0_0_15px_rgba(0,255,136,0.4)]"
              >
                <Send className="w-4 h-4" />
                TRANSMIT MESSAGE
              </button>
            </form>
            
            {/* Dotted border effect on right edge */}
            <div className="absolute right-0 top-0 h-full w-px" style={{ borderRight: '1px dashed #00ff88' }} />
          </div>

          {/* Right Side: Quick Contact */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-bold uppercase text-neonGreen tracking-wider mb-8">
              QUICK CONTACT
            </h3>

            <div className="flex items-start gap-4 p-5 bg-cyberCard/50 border border-cyberBorder rounded-sm">
              <Mail className="w-5 h-5 text-neonGreen mt-0.5" />
              <div>
                <h4 className="text-xs font-mono font-bold text-neonGreen mb-1">EMAIL</h4>
                <p className="text-sm text-gray-300">hedorahmat@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 bg-cyberCard/50 border border-cyberBorder rounded-sm">
              <MapPin className="w-5 h-5 text-neonCyan mt-0.5" />
              <div>
                <h4 className="text-xs font-mono font-bold text-neonCyan mb-1">LOCATION</h4>
                <p className="text-sm text-gray-300">South Sumatera, Indonesia</p>
                <p className="text-xs text-cyberMuted mt-1">Remote work: Global</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 bg-cyberCard/50 border border-cyberBorder rounded-sm">
              <Clock className="w-5 h-5 text-neonGreen mt-0.5" />
              <div>
                <h4 className="text-xs font-mono font-bold text-neonGreen mb-1">AVAILABILITY</h4>
                <p className="text-sm text-gray-300">Open for opportunities</p>
              </div>
            </div>

            <div className="p-4 bg-neonGreen/10 border border-neonGreen/20 rounded-sm mt-8 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-neonGreen animate-pulse" />
              <span className="text-xs font-mono text-neonGreen font-bold">EXPECTED RESPONSE TIME: 24-48 HOURS</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

import React, { useState, useEffect, useRef } from 'react';

const BOOT_LOGS = [
  'INITIALIZING SYS_CORE_v1.0.8...',
  'CONNECTING TO SECURE SOCKET IP: 192.168.42.254...',
  'ESTABLISHING ENCRYPTED TUNNEL (AES-256)...',
  'RETRIEVING PROFILE: "RAHMAT HEDO ALFIKRI"...',
  'LOADING CORE ARCHITECTURE: [React, Node.js, Python, PostgreSQL]...',
  'LOAD SUCCESSFUL. WELCOME TO THE DIGITAL SPRAWL.',
  'Type "help" for available commands.'
];

export default function Terminal() {
  const [logs, setLogs] = useState([]);
  const [inputVal, setInputVal] = useState('');
  const [isBooting, setIsBooting] = useState(true);
  const terminalContentRef = useRef(null);

  useEffect(() => {
    // Simulate system boot-up logs
    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < BOOT_LOGS.length) {
        setLogs((prev) => [...prev, { text: BOOT_LOGS[currentLogIndex], type: 'info' }]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setIsBooting(false);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Scroll to the bottom when logs change
    if (terminalContentRef.current) {
      terminalContentRef.current.scrollTop = terminalContentRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCommand = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const cmd = inputVal.trim().toLowerCase();
    const newLogs = [...logs, { text: `$ ${inputVal}`, type: 'input' }];

    switch (cmd) {
      case 'help':
        newLogs.push({ text: 'Available commands:', type: 'info' });
        newLogs.push({ text: '  about    - Details about Rahmat Hedo Alfikri', type: 'info' });
        newLogs.push({ text: '  skills   - List technical competencies', type: 'info' });
        newLogs.push({ text: '  projects - List featured creations', type: 'info' });
        newLogs.push({ text: '  clear    - Clear terminal logs', type: 'info' });
        break;
      case 'about':
        newLogs.push({ 
          text: 'NAME: Rahmat Hedo Alfikri\nROLE: Fullstack Engineer & Software Developer\nBIO: Focused on building scalable, efficient web apps and analyzing data workflows. Passionate about React, data structures, and system architectures.', 
          type: 'info' 
        });
        break;
      case 'skills':
        newLogs.push({ 
          text: 'LANGUAGES: JavaScript, TypeScript, Python, SQL, Dart\nFRONTEND: React.js, Tailwind CSS, Next.js, Flutter\nBACKEND: Node.js, Express, FastAPI, PostgreSQL\nTOOLS: Git, Docker, Vite, VS Code', 
          type: 'info' 
        });
        break;
      case 'projects':
        newLogs.push({ 
          text: '1. SUTRA - Sistem Informasi dan Manajemen Agraria\n2. Veranda Reality - Perusahaan Penjualan Properti Eksklusif\n3. Hair Connect (On Progress) - Sistem Reservasi Barber', 
          type: 'info' 
        });
        break;
      case 'clear':
        setLogs([]);
        setInputVal('');
        return;
      default:
        newLogs.push({ text: `bash: command not found: ${cmd}. Type "help" for a list of command sequences.`, type: 'error' });
    }

    setLogs(newLogs);
    setInputVal('');
  };

  return (
    <div className="terminal-window w-full rounded-lg overflow-hidden border border-cyberBorder shadow-2xl">
      {/* Terminal Title Bar */}
      <div className="terminal-header px-4 py-2 flex items-center justify-between">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <span className="text-[10px] font-mono text-cyberMuted uppercase tracking-widest">
          bash@rahmathedo: ~
        </span>
        <div className="w-12" /> {/* Spacer */}
      </div>

      {/* Terminal Content Screen */}
      <div 
        ref={terminalContentRef}
        className="p-4 h-64 overflow-y-auto font-mono text-xs flex flex-col gap-2 bg-black/90 scrollbar-thin"
      >
        {logs.map((log, idx) => (
          <div 
            key={idx} 
            className={`whitespace-pre-wrap leading-relaxed ${
              log.type === 'error' ? 'text-red-400' :
              log.type === 'input' ? 'text-neonCyan' :
              log.type === 'info' ? 'text-neonGreen' : 'text-gray-300'
            }`}
          >
            {log.text}
          </div>
        ))}
        {isBooting && (
          <div className="flex items-center gap-2 text-neonGreen/80 mt-1">
            <span className="w-2.5 h-2.5 border-2 border-t-transparent border-neonGreen animate-spin rounded-full" />
            <span className="animate-pulse">Accessing Core Database...</span>
          </div>
        )}

        {/* User Input Line */}
        {!isBooting && (
          <form onSubmit={handleCommand} className="flex items-center gap-1 text-neonCyan mt-1">
            <span>$</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="bg-transparent border-none outline-none flex-grow text-white font-mono placeholder-cyberMuted/40"
              placeholder="type commands here..."
              autoFocus
            />
          </form>
        )}
      </div>
    </div>
  );
}

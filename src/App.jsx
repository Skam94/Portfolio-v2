import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Github, ExternalLink, User, Code, Shield, Cpu, Command } from 'lucide-react';

const App = () => {
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'INITIALIZING SECURE CONNECTION...' },
    { type: 'system', text: 'ACCESS GRANTED. WELCOME, OPERATOR.' },
    { type: 'info', text: 'Tapez "help" pour voir les commandes disponibles.' }
  ]);
  const [activeTab, setActiveTab] = useState('terminal');
  const terminalEndRef = useRef(null);
  const canvasRef = useRef(null);

  // --- Matrix Rain Effect ---
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()*&^%";
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = new Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#0f0';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = characters.charAt(Math.floor(Math.random() * characters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  // --- Terminal Logic ---
  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [history]);

  const projects = [
    {
      id: 1,
      title: "Low-level Software Engineering",
      desc: "Optimise le code au plus près du matériel pour une performance maximale.",
      tech: ["Python", "Pyinstaller", "Ytb-dlp"],
      link: "https://github.com/Skam94/Youtube-MP4"
    },
    {
      id: 2,
      title: "Game Engine Engineer",
      desc: "Développe l'architecture technique et les systèmes vitaux d'un moteur de jeu",
      tech: ["Python", "Pygame", "Linux"],
      link: "https://github.com/Skam94/snake_neon"
    },
    {
      id: 3,
      title: "Fullstack Developer",
      desc: "Conçoit l'interface et l'architecture serveur pour des solutions web complètes.",
      tech: ["Node.js", "Tailwindcss", "React"],
      link: "https://github.com/votre-user/project3"
    }
  ];

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = command.toLowerCase().trim();
      let newHistory = [...history, { type: 'input', text: `> ${command}` }];

      switch (cmd) {
        case 'help':
          newHistory.push({ type: 'info', text: 'Commandes disponibles: help, about, projects, clear, contact' });
          break;
        case 'about':
          newHistory.push({ type: 'info', text: 'Nom: [REDACTED] | Rôle: Développeur Fullstack / Expert Sécurité.' });
          newHistory.push({ type: 'info', text: 'Spécialisation: Node.js, React, Cybersécurité, DevOps.' });
          break;
        case 'projects':
          newHistory.push({ type: 'info', text: 'Chargement de la base de données de projets...' });
          setActiveTab('projects');
          break;
        case 'clear':
          newHistory = [];
          break;
        case 'contact':
          newHistory.push({ type: 'info', text: 'Email: verlan.conatct@gmail.com | GitHub: @Skam94' });
          break;
        default:
          newHistory.push({ type: 'error', text: `Erreur: Commande "${command}" inconnue.` });
      }

      setHistory(newHistory);
      setCommand('');
    }
  };

  return (
    <div className="min-h-screen bg-black text-green-500 font-mono relative overflow-hidden flex flex-col">
      {/* Background Matrix */}
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none" />
      
      {/* Scanline Effect */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-50 opacity-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />

      {/* Header */}
      <header className="border-b border-green-900 bg-black/80 backdrop-blur-md p-4 z-10 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 animate-pulse" />
          <h1 className="text-xl font-bold tracking-tighter">SECURE_PORTFOLIO_V4.0</h1>
        </div>
        <nav className="flex gap-6 text-sm uppercase">
          <button 
            onClick={() => setActiveTab('terminal')} 
            className={`flex items-center gap-2 hover:text-green-400 transition-colors ${activeTab === 'terminal' ? 'text-green-300' : ''}`}
          >
            <Terminal size={16} /> Console
          </button>
          <button 
            onClick={() => setActiveTab('projects')} 
            className={`flex items-center gap-2 hover:text-green-400 transition-colors ${activeTab === 'projects' ? 'text-green-300' : ''}`}
          >
            <Code size={16} /> Projets
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto p-4 md:p-8 z-10 overflow-y-auto">
        {activeTab === 'terminal' ? (
          <div className="bg-black/80 border border-green-900 rounded-lg p-6 h-[70vh] flex flex-col shadow-[0_0_20px_rgba(0,255,0,0.1)]">
            <div className="flex-1 overflow-y-auto mb-4 custom-scrollbar">
              {history.map((entry, idx) => (
                <div key={idx} className={`mb-1 ${
                  entry.type === 'error' ? 'text-red-500' : 
                  entry.type === 'system' ? 'text-blue-400 text-xs' : 
                  entry.type === 'input' ? 'text-white' : 'text-green-500'
                }`}>
                  {entry.text}
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>
            <div className="flex items-center gap-2 border-t border-green-900 pt-4">
              <span className="animate-pulse">_</span>
              <input
                autoFocus
                type="text"
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                onKeyDown={handleCommand}
                placeholder="Entrez une commande..."
                className="bg-transparent border-none outline-none flex-1 text-green-400 placeholder:text-green-900"
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {projects.map((p) => (
              <div key={p.id} className="group relative bg-black border border-green-900 p-6 rounded-lg hover:border-green-400 transition-all hover:shadow-[0_0_25px_rgba(0,255,0,0.15)] overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
                  <Github size={20} />
                </div>
                <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                  <Cpu className="w-5 h-5" /> {p.title}
                </h3>
                <p className="text-sm text-green-700 mb-4 group-hover:text-green-400 transition-colors">
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tech.map(t => (
                    <span key={t} className="text-[10px] px-2 py-1 border border-green-900 rounded bg-green-950/30">
                      {t}
                    </span>
                  ))}
                </div>
                <a 
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs border border-green-500 px-4 py-2 hover:bg-green-500 hover:text-black transition-all"
                >
                  LINK_REPOS <ExternalLink size={14} />
                </a>
              </div>
            ))}
            <div 
              onClick={() => setActiveTab('terminal')}
              className="border border-dashed border-green-900 rounded-lg flex flex-col items-center justify-center p-6 cursor-pointer hover:bg-green-950/20 transition-all text-green-900 hover:text-green-500"
            >
              <Command className="w-12 h-12 mb-2" />
              <p>RETOUR_CONSOLE</p>
            </div>
          </div>
        )}
      </main>

      {/* Footer Info */}
      <footer className="p-4 text-[10px] flex justify-between items-center opacity-50 z-10 border-t border-green-950">
        <div>SYS_STATUS: OPTIMAL | ENCRYPTION: AES-256</div>
        <div>IP_ADDRESS: 127.0.0.1 | LOCATION: [HIDDEN]</div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #063c06; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #00ff00; }
        @keyframes scanline {
          0% { transform: translateY(0); }
          100% { transform: translateY(100vh); }
        }
      `}} />
    </div>
  );
};

export default App;
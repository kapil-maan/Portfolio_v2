import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaStar } from 'react-icons/fa';

const ProjectImage = ({ images, title }) => {
  const [currentImage, setCurrentImage] = useState(0);

  React.useEffect(() => {
    if (!images || images.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images]);

  if (!images || images.length === 0) return null;

  return (
    <div className="relative mb-6 overflow-hidden rounded-xl aspect-video border border-slate-700/50 group-hover:border-cyan-500/30 transition-colors bg-slate-900/60">
      {images.map((img, idx) => (
        <img
          key={idx}
          src={img}
          alt={`${title} - ${idx + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transform scale-105 group-hover:scale-110 transition-all duration-1000 ${
            idx === currentImage ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
      
      {/* Slider Indicators */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
          {images.map((_, idx) => (
            <div
              key={idx}
              className={`h-1 rounded-full transition-all duration-300 ${
                idx === currentImage ? 'w-4 bg-cyan-400' : 'w-1.5 bg-white/30'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const projectsData = [
  // --- TOP 6 FLAGSHIPS ---
  {
    title: 'KYR: Know Your Rights',
    category: 'ai',
    isTopHighlight: true,
    period: 'Oct 2025 - Dec 2025',
    description: [
      'Engineered an AI-powered legal awareness platform serving 1,000+ simulated user queries, leveraging trained LLMs to simplify Indian judicial legal information.',
      'Developed interactive learning environments with 50+ legal dictionary definitions and gamified modules, boosting user engagement by 40%.',
      'Designed responsive frontend architecture using React, Vite, and Tailwind CSS with sub-second page transitions.',
      'Optimized deployment on Vercel ensuring high availability and seamless API communication.'
    ],
    tech: ['React 19', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Wit.ai / LLM'],
    github: 'https://github.com/kapil-maan/KYR-know_your_rights',
    live: 'https://kyr-frontend.vercel.app/',
    gradient: 'from-cyan-500 to-blue-500',
    images: ['/kyr2.png', '/kyr1.png', '/kyr3.png']
  },
  {
    title: 'LaptopCtrl',
    category: 'systems',
    isTopHighlight: true,
    period: 'Feb 2026 - May 2026',
    description: [
      'Built a cross-platform remote laptop control system using WebSockets and FastAPI, achieving sub-100ms latency for real-time cursor navigation and screen mirroring.',
      'Integrated 6+ advanced OS automation modules, including remote terminal execution, power management, media controls, and sensor-driven navigation.',
      'Engineered native Android client in Kotlin with background service worker architecture for continuous connectivity.',
      'Implemented secure bi-directional WebSocket handshake with packet validation and auto-reconnect logic.'
    ],
    tech: ['Kotlin', 'Android SDK', 'Python', 'FastAPI', 'WebSockets', 'REST APIs', 'OS Automation'],
    github: 'https://github.com/kapil-maan/laptopController',
    live: 'https://github.com/kapil-maan/laptopController',
    gradient: 'from-indigo-500 to-purple-500',
    images: ['/laptopCtrl.png', '/lap1.png', '/lap2.png']
  },
  {
    title: 'FitTrack Pro',
    category: 'fullstack',
    isTopHighlight: true,
    period: 'Jan 2026 - Feb 2026',
    description: [
      'Ported a legacy platform to a modern MERN stack across 22 RESTful endpoints, preserving 15+ features and improving query execution speed by 35%.',
      'Implemented MongoDB aggregation pipelines for atomic membership renewals, JWT auth, and RBAC (admin/member), validated by 47 integration tests using Supertest.',
      'Built real-time check-in and class scheduling dashboard with weekly calendar view and trainer management.',
      'Optimized state management using Redux Toolkit and RTK Query for caching and rapid data re-validation.'
    ],
    tech: ['React 19', 'Vite', 'Node.js', 'Express 5', 'MongoDB', 'Redux Toolkit', 'RTK Query', 'Supertest'],
    github: 'https://github.com/kapil-maan/FitTrack-fitness-gym-management-system',
    live: 'https://github.com/kapil-maan/FitTrack-fitness-gym-management-system',
    gradient: 'from-emerald-500 to-teal-500',
    images: ['/fitTrack.png']
  },
  {
    title: 'NomadIQ',
    category: 'mobile',
    isTopHighlight: true,
    period: 'May 2026 - Jul 2026',
    description: [
      'Recruiter-quality React Native travel assistant built with clean architecture, offline-first state synchronization, and custom Material Design 3 guidelines.',
      'Simulated AI itinerary engine dynamically generating multi-day travel schedules tailored to Adventure, Family, Solo, or Luxury styles.',
      'Implemented offline currency conversion across 7 major global currencies and local destination weather simulator.',
      'Reduced code duplication by 35% through modular, reusable component hierarchy and Redux Toolkit state slices.'
    ],
    tech: ['React Native', 'TypeScript', 'Redux Toolkit', 'AsyncStorage', 'Gemini API', 'Material 3'],
    github: 'https://github.com/kapil-maan/NomadIQ',
    live: 'https://github.com/kapil-maan/NomadIQ',
    gradient: 'from-pink-500 to-rose-500',
    images: ['/nomadIQ.png']
  },
  {
    title: 'Vyom Browser',
    category: 'systems',
    isTopHighlight: true,
    period: 'Mar 2026 - May 2026',
    description: [
      'Developed an open-source desktop web browser with custom tab management and event-driven IPC architecture, handling multi-process event cycles.',
      'Optimized UI responsiveness and DOM memory allocation, reducing overall memory overhead by 25% during active session handling.',
      'Implemented multi-threaded tab sandbox, session history persistence, and custom navigation controls.',
      'Engineered high-performance renderer using React 19 and Vite within an Electron shell.'
    ],
    tech: ['Electron.js', 'React 19', 'TypeScript', 'Node.js', 'Vite', 'IPC Architecture'],
    github: 'https://github.com/kapil-maan/Vyom-Browser',
    live: 'https://github.com/kapil-maan/Vyom-Browser',
    gradient: 'from-violet-500 to-purple-600',
    images: ['/vyomBrowser.png']
  },
  {
    title: 'AI Resume Maestro',
    category: 'ai',
    isTopHighlight: true,
    period: 'May 2025 - Jul 2025',
    description: [
      'Built an AI-powered resume analysis platform using NLP techniques to evaluate candidate resumes, identify critical skill gaps, and generate ATS-focused recommendations.',
      'Developed resume parsing, keyword density analysis, and personalized feedback modules to help candidates improve job readiness.',
      'Constructed database schemas in MySQL to store candidate performance logs, match metrics, and historical feedback.',
      'Integrated Streamlit for interactive real-time visual analytics and report generation.'
    ],
    tech: ['Python', 'Streamlit', 'NLP', 'Spacy', 'PyResparser', 'MySQL', 'LLM Evaluation'],
    github: 'https://github.com/kapil-maan/AI-Resume-Maestro',
    live: 'https://github.com/kapil-maan/AI-Resume-Maestro',
    gradient: 'from-amber-500 to-orange-500',
    images: ['/resumeMaestro.png']
  },

  // --- ADDITIONAL STANDOUT REPOSITORIES ---
  {
    title: 'Lumino',
    category: 'mobile',
    isTopHighlight: false,
    period: 'Apr 2026 - Jun 2026',
    description: [
      'Built a React Native personal finance app with expense tracking, budgeting, biometric authentication, and offline-first synchronization.',
      'Reduced screen load time by 40% using FlatList optimization and Redux Toolkit state management.',
      'Integrated SQLite local persistent database with cloud backup triggers via Firebase.'
    ],
    tech: ['React Native', 'TypeScript', 'Redux Toolkit', 'SQLite', 'Firebase', 'Biometrics'],
    github: 'https://github.com/kapil-maan/Lumino',
    live: 'https://github.com/kapil-maan/Lumino',
    gradient: 'from-purple-500 to-indigo-500',
    images: ['/lumino.png']
  },
  {
    title: 'HeritageArk & Geo AI',
    category: 'ai',
    isTopHighlight: false,
    period: 'Feb 2026 - Apr 2026',
    description: [
      'Engineered Geo AI, an end-to-end Archaeological Site Analysis platform using YOLOv8s and DeepLabV3+ on drone/satellite imagery.',
      'Trained an XGBoost erosion risk model with 90.5% accuracy, integrating SHAP factor attributions and LLM-powered explanations.'
    ],
    tech: ['Python', 'YOLOv8s', 'DeepLabV3+', 'XGBoost', 'SHAP', 'Geospatial AI', 'GIS'],
    github: 'https://github.com/kapil-maan/HeritageArk',
    live: 'https://github.com/kapil-maan/HeritageArk',
    gradient: 'from-teal-500 to-emerald-600',
    images: ['/heritageArk.png']
  },
  {
    title: 'Voice AI Sales & Support Agent',
    category: 'ai',
    isTopHighlight: false,
    period: 'May 2026 - Jun 2026',
    description: [
      'Developed an AI-powered voice assistant capable of handling customer queries in real-time using Whisper STT, LLM generation (Groq API), and neural text-to-speech.',
      'Designed conversational workflows for customer support, appointment scheduling, and information retrieval through API integrations.'
    ],
    tech: ['Python', 'FastAPI', 'Whisper STT', 'Groq API', 'Neural TTS', 'Streamlit'],
    github: 'https://github.com/kapil-maan/voice-ai-sales-agent',
    live: 'https://github.com/kapil-maan/voice-ai-sales-agent',
    gradient: 'from-blue-600 to-indigo-600',
    images: ['/voiceAiAgent.png']
  },
  {
    title: 'StocksApp Groww',
    category: 'mobile',
    isTopHighlight: false,
    period: 'Oct 2025',
    description: [
      'Android application built using Kotlin and MVVM architecture to track live stock prices, top gainers, and interactive price charts.',
      'Integrated Alpha Vantage API via Retrofit and used Room Database for persistent watchlist management with Material 3 UI.'
    ],
    tech: ['Kotlin', 'Android SDK', 'Coroutines', 'Room DB', 'Retrofit', 'Material 3'],
    github: 'https://github.com/kapil-maan/StocksApp',
    live: 'https://github.com/kapil-maan/StocksApp',
    gradient: 'from-indigo-500 to-purple-500',
    images: ['/sto1.png', '/sto2.png']
  },
  {
    title: 'Job Connect',
    category: 'fullstack',
    isTopHighlight: false,
    period: 'Sep 2025 - Oct 2025',
    description: [
      'Full-stack job portal supporting dual user roles (recruiters & job seekers) with JWT authentication and role-based access control.',
      'Built RESTful APIs using Node.js and Express with MongoDB integration for resume parsing and application workflows.'
    ],
    tech: ['React.js', 'Bootstrap', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    github: 'https://github.com/kapil-maan/JobConnect',
    live: 'https://github.com/kapil-maan/JobConnect',
    gradient: 'from-emerald-500 to-teal-500',
    images: ['/job1.png', '/job2.png', '/job3.png']
  },
  {
    title: 'AnyChat',
    category: 'fullstack',
    isTopHighlight: false,
    period: 'Aug 2025 - Sep 2025',
    description: [
      'Real-time messaging platform supporting one-to-one and group messaging with Socket.io WebSockets and Redis session caching.',
      'Implemented presence indicators, delivery receipts, typing indicators, and message persistence in MongoDB.'
    ],
    tech: ['React.js', 'TypeScript', 'Socket.io', 'Node.js', 'Express.js', 'Redis', 'MongoDB'],
    github: 'https://github.com/kapil-maan/AnyChat',
    live: 'https://github.com/kapil-maan/AnyChat',
    gradient: 'from-pink-500 to-rose-500',
    images: ['/any1.png', '/any2.png', '/any3.png']
  }
];

const categories = [
  { key: 'all', label: 'All Projects' },
  { key: 'top6', label: '⭐ Top 6 Highlights' },
  { key: 'ai', label: 'AI & GenAI' },
  { key: 'fullstack', label: 'Full-Stack & SaaS' },
  { key: 'mobile', label: 'Mobile Apps' },
  { key: 'systems', label: 'Systems & Desktop' }
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  const filteredProjects = projectsData.filter((project) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'top6') return project.isTopHighlight;
    if (activeCategory === 'ai') return project.category === 'ai';
    if (activeCategory === 'fullstack') return project.category === 'fullstack';
    if (activeCategory === 'mobile') return project.category === 'mobile';
    if (activeCategory === 'systems') return project.category === 'systems';
    return true;
  });

  return (
    <section id="projects" className="section-container relative py-20">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen"></div>

      <div className="text-center mb-12 relative">
        <h2 className="section-title">Featured Projects</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto rounded-full mt-2"></div>
        <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-sm sm:text-xs">
          Explore my flagship projects across Generative AI, Full-Stack SaaS platforms, low-latency mobile systems, and desktop applications.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center justify-center flex-wrap gap-2.5 mb-14">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 border cursor-pointer ${
              activeCategory === cat.key
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-transparent shadow-lg shadow-cyan-500/20 scale-105'
                : 'bg-slate-900/60 text-slate-400 border-slate-700/60 hover:text-white hover:border-slate-500'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        {filteredProjects.map((project, index) => (
          <div 
            key={index} 
            className="card group relative overflow-hidden flex flex-col justify-between"
            onMouseMove={handleMouseMove}
          >
            {/* Spotlight Effect */}
            <div 
              className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
              style={{
                background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(6, 182, 212, 0.15), transparent 40%)`
              }}
            ></div>

            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl`}></div>

            <div className="relative z-10 h-full flex flex-col">
              <ProjectImage images={project.images} title={project.title} />

              <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-2">
                <div>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    {project.isTopHighlight && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-bold">
                        <FaStar className="text-[9px]" /> Flagship
                      </span>
                    )}
                  </div>
                </div>
                <span className="px-3 py-1 bg-slate-800 text-cyan-400 rounded-full text-xs font-semibold whitespace-nowrap border border-slate-700">
                  {project.period}
                </span>
              </div>

              <ul className="mb-6 space-y-2.5 flex-grow">
                {project.description.map((item, idx) => (
                  <li key={idx} className="flex items-start text-slate-400">
                    <span className="text-cyan-500 mr-2.5 mt-1 text-base leading-none">&bull;</span>
                    <span className="text-xs sm:text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="bg-slate-800/80 text-slate-300 border border-slate-700/50 px-2.5 py-1 rounded-md text-xs font-medium backdrop-blur-sm">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-6 pt-4 border-t border-slate-700/50">
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="flex items-center text-slate-300 hover:text-cyan-400 transition-colors duration-300 font-medium text-xs sm:text-sm">
                    <FaGithub className="mr-2 text-base" /> Source Code
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer"
                      className="flex items-center text-slate-300 hover:text-indigo-400 transition-colors duration-300 font-medium text-xs sm:text-sm">
                      <FaExternalLinkAlt className="mr-2 text-base" /> {project.live.includes('github') ? 'Project Details' : 'Live Demo'}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

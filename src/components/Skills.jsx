import React from 'react';
import { FaCode, FaDatabase, FaTools, FaLaptopCode, FaBrain, FaCloud } from 'react-icons/fa';
import { SiOpenai, SiPytorch, SiDocker, SiKubernetes, SiMongodb, SiPostgresql, SiFastapi, SiReact, SiNextdotjs } from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: FaCode,
      skills: ['C++ (DSA)', 'Python', 'TypeScript', 'JavaScript', 'Kotlin', 'SQL (MySQL/Postgres)', 'PHP', 'HTML5 / CSS3'],
      bgGradient: 'from-blue-500/20 to-cyan-500/20',
      iconColor: 'text-cyan-400',
      borderColor: 'group-hover:border-cyan-500/50'
    },
    {
      title: 'AI, GenAI & Data Science',
      icon: FaBrain,
      skills: ['Prompt Engineering', 'LLM Evaluation & RLHF', 'LangChain (RAG)', 'FastAPI', 'PyTorch', 'YOLOv8 & DeepLabV3+', 'Whisper STT', 'NLP (Spacy)'],
      bgGradient: 'from-purple-500/20 to-indigo-500/20',
      iconColor: 'text-purple-400',
      borderColor: 'group-hover:border-purple-500/50'
    },
    {
      title: 'Frontend & Mobile',
      icon: FaLaptopCode,
      skills: ['React 19', 'Next.js', 'React Native CLI', 'Tailwind CSS', 'Redux Toolkit', 'RTK Query', 'Electron.js', 'Material 3'],
      bgGradient: 'from-green-500/20 to-emerald-500/20',
      iconColor: 'text-emerald-400',
      borderColor: 'group-hover:border-emerald-500/50'
    },
    {
      title: 'Backend, APIs & Systems',
      icon: FaDatabase,
      skills: ['Node.js', 'Express 5', 'FastAPI', 'WebSockets', 'RESTful APIs', 'IPC Architecture', 'Microservices', 'JWT Auth'],
      bgGradient: 'from-teal-500/20 to-cyan-500/20',
      iconColor: 'text-teal-400',
      borderColor: 'group-hover:border-teal-500/50'
    },
    {
      title: 'Databases & Storage',
      icon: FaDatabase,
      skills: ['MongoDB & Mongoose', 'PostgreSQL', 'MySQL', 'SQLite (Offline)', 'Firebase Firestore', 'Redis', 'Vector DBs'],
      bgGradient: 'from-amber-500/20 to-orange-500/20',
      iconColor: 'text-amber-400',
      borderColor: 'group-hover:border-amber-500/50'
    },
    {
      title: 'Cloud, DevOps & Testing',
      icon: FaCloud,
      skills: ['Docker & Compose', 'Kubernetes', 'AWS', 'Vercel', 'Git & GitHub Actions', 'Supertest', 'Pytest', 'Postman'],
      bgGradient: 'from-sky-500/20 to-blue-500/20',
      iconColor: 'text-sky-400',
      borderColor: 'group-hover:border-sky-500/50'
    },
    {
      title: 'Core Fundamentals',
      icon: FaTools,
      skills: ['Data Structures & Algorithms', 'OOP Paradigm', 'System Design', 'Event-Driven Systems', 'ACID Transactions', 'DOM Optimization'],
      bgGradient: 'from-pink-500/20 to-rose-500/20',
      iconColor: 'text-pink-400',
      borderColor: 'group-hover:border-pink-500/50'
    },
    {
      title: 'Professional Qualities',
      icon: FaTools,
      skills: ['Analytical Problem Solving', 'Clear Technical Communication', 'Cross-Functional Collaboration', 'Adaptability', 'Discipline (NCC "A" Grade)'],
      bgGradient: 'from-orange-500/20 to-amber-500/20',
      iconColor: 'text-orange-400',
      borderColor: 'group-hover:border-orange-500/50'
    }
  ];

  return (
    <section id="skills" className="section-container relative py-20">
      <div className="absolute right-0 top-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>

      <div className="text-center mb-16 relative">
        <h2 className="section-title">Technical Arsenal</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto rounded-full mt-2"></div>
        <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-sm sm:text-xs">
          A multi-disciplinary stack engineered for high-throughput backends, modern web/mobile user experiences, and cutting-edge GenAI applications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((category, index) => (
          <div key={index} className={`card group p-6 xl:p-7 ${category.borderColor} flex flex-col justify-between`}>
            <div className={`absolute top-0 right-0 w-28 h-28 bg-gradient-to-br ${category.bgGradient} rounded-bl-full opacity-40 transition-transform duration-500 group-hover:scale-110 pointer-events-none`}></div>

            <div className="relative z-10">
              <div className="flex flex-col items-center mb-6 text-center">
                <div className={`w-14 h-14 rounded-2xl bg-slate-800/80 border border-slate-700/50 flex items-center justify-center mb-3 backdrop-blur-md shadow-lg transform group-hover:-translate-y-1.5 transition-all duration-300 ${category.iconColor}`}>
                  <category.icon className="text-2xl" />
                </div>
                <h3 className="text-lg font-bold text-white">{category.title}</h3>
              </div>

              <ul className="space-y-2.5">
                {category.skills.map((skill, idx) => (
                  <li key={idx} className="flex items-center text-slate-300 group-hover:text-white transition-colors">
                    <span className={`w-1.5 h-1.5 rounded-full mr-2.5 shrink-0 ${category.iconColor.replace('text', 'bg')}`}></span>
                    <span className="font-medium text-xs sm:text-sm">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

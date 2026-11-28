import React from 'react';
import { FaUserGraduate, FaLightbulb, FaRocket, FaHeart, FaCode, FaBrain } from 'react-icons/fa';

const About = () => {
  const qualities = [
    {
      icon: FaCode,
      title: 'Algorithmic Problem Solving',
      text: 'LeetCode Knight Badge with 1970+ contest rating and an unbroken 1,000+ daily streak. Over 1,000+ problems solved across data structures & algorithms.'
    },
    {
      icon: FaBrain,
      title: 'Generative AI & LLM Evaluation',
      text: 'Hands-on experience in RAG architectures (LangChain), prompt engineering, and LLM evaluation across text, code, image, and audio domains at Soul AI, Appen, and Productive Playhouse.'
    },
    {
      icon: FaRocket,
      title: 'Full-Stack & Mobile Architecture',
      text: 'Specialized in MERN SaaS, FastAPI microservices, and React Native offline-first apps, backed by enterprise defense SLA automation at Western Command and Geo AI at Infosys.'
    }
  ];

  return (
    <section id="about" className="section-container relative py-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Visual Element */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative z-10 p-1 rounded-[2.5rem] bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 backdrop-blur-3xl border border-white/5">
              <div className="bg-slate-900/40 rounded-[2.2rem] p-8 md:p-12 overflow-hidden">
                <h3 className="text-3xl md:text-4xl font-black text-white mb-6">
                  Engineering <span className="text-cyan-400">Impact</span>, <br/>
                  Not Just Code.
                </h3>
                <p className="text-slate-400 leading-relaxed mb-6 text-base sm:text-lg font-light">
                  I'm a Software Engineer and GenAI Developer dedicated to transforming complex challenges into robust, intuitive, and high-performance digital systems. 
                </p>
                <p className="text-slate-400 leading-relaxed mb-8 text-sm sm:text-base font-light">
                  Whether building mission-critical maintenance SLA workflows for the <span className="text-white font-medium">Indian Army Western Command</span> or training frontier language models on natural language-to-SQL synthesis at <span className="text-white font-medium">Appen</span>, I bring architectural discipline, algorithmic speed, and clean code to every project.
                </p>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-cyan-500/5 border border-cyan-500/10">
                   <div className="w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 text-lg">
                      <FaHeart />
                   </div>
                   <div>
                      <p className="text-white font-bold">Driven by Innovation</p>
                      <p className="text-slate-400 text-xs uppercase tracking-widest">Rank 9 / 10k+ Smart India Hackathon</p>
                   </div>
                </div>
              </div>
            </div>
            {/* Background decorative shape */}
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl"></div>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-10 tracking-tight">
               Discover <br/>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">The Engineer</span>
            </h2>
            
            <div className="space-y-6">
              {qualities.map((item, i) => (
                <div key={i} className="flex gap-5 group">
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center text-cyan-400 group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 transition-all duration-300">
                    <item.icon className="text-2xl" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1.5">{item.title}</h4>
                    <p className="text-slate-400 leading-relaxed text-sm sm:text-xs">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

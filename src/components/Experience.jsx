// Experience.jsx
import React from 'react';
import {
  FaBriefcase,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaCode,
  FaAward,
  FaCheckCircle,
  FaStar,
  FaUsers,
  FaCodeBranch,
  FaTh
} from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      company: "Indian Army - Western Command",
      role: "Software Developer (Equipment & Maintenance SLA Automation)",
      period: "Nov 2026 - Jan 2027",
      duration: "3 months",
      location: "Western Command, India",
      type: "Defense Automation / Enterprise",
      technologies: [
        "Node.js",
        "React.js",
        "REST APIs",
        "PostgreSQL",
        "SLA Tracking",
        "Dashboards"
      ],
      projects: [
        {
          title: "Enterprise SLA Automation & Fault Tracking System",
          description:
            "Engineered an enterprise-grade platform automating equipment maintenance obligations, asset registration, fault requests, and contractual SLA monitoring workflows.",
          highlights: [
            "Converted maintenance obligations into digital workflows with real-time SLA countdown clocks",
            "Designed auditable evidence trails and automated status dashboards for commanders",
            "Integrated role-based permission boundaries and fault escalation queues"
          ]
        }
      ],
      responsibilities: [
        "Architected core backend endpoints and database schemas for asset maintenance tracking",
        "Implemented real-time SLA clock triggers and automated escalation workflows",
        "Collaborated with operational officers to translate compliance mandates into digital systems"
      ],
      achievements: [
        "Delivered auditable maintenance logs drastically reducing manual paperwork",
        "Standardized equipment SLA compliance monitoring across operational units"
      ]
    },
    {
      company: "Macbease",
      role: "App & Full-Stack Developer Intern",
      period: "Jun 2025 - Aug 2025",
      duration: "3 months",
      location: "Remote",
      type: "Internship",
      technologies: [
        "React Native",
        "React.js",
        "Android",
        "REST APIs",
        "Firebase",
        "Tailwind CSS"
      ],
      projects: [
        {
          title: "Cross-Platform Mobile & Web Applications",
          description:
            "Developed and maintained cross-platform mobile applications ensuring smooth performance, responsive rendering, and seamless user experience across Android platforms.",
          highlights: [
            "Built cross-platform mobile apps using React Native and React.js",
            "Integrated REST APIs and Firebase for real-time authentication and cloud storage",
            "Debugged and optimized app performance reducing screen load times by 30%"
          ]
        }
      ],
      responsibilities: [
        "Developed mobile UI components using React Native and modern hook patterns",
        "Integrated APIs for dynamic data rendering and offline caching",
        "Debugged production issues to deliver reliable, release-ready mobile features"
      ],
      achievements: [
        "Improved application performance and reduced screen rendering latency",
        "Delivered production features deployed to active user bases"
      ]
    },
    {
      company: "Infosys",
      role: "Artificial Intelligence Intern",
      period: "Feb 2026 - Apr 2026",
      duration: "3 months",
      location: "Chandigarh, India",
      type: "Internship",
      technologies: [
        "Python",
        "YOLOv8s",
        "DeepLabV3+",
        "XGBoost",
        "SHAP",
        "Hugging Face",
        "Geospatial AI"
      ],
      projects: [
        {
          title: "Geo AI – Archaeological Site Analysis Platform",
          description:
            "Engineered Geo AI, an end-to-end Archaeological Site Analysis platform utilizing YOLOv8s and DeepLabV3+ on drone and satellite imagery.",
          highlights: [
            "Trained an XGBoost erosion risk model with 90.5% accuracy",
            "Integrated SHAP factor attributions and LLM-powered natural language explanations",
            "Constructed GIS spatial pipelines processing high-resolution drone orthomosaics"
          ]
        }
      ],
      responsibilities: [
        "Trained computer vision models for structural identification on satellite orthomosaics",
        "Implemented explainable AI modules combining SHAP feature weights with LLM reasoning",
        "Analyzed environmental and topological degradation factors for site preservation"
      ],
      achievements: [
        "Achieved 90.5% classification accuracy on environmental erosion prediction",
        "Pioneered automated archaeological heritage identification pipelines"
      ]
    },
    {
      company: "Soul AI & Deccan AI",
      role: "AI Trainer & LLM Evaluator (Freelance)",
      period: "Apr 2024 - Present",
      duration: "Ongoing",
      location: "Remote",
      type: "Freelance",
      technologies: [
        "LLM Evaluation",
        "Prompt Engineering",
        "RLHF Alignment",
        "Multimodal AI",
        "Safety Benchmarking"
      ],
      projects: [
        {
          title: "Frontier LLM Alignment & Response Optimization",
          description:
            "Evaluated and improved outputs of large language models across text, code, image, audio, and video tasks.",
          highlights: [
            "Performed comparative response analysis and quality assessment using structured frameworks",
            "Contributed to model alignment by identifying reasoning flaws, hallucinations, and safety vulnerabilities",
            "Crafted adversarial prompt suites to probe boundary conditions and safety alignment"
          ]
        }
      ],
      responsibilities: [
        "Analyzed AI-generated responses for factual accuracy, reasoning depth, and alignment",
        "Designed and refined targeted prompts to test domain expertise in coding and data analysis",
        "Provided rigorous evaluation metrics directly contributing to model fine-tuning"
      ],
      achievements: [
        "Evaluated 500+ hours of complex reasoning and multi-turn conversations",
        "Contributed to model safety alignment and hallucination mitigation"
      ]
    },
    {
      company: "Appen",
      role: "AI PL/SQL Trainer & Database Specialist",
      period: "Jan 2026 - Present",
      duration: "Ongoing",
      location: "Remote",
      type: "Contract",
      technologies: [
        "SQL",
        "PL/SQL",
        "Query Validation",
        "Schema Design",
        "Natural Language-to-SQL"
      ],
      projects: [
        {
          title: "Natural Language-to-SQL AI Model Training",
          description:
            "Trained AI systems on SQL query generation, syntax validation, and structured relational data tasks.",
          highlights: [
            "Performed data annotation, transcription, and quality assurance for AI training datasets",
            "Improved model understanding of database concepts and complex aggregation queries",
            "Achieved Appen Project Nexus milestone of Rs 1.6 Lakh for top-tier dataset accuracy"
          ]
        }
      ],
      responsibilities: [
        "Synthesized edge-case SQL queries covering joins, subqueries, and window functions",
        "Validated syntactical correctness and execution performance of model-generated queries",
        "Curated high-quality golden datasets for enterprise database assistants"
      ],
      achievements: [
        "Honored as Appen Project Nexus Rs 1.6 Lakh milestone achiever",
        "Significantly improved model pass rates on multi-table join and aggregation benchmarks"
      ]
    },
    {
      company: "Productive Playhouse (PPH Inc)",
      role: "Expert Gemini AI Trainer",
      period: "Nov 2025 - Present",
      duration: "Ongoing",
      location: "Remote",
      type: "Consultant",
      technologies: [
        "Gemini API",
        "Prompt Engineering",
        "Multilingual NLP",
        "Hindi & English AI",
        "Benchmarking"
      ],
      projects: [
        {
          title: "Multilingual Gemini Evaluation & Prompt Refinement",
          description:
            "Trained and evaluated multilingual Gemini AI systems in Hindi and English.",
          highlights: [
            "Conducted over 100 hours of model evaluation and feedback generation",
            "Designed, tested, and refined prompts to improve response quality and cultural relevance",
            "Benchmarked conversational fluency and idiomatic precision across regional queries"
          ]
        }
      ],
      responsibilities: [
        "Audited model outputs for semantic fidelity, cultural nuances, and tone consistency",
        "Authored structured prompt variations to stress-test multilingual contextual understanding",
        "Collaborated with prompt engineering teams to establish qualitative scoring rubrics"
      ],
      achievements: [
        "Completed 100+ hours of structured model evaluation with excellent quality ratings",
        "Enhanced model natural language understanding across Indian linguistic contexts"
      ]
    },
    {
      company: "Harman",
      role: "C++ Data Structure Intern",
      period: "May 2024 - Jul 2024",
      duration: "3 months",
      location: "Remote",
      type: "Internship",
      technologies: [
        "C++",
        "Data Structures",
        "Algorithms",
        "OOP",
        "Memory Management"
      ],
      projects: [
        {
          title: "Algorithm Optimization & Data Structure Benchmarking",
          description:
            "Developed and tested algorithms for solving computational problems using advanced data structures.",
          highlights: [
            "Implemented sorting, searching, and graph-based traversal algorithms",
            "Analyzed time and space complexity to optimize critical execution paths",
            "Documented algorithmic paradigms and edge-case handling for engineering teams"
          ]
        }
      ],
      responsibilities: [
        "Engineered algorithmic solutions in C++ adhering to modern standard library practices",
        "Wrote test suites to validate boundary conditions and eliminate memory leaks",
        "Collaborated with mentor engineers on performance profiling"
      ],
      achievements: [
        "Deepened mastery in C++ and algorithmic complexity analysis",
        "Built reliable, high-efficiency foundational code modules"
      ]
    },
    {
      company: "National Cadet Corps (NCC)",
      role: "NCC Cadet ('A' Grade Certificate Holder)",
      period: "Aug 2023 - Mar 2026",
      duration: "2.5 years",
      location: "India",
      type: "Leadership & Discipline",
      technologies: [
        "Leadership",
        "Crisis Management",
        "Teamwork",
        "Discipline",
        "Athletics"
      ],
      projects: [
        {
          title: "Leadership, Endurance & National Camp Training",
          description:
            "Completed rigorous multi-year military training camps, developing leadership, discipline, and strategic teamwork skills.",
          highlights: [
            "Awarded 'A' Grade in NCC B & C Certificate examinations",
            "National camp badminton tournament winner",
            "Led platoon squads during ceremonial drills and field exercises"
          ]
        }
      ],
      responsibilities: [
        "Coordinated team logistics and drill precision during annual training camps",
        "Fostered peer discipline, physical endurance, and operational readiness"
      ],
      achievements: [
        "Secured coveted 'A' Grade in NCC certification",
        "Won gold honors in the National Camp Badminton championship"
      ]
    }
  ];

  return (
    <section id="experience" className="section-container py-20">
      <div className="text-center mb-16">
        <h2 className="section-title flex items-center justify-center gap-3">
          <FaBriefcase className="text-cyan-400" /> Work Experience
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto rounded-full mt-2"></div>
        <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-sm sm:text-xs">
          Proven track record across defense automation platforms, mobile engineering, AI research, and large-scale model evaluation.
        </p>
      </div>

      <div className="max-w-5xl mx-auto space-y-10">
        {experiences.map((exp, expIndex) => (
          <div key={expIndex} className="card p-6 lg:p-8 hover:border-cyan-500/40 transition-colors">
            {/* Header */}
            <div className="flex justify-between flex-wrap gap-3 border-b border-slate-700/60 pb-4 mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                  {exp.company}
                </h3>
                <p className="text-cyan-400 font-semibold text-base mt-0.5">
                  {exp.role}
                </p>
              </div>

              <div className="text-xs sm:text-sm text-slate-400 flex flex-col items-start sm:items-end gap-1">
                <div className="flex items-center gap-2 font-medium">
                  <FaCalendarAlt className="text-cyan-500" />
                  {exp.period}
                </div>
                <div className="flex items-center gap-2 text-slate-500">
                  <FaMapMarkerAlt />
                  {exp.location}
                </div>
              </div>
            </div>

            {/* Badges */}
            <div className="flex gap-2.5 mb-5 flex-wrap">
              <span className="px-3 py-1 bg-slate-800/80 text-cyan-300 rounded-full text-xs font-semibold border border-slate-700">
                {exp.duration}
              </span>
              <span className="px-3 py-1 bg-indigo-500/10 text-indigo-300 rounded-full text-xs font-semibold border border-indigo-500/30">
                {exp.type}
              </span>
            </div>

            {/* Technologies */}
            <div className="mb-6">
              <h4 className="font-semibold flex items-center gap-2 mb-2.5 text-white text-sm">
                <FaCode className="text-cyan-400" /> Technologies & Tools
              </h4>
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech, i) => (
                  <span key={i} className="px-2.5 py-1 bg-slate-800/90 text-slate-300 border border-slate-700/50 rounded-lg text-xs font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Projects */}
            <div className="mb-6">
              <h4 className="font-semibold flex items-center gap-2 mb-3 text-white text-sm">
                <FaTh className="text-indigo-400" /> Project Contributions
              </h4>
              {exp.projects.map((project, pIndex) => (
                <div key={pIndex} className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 mb-3">
                  <h5 className="font-bold text-white text-base mb-1 text-cyan-300">
                    {project.title}
                  </h5>
                  <p className="text-sm text-slate-400 mb-2 leading-relaxed">
                    {project.description}
                  </p>
                  <ul className="space-y-1.5">
                    {project.highlights.map((h, hIndex) => (
                      <li key={hIndex} className="flex gap-2 text-xs sm:text-sm text-slate-300">
                        <FaCheckCircle className="text-emerald-400 mt-1 shrink-0 text-xs" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Responsibilities & Achievements in 2 columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div>
                <h4 className="font-semibold flex items-center gap-2 mb-2.5 text-white text-sm">
                  <FaUsers className="text-cyan-400" /> Key Responsibilities
                </h4>
                <ul className="space-y-1.5 text-slate-400 text-xs sm:text-sm">
                  {exp.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-cyan-400 mr-2 font-bold">&bull;</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold flex items-center gap-2 mb-2.5 text-white text-sm">
                  <FaAward className="text-amber-400" /> Key Achievements
                </h4>
                <ul className="space-y-1.5 text-slate-300 text-xs sm:text-sm">
                  {exp.achievements.map((a, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <FaStar className="text-amber-400 mt-1 shrink-0 text-xs" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;

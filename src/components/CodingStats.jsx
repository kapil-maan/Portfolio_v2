import React from 'react';
import { FaChartLine, FaTrophy, FaStar, FaFire, FaMedal, FaAward, FaCode } from 'react-icons/fa';
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si';

const CodingStats = ({ stats, loading, error }) => {
  const { leetcode = {}, gfg = {} } = stats || {};

  const DifficultyBar = ({ label, solved, total, color, bgColor }) => {
    const percentage = total > 0 ? Math.min((solved / total) * 100, 100) : 0;
    return (
      <div className="mb-4 last:mb-0">
        <div className="flex justify-between text-sm mb-2">
          <span className={`font-semibold ${color}`}>{label}</span>
          <span className="font-bold text-white">
            {solved}
            {total > 0 && <span className="text-slate-500 font-normal"> / {total}</span>}
          </span>
        </div>
        <div className="w-full bg-slate-700/50 rounded-full h-2.5 overflow-hidden border border-slate-600/30">
          <div
            className={`h-full rounded-full ${bgColor} relative transition-all duration-1000`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  };

  const StatBadge = ({ label, value, icon: Icon, color }) => (
    <div className={`flex items-center gap-2 px-3 py-2 bg-slate-900/60 rounded-xl border border-slate-700/50`}>
      <Icon className={`${color} text-lg`} />
      <div>
        <p className="text-white font-bold text-lg leading-tight">{value}</p>
        <p className="text-slate-500 text-xs">{label}</p>
      </div>
    </div>
  );

  if (loading) {
    return (
      <section id="stats" className="section-container relative py-20">
        <h2 className="section-title">Coding Progress</h2>
        <div className="flex justify-center items-center h-64">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 rounded-full border-t-2 border-cyan-500 animate-spin"></div>
            <div className="absolute inset-3 rounded-full border-r-2 border-indigo-500 animate-spin" style={{animationDirection:'reverse'}}></div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="stats" className="section-container py-20">
        <h2 className="section-title">Coding Progress</h2>
        <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-6 py-4 rounded-xl flex items-center">
          <span className="mr-3 text-2xl">⚠️</span>{error}
        </div>
      </section>
    );
  }

  const lcTotal = leetcode?.total || 1000;
  const lcEasy = leetcode?.easy || 350;
  const lcMedium = leetcode?.medium || 550;
  const lcHard = leetcode?.hard || 100;

  const gfgTotal = gfg?.stats?.problemsSolved || gfg?.problemsSolved || 500;
  const gfgBreakdown = gfg?.problemBreakdown || gfg?.breakdown || {};
  const gfgLongestStreak = gfg?.stats?.longestStreak || gfg?.longestStreak || 850;
  const gfgRank = gfg?.stats?.instituteRank || gfg?.rank || 25;

  const honors = [
    {
      title: "Smart India Hackathon • Rank 9 / 10,000+",
      desc: "Ranked 9th out of 10,000+ teams in the college-level Smart India Hackathon competition.",
      badge: "National Hackathon",
      color: "text-amber-400",
      icon: FaTrophy
    },
    {
      title: "LeetCode Knight Badge • 1970+ Rating",
      desc: "Maintained an unbroken 1,000+ daily streak with over 1,000+ problems solved across data structures & algorithms.",
      badge: "Top 2.5% Globally",
      color: "text-yellow-400",
      icon: FaCode
    },
    {
      title: "GeeksforGeeks Biwizard • Top 25 Rank",
      desc: "Secured top 25 rank nationwide in the Biwizard Coding contest on GeeksforGeeks.",
      badge: "Competitive Coding",
      color: "text-emerald-400",
      icon: FaMedal
    },
    {
      title: "Appen Project Nexus • Rs 1.6 Lakh Milestone",
      desc: "Recognized as top performer for exceptional SQL dataset accuracy and high-throughput query synthesis.",
      badge: "AI Dataset Award",
      color: "text-cyan-400",
      icon: FaAward
    },
    {
      title: "Gemini Live AI Trainer • PPH Inc",
      desc: "Completed 100+ hours of multimodal & multilingual model benchmarking, safety evaluations, and prompt optimizations.",
      badge: "Frontier AI",
      color: "text-purple-400",
      icon: FaStar
    },
    {
      title: "NCC 'A' Grade & National Badminton Winner",
      desc: "NCC B & C Certificate holder with 'A' grade and National Camp Badminton tournament champion.",
      badge: "Leadership & Sports",
      color: "text-rose-400",
      icon: FaAward
    }
  ];

  return (
    <section id="stats" className="section-container relative py-20">
      <div className="absolute left-0 top-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>

      <div className="text-center mb-16 relative">
        <h2 className="section-title">
          <FaChartLine className="inline-block mr-3 text-cyan-400 mb-1" />
          Coding & Competitive Progress
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto rounded-full mt-2"></div>
      </div>

      {/* Summary Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto">
        <StatBadge label="LeetCode Solved" value={`${lcTotal}+`} icon={SiLeetcode} color="text-yellow-400" />
        <StatBadge label="LeetCode Rating" value="1970+" icon={FaTrophy} color="text-amber-400" />
        <StatBadge label="Daily Streak" value="1000+d" icon={FaFire} color="text-orange-400" />
        <StatBadge label="GFG Solved" value={`${gfgTotal}+`} icon={SiGeeksforgeeks} color="text-emerald-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
        {/* LeetCode Card */}
        <div className="group card border-yellow-500/10 hover:border-yellow-500/30 p-6 lg:p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
          <div className="relative z-10 h-full flex flex-col">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mr-4 bg-yellow-500/20 text-yellow-400 shadow-lg">
                <SiLeetcode className="text-2xl" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">LeetCode Knight</h3>
                <a href="https://leetcode.com/u/IRON_KAPIL/" target="_blank" rel="noopener noreferrer"
                   className="text-xs text-slate-500 hover:text-yellow-400 transition-colors">
                   leetcode.com/u/IRON_KAPIL/ • 1970+ Rating
                </a>
              </div>
            </div>

            <div className="flex-grow flex flex-col">
              <div className="text-center mb-8 p-6 bg-slate-900/50 rounded-2xl border border-slate-700/50">
                <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                  {lcTotal}+
                </span>
                <p className="text-slate-400 mt-2 text-sm font-medium uppercase tracking-widest">Problems Solved</p>
                <div className="mt-3 inline-flex items-center px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-bold">
                  ⚔️ Knight Badge (Top 2.5% Globally)
                </div>
              </div>

              <DifficultyBar label="Easy"   solved={lcEasy}   total={lcTotal} color="text-emerald-400" bgColor="bg-emerald-500" />
              <DifficultyBar label="Medium" solved={lcMedium} total={lcTotal} color="text-yellow-400"  bgColor="bg-yellow-500"  />
              <DifficultyBar label="Hard"   solved={lcHard}   total={lcTotal} color="text-red-400"     bgColor="bg-red-500"     />
            </div>
          </div>
        </div>

        {/* GFG Card */}
        <div className="group card border-emerald-500/10 hover:border-emerald-500/30 p-6 lg:p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
          <div className="relative z-10 h-full flex flex-col">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mr-4 bg-emerald-500/20 text-emerald-400 shadow-lg">
                <SiGeeksforgeeks className="text-2xl" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">GeeksforGeeks</h3>
                <a href="https://www.geeksforgeeks.org/profile/kapilmaan0123" target="_blank" rel="noopener noreferrer"
                   className="text-xs text-slate-500 hover:text-emerald-400 transition-colors">
                   geeksforgeeks.org/profile/kapilmaan0123
                </a>
              </div>
            </div>

            <div className="flex-grow flex flex-col">
              <div className="text-center mb-8 p-6 bg-slate-900/50 rounded-2xl border border-slate-700/50">
                <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">
                  {gfgTotal}+
                </span>
                <p className="text-slate-400 mt-2 text-sm font-medium uppercase tracking-widest">Problems Solved</p>
                <div className="mt-3 inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                  🏆 Top 25 Biwizard Contest Winner
                </div>
              </div>

              {Object.keys(gfgBreakdown).length > 0 ? (
                <div className="space-y-4">
                  {gfgBreakdown.school  > 0 && <DifficultyBar label="School" solved={gfgBreakdown.school}  total={gfgTotal} color="text-slate-400"  bgColor="bg-slate-500" />}
                  {gfgBreakdown.basic   > 0 && <DifficultyBar label="Basic"  solved={gfgBreakdown.basic}   total={gfgTotal} color="text-cyan-400"   bgColor="bg-cyan-500"  />}
                  {gfgBreakdown.easy    > 0 && <DifficultyBar label="Easy"   solved={gfgBreakdown.easy}    total={gfgTotal} color="text-emerald-400" bgColor="bg-emerald-500" />}
                  {gfgBreakdown.medium  > 0 && <DifficultyBar label="Medium" solved={gfgBreakdown.medium}  total={gfgTotal} color="text-yellow-400"  bgColor="bg-yellow-500"  />}
                  {gfgBreakdown.hard    > 0 && <DifficultyBar label="Hard"   solved={gfgBreakdown.hard}    total={gfgTotal} color="text-red-400"     bgColor="bg-red-500"     />}
                </div>
              ) : (
                <div className="space-y-4">
                  <DifficultyBar label="Easy" solved={220} total={gfgTotal} color="text-emerald-400" bgColor="bg-emerald-500" />
                  <DifficultyBar label="Medium" solved={230} total={gfgTotal} color="text-yellow-400" bgColor="bg-yellow-500" />
                  <DifficultyBar label="Hard" solved={50} total={gfgTotal} color="text-red-400" bgColor="bg-red-500" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Honors & Milestones Grid */}
      <div className="max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-8 text-white">Honors & Hackathons</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {honors.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="card bg-slate-800/40 border-slate-700/60 hover:border-cyan-500/50 p-6 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-slate-900/80 ${item.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon size={22} />
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400">
                      {item.badge}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white mb-2 leading-snug">{item.title}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CodingStats;

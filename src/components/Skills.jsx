import { motion } from 'framer-motion';

const skills = [
  "AutoCAD Electrical", "Revit MEP", "Python", "C & C++", 
  "Microsoft Office", "Canva", "PicsArt", "Snapseed"
];

const languages = [
  { name: "English", level: "Proficient", score: 90 },
  { name: "Hindi", level: "Proficient", score: 85 },
  { name: "Malayalam", level: "Native", score: 100 },
  { name: "Tamil", level: "Intermediate", score: 60 }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative bg-[var(--bg-secondary)]/50">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Skills & Languages</h2>
          <div className="w-32 h-1 bg-[var(--accent)] mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Tech Skills */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="glass p-8 md:p-10 rounded-3xl border border-white/10"
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="text-[var(--accent)]">⚒️</span> Technical Skills
            </h3>
            
            <div className="flex flex-wrap gap-4">
              {skills.map((skill, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="px-5 py-3 rounded-full bg-[var(--bg-primary)] border border-gray-200/50 dark:border-gray-700/50 shadow-sm font-medium text-[var(--text-primary)] flex items-center gap-2 cursor-pointer hover:border-[var(--accent)] transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-[var(--accent)] inline-block"></span>
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass p-8 md:p-10 rounded-3xl border border-white/10"
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="text-[var(--accent)]">🌍</span> Languages
            </h3>
            
            <div className="space-y-6">
              {languages.map((lang, index) => (
                <div key={index} className="w-full">
                  <div className="flex justify-between items-end mb-2">
                    <span className="font-bold text-[var(--text-primary)]">{lang.name}</span>
                    <span className="text-xs font-medium text-[var(--text-secondary)] tracking-wider uppercase">{lang.level}</span>
                  </div>
                  <div className="h-2 w-full bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.score}%` }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

import { motion } from 'framer-motion';

const educationList = [
  {
    degree: "B.Tech in Electrical & Electronics Engineering",
    institution: "Mahatma Gandhi University",
    year: "2014 – 2018",
    icon: "🎓"
  },
  {
    degree: "12th Grade",
    institution: "St. Johns H.S.S",
    year: "2012 – 2014",
    icon: "🏫"
  },
  {
    degree: "10th Grade",
    institution: "St. Thomas H.S.S",
    year: "2011 – 2013",
    icon: "📚"
  }
];

const Education = () => {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Education</h2>
          <div className="w-24 h-1 bg-[var(--accent)] mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {educationList.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass p-8 rounded-2xl border border-white/10 hover:-translate-y-2 transition-transform duration-300 relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              
              <div className="w-14 h-14 rounded-full glass flex items-center justify-center text-2xl mb-6 shadow-lg text-[var(--text-primary)] relative z-10 bg-[var(--bg-primary)]">
                {edu.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-[var(--text-primary)] relative z-10 line-clamp-2">
                {edu.degree}
              </h3>
              
              <p className="text-[var(--text-secondary)] font-medium mb-4 relative z-10">
                {edu.institution}
              </p>
              
              <div className="inline-block px-3 py-1 rounded-full bg-[var(--bg-secondary)] text-[var(--accent)] text-xs font-bold tracking-wider relative z-10 border border-[var(--accent)]/30">
                {edu.year}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

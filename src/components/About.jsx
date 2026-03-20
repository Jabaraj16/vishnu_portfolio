import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">About Me</h2>
          <div className="w-24 h-1 bg-[var(--accent)] mx-auto rounded-full" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto glass rounded-3xl p-8 md:p-12 shadow-xl border border-white/20 relative"
        >
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            <svg className="w-12 h-12 text-[var(--accent)] mb-6 opacity-30" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
            <p className="text-xl md:text-3xl font-medium leading-relaxed text-[var(--text-primary)] text-center text-balance mb-8">
              "To work in a professional environment where I can utilize my technical skills, creativity, and hard work to contribute to organizational success."
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-gray-200/20 dark:border-gray-700/50">
              <div className="text-center">
                <h4 className="text-3xl font-bold text-[var(--text-primary)] mb-2">7+</h4>
                <p className="text-[var(--text-secondary)] font-medium">Years Experience</p>
              </div>
              <div className="text-center border-t md:border-t-0 md:border-l md:border-r border-gray-200/20 dark:border-gray-700/50 pt-6 md:pt-0">
                <h4 className="text-3xl font-bold text-[var(--text-primary)] mb-2">10+</h4>
                <p className="text-[var(--text-secondary)] font-medium">Projects Completed</p>
              </div>
              <div className="text-center border-t md:border-t-0 border-gray-200/20 dark:border-gray-700/50 pt-6 md:pt-0">
                <h4 className="text-3xl font-bold text-[var(--text-primary)] mb-2">24/7</h4>
                <p className="text-[var(--text-secondary)] font-medium">Problem Solving</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

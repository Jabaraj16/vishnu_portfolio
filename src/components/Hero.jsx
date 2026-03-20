import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import ParticleBackground from './ParticleBackground';
import propic from '../assets/vishnu.jpeg';
const Hero = ({ darkMode }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleBackground darkMode={darkMode} />
      
      {/* 3D Floating Elements Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/10 rounded-full blur-xl"
        />
        <motion.div 
          animate={{ y: [0, 30, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1"
        >
          <div className="inline-block px-4 py-1.5 rounded-full glass text-sm font-medium mb-6 text-accent">
            Welcome to my portfolio
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
            Hi, I'm <br/>
            <span className="text-gradient">Vishnu Vijayan</span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-medium text-[var(--text-secondary)] mb-6 h-10">
            I am a{' '}
            <span className="text-[var(--text-primary)] font-semibold">
              <Typewriter
                words={['Electrical Engineer', 'Automation Specialist', 'Tech Enthusiast']}
                loop={true}
                cursor
                cursorStyle='_'
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </h2>
          
          <p className="max-w-lg text-lg text-[var(--text-secondary)] mb-10 leading-relaxed text-balance">
            To work in a professional environment where I can utilize my technical skills, creativity, and hard work to contribute to organizational success.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a 
              href="/Resume.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-full font-medium hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              <span>View Resume</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </a>
            <a 
              href="#contact"
              className="px-8 py-3 glass rounded-full font-medium hover:scale-105 transition-transform flex items-center justify-center gap-2 group"
            >
              <span>Contact Me</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, type: "spring" }}
          className="relative flex justify-center items-center perspective-1000 order-1 md:order-2 pt-20 md:pt-0"
        >
          {/* 3D Glass Card representing Resume/Profile */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-full max-w-sm aspect-[3/4] glass rounded-2xl border border-white/20 p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10 flex flex-col items-center pt-8">
              <div className="w-40 h-40 rounded-full overflow-hidden mb-6 border-4 border-[var(--bg-primary)] shadow-xl bg-gray-200">
                <img src={propic} alt="Vishnu Vijayan profile" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold mb-1">Vishnu Vijayan</h3>
              <p className="text-sm text-[var(--accent)] font-medium">Electrical & Electronics Engineer</p>
            </div>
            
            <div className="relative z-10 w-full mt-8 space-y-3">
              <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                Kerala, India
              </div>
              <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                vishnuvijayanvrk19@gmail.com
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

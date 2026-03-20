import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Passions from './components/Passions';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] font-sans transition-colors duration-300 relative selection:bg-[var(--accent)] selection:text-white">
      {/* Scroll Progress Bar */}
      <ScrollProgress />
      <ScrollToTop />
      
      {/* Global Background Gradients */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 dark:bg-blue-500/20 blur-[120px] transition-colors duration-500" />
        <div className="absolute top-[40%] right-[-10%] w-[30%] h-[30%] rounded-full bg-purple-500/10 dark:bg-purple-500/20 blur-[100px] transition-colors duration-500" />
        <div className="absolute bottom-[-10%] left-[20%] w-[35%] h-[35%] rounded-full bg-accent/10 dark:bg-accent/20 blur-[120px] transition-colors duration-500" />
      </div>

      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <main>
        <Hero darkMode={darkMode} />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Passions />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;

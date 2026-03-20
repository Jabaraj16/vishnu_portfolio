import { useState, useEffect } from 'react';

const Navbar = ({ darkMode, setDarkMode }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 top-0 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6 px-4 md:px-0'}`}>
      <div className={`max-w-6xl mx-auto flex justify-between items-center transition-all duration-300 ${scrolled ? 'glass rounded-full px-6 py-3 w-[90%] md:w-full max-w-7xl' : 'px-6'}`}>
        <a href="#" className="text-2xl font-bold tracking-tighter hover:scale-105 transition-transform">Vishnu.</a>
        
        <div className="hidden md:flex space-x-8 text-sm font-medium">
          <a href="#about" className="hover:text-accent transition-colors">About</a>
          <a href="#experience" className="hover:text-accent transition-colors">Experience</a>
          <a href="#skills" className="hover:text-accent transition-colors">Skills</a>
          <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
        </div>
        
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full glass hover:scale-110 transition-transform flex items-center justify-center w-10 h-10"
          aria-label="Toggle Dark Mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

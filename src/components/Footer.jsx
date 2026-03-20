const Footer = () => {
  return (
    <footer id="contact" className="py-12 border-t border-gray-200/20 dark:border-white/10 relative z-10 bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="mb-8 flex justify-center space-x-6">
          <a href="https://www.linkedin.com/in/vishnu-vijayan-847905183" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full glass hover:scale-110 transition-transform text-[var(--accent)] hover:text-white hover:bg-[var(--accent)]">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
          </a>
          <a href="mailto:vishnuvijayanvrk19@gmail.com" className="p-3 rounded-full glass hover:scale-110 transition-transform text-[var(--accent)] hover:text-white hover:bg-[var(--accent)]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
          </a>
          <a href="tel:+919048692921" className="p-3 rounded-full glass hover:scale-110 transition-transform text-[var(--accent)] hover:text-white hover:bg-[var(--accent)]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
          </a>
        </div>
        
        <p className="text-[var(--text-secondary)] font-medium">
          Designed & Developed by <a href="https://portfolio-lilac-seven-34.vercel.app/">Jabaraj</a>
        </p>
        <p className="text-[var(--text-secondary)] text-sm mt-2 opacity-50">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

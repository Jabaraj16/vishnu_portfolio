import { motion } from 'framer-motion';

const experiences = [
  {
    title: "Senior Electrical Technician",
    company: "Kuwait Oil Company",
    date: "2025 – Present",
    details: [
      "EC No: 535213 | Work Permit Ref No: 618",
      "Maintenance and troubleshooting of electrical systems in oil & gas facilities",
      "Handling industrial electrical equipment and safety procedures",
      "Supporting plant operations and ensuring compliance with safety standards"
    ],
    icon: "⚡"
  },
  {
    title: "Electrical Engineer",
    company: "Thannickkal Brothers / Full Bright Electricals",
    location: "MRF, Kottayam",
    date: "2023 – 2025",
    details: [
      "HT panel termination and glanding",
      "Substation routing (SS#2 to plant)",
      "LT electrical works and machinery connections",
      "Projects: Hospitals, hotels, bladder plant"
    ],
    icon: "🔌"
  },
  {
    title: "Electrical Supervisor",
    company: "Powerdrive Electrical Enterprises",
    date: "2022 – 2023",
    details: [
      "Site supervision across Kerala",
      "Projects: malls, hospitals, government works"
    ],
    icon: "👷"
  },
  {
    title: "Electrical Supervisor (Substation)",
    company: "Govt Guest House 11KV Substation, Ernakulam",
    date: "2019 – 2022",
    details: [
      "Substation maintenance",
      "Team coordination (5 members)",
      "VVIP visit electrical management"
    ],
    icon: "🏢"
  },
  {
    title: "Substation Operator Trainee",
    company: "KSEB Ltd (110KV Substation)",
    date: "2018 – 2019",
    details: [
      "Substation operations",
      "Equipment handling & invoicing"
    ],
    icon: "⚙️"
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative bg-[var(--bg-secondary)] pb-32">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Professional Experience</h2>
          <div className="w-24 h-1 bg-[var(--accent)] mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline center line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-transparent opacity-30 rounded-full" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
                className={`flex flex-col md:flex-row items-center justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Space on one side */}
                <div className="hidden md:block md:w-[45%]" />
                
                {/* Timeline Node */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-2 md:-translate-x-1/2 w-10 h-10 rounded-full glass border-2 border-[var(--accent)] flex items-center justify-center z-20 text-xl md:shadow-[0_0_15px_rgba(59,130,246,0.5)] bg-[var(--bg-primary)]">
                  {exp.icon}
                </div>

                {/* Content Card */}
                <div className="w-full md:w-[45%] ml-12 md:ml-0">
                  <div className="glass p-8 rounded-2xl border border-white/10 hover:-translate-y-2 transition-transform duration-300 relative group overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)] to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                    
                    <span className="inline-block px-3 py-1 rounded-full bg-[var(--bg-secondary)] text-[var(--accent)] text-xs font-bold mb-4 tracking-wider uppercase border border-[var(--accent)]/30">
                      {exp.date}
                    </span>
                    
                    <h3 className="text-2xl font-bold mb-2 text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {exp.title}
                    </h3>
                    
                    <h4 className="text-lg font-medium text-[var(--text-secondary)] mb-4 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                      {exp.company}
                      {exp.location && ` | ${exp.location}`}
                    </h4>
                    
                    <ul className="space-y-2 text-[var(--text-secondary)]">
                      {exp.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm">
                          <span className="text-[var(--accent)] mt-1 text-xs">▹</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

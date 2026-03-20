import { motion } from 'framer-motion';

const passions = [
  { name: "Reading", icon: "📖", color: "from-amber-400 to-orange-500" },
  { name: "Video Editing", icon: "🎬", color: "from-blue-400 to-blue-600" },
  { name: "Photo Editing", icon: "📸", color: "from-purple-400 to-pink-500" },
  { name: "Painting", icon: "🎨", color: "from-green-400 to-teal-500" },
  { name: "YouTube", icon: "▶️", color: "from-red-500 to-red-600" },
  { name: "Cricket", icon: "🏏", color: "from-yellow-400 to-yellow-600" }
];

const Passions = () => {
  return (
    <section id="passions" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Passions & Interests</h2>
          <div className="w-24 h-1 bg-[var(--accent)] mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {passions.map((passion, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, type: "spring" }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="glass aspect-square rounded-3xl flex flex-col items-center justify-center p-6 cursor-pointer border border-white/10 group relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${passion.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
              
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300 relative z-10 drop-shadow-lg">
                {passion.icon}
              </div>
              <h3 className="font-bold text-[var(--text-primary)] relative z-10 text-center text-sm md:text-base">
                {passion.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Passions;

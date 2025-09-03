import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gameModes } from '../data/serverData';

const GameModes: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  
  return (
    <section 
      ref={ref}
      className="py-20 bg-gradient-to-b from-[#0d1117] to-[#131c2a] relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#40E0D0] rounded-full opacity-10 blur-[100px]"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#00BFFF] rounded-full opacity-10 blur-[120px]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="text-white">Modes de </span> 
            <span className="text-[#40E0D0]">Jeu</span>
          </motion.h2>
          
          <motion.div 
            className="h-1 w-20 bg-[#40E0D0] mx-auto mb-6"
            initial={{ opacity: 0, width: 0 }}
            animate={isInView ? { opacity: 1, width: 80 } : { opacity: 0, width: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          ></motion.div>
          
          <motion.p 
            className="text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Explorez les différentes facettes du serveur Pulse Authority
            et trouvez votre style de jeu préféré.
          </motion.p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {gameModes.map((mode, index) => (
            <motion.div
              key={mode.id}
              className="relative group overflow-hidden rounded-xl shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="relative h-[400px] overflow-hidden">
                {/* Image overlay gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-transparent to-transparent z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#0d1117]/40 to-transparent z-10"></div>
                
                {/* Game mode image */}
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <img
                    src={mode.image}
                    alt={mode.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                
                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                  <h3 className="text-2xl font-bold text-white mb-2">{mode.title}</h3>
                  <p className="text-gray-300 mb-4">{mode.description}</p>
                  
                  <motion.button
                    className="bg-[#40E0D0] hover:bg-[#00BFFF] text-black font-medium py-2 px-4 rounded-full transition-colors duration-300 flex items-center opacity-0 group-hover:opacity-100"
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <span>En savoir plus</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </motion.button>
                  
                  {/* Animated progress line */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#40E0D0] to-[#00BFFF]"
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ delay: 0.5 + index * 0.2, duration: 0.8 }}
                  />
                </div>
                
                {/* Top badge */}
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full z-20 border border-[#40E0D0]/30">
                  <span className="text-[#40E0D0] text-sm font-medium">Mode #{mode.id}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <p className="text-white text-lg mb-6">
            Prêt à plonger dans l'aventure ? Rejoignez-nous dès maintenant !
          </p>
          <motion.button
            className="bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] hover:from-[#00BFFF] hover:to-[#40E0D0] text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg shadow-[#40E0D0]/20"
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(64, 224, 208, 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            Découvrir tous les modes
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default GameModes;

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { serverUpdates } from '../data/serverData';

const ServerUpdates: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  
  return (
    <section 
      ref={ref}
      className="py-20 bg-[#0d1117] relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-[#40E0D0] rounded-full opacity-5 blur-[120px]"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-[#00BFFF] rounded-full opacity-5 blur-[120px]"></div>
      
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
            <span className="text-white">Mises à </span> 
            <span className="text-[#40E0D0]">Jour</span>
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
            Suivez l'évolution constante de Pulse Authority et découvrez
            les nouvelles fonctionnalités et améliorations.
          </motion.p>
        </motion.div>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative pl-8 md:pl-0">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-[#40E0D0] via-[#00BFFF] to-[#40E0D0]/30"></div>
            <div className="md:hidden absolute left-0 top-0 h-full w-0.5 bg-gradient-to-b from-[#40E0D0] via-[#00BFFF] to-[#40E0D0]/30"></div>
            
            {/* Updates */}
            {serverUpdates.map((update, index) => (
              <motion.div 
                key={update.id}
                className="mb-12 relative"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              >
                {/* Date indicator and dot */}
                <div className={`md:absolute md:w-1/2 md:p-6 ${index % 2 === 0 ? 'md:left-0 md:pr-12 md:text-right' : 'md:right-0 md:pl-12 md:text-left'}`}>
                  <div className="hidden md:block absolute top-6 bg-[#0d1117] p-1.5 rounded-full border-4 border-[#40E0D0] z-10 
                    shadow-lg shadow-[#40E0D0]/20 
                    ${index % 2 === 0 ? 'right-0 transform translate-x-1/2' : 'left-0 transform -translate-x-1/2'}"
                  >
                    <div className="w-3 h-3 rounded-full bg-[#40E0D0]"></div>
                  </div>
                  
                  {/* Mobile dot */}
                  <div className="md:hidden absolute left-0 top-0 -translate-x-1/2 bg-[#0d1117] p-1 rounded-full border-2 border-[#40E0D0] z-10">
                    <div className="w-2 h-2 rounded-full bg-[#40E0D0]"></div>
                  </div>
                  
                  <div className={`md:hidden mb-2 flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-start'}`}>
                    <span className="text-[#40E0D0] font-semibold">{update.date}</span>
                    <span className="mx-2 text-[#40E0D0] opacity-60">•</span>
                    <span className="text-xs py-1 px-3 rounded-full bg-[#40E0D0]/10 text-[#40E0D0] font-medium">
                      v{update.version}
                    </span>
                  </div>
                  
                  <div className={`hidden md:flex md:items-center ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                    <span className="text-[#40E0D0] font-semibold">{update.date}</span>
                    <span className="mx-2 text-[#40E0D0] opacity-60">•</span>
                    <span className="text-xs py-1 px-3 rounded-full bg-[#40E0D0]/10 text-[#40E0D0] font-medium">
                      v{update.version}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className={`
                  bg-gradient-to-b from-[#131c2a] to-[#0d1117] 
                  p-6 rounded-lg border border-gray-800 shadow-lg 
                  md:w-1/2 
                  ${index % 2 === 0 ? 'md:ml-auto' : ''}
                `}>
                  <h3 className="text-xl font-bold text-white mb-2">{update.title}</h3>
                  <p className="text-gray-400 mb-4">{update.description}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {update.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="text-xs py-1 px-3 rounded-full bg-[#171f2e] text-[#40E0D0] font-medium border border-[#40E0D0]/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* View details button */}
                  <motion.button
                    className="mt-4 inline-flex items-center text-sm font-medium text-[#40E0D0] hover:text-white transition-colors duration-300"
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Voir les détails</span>
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </motion.button>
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
            <div className="bg-gradient-to-b from-[#131c2a] to-[#0d1117] p-6 rounded-xl border border-gray-800 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-2">Restez informé</h3>
              <p className="text-gray-400 mb-6">
                Recevez toutes les mises à jour directement dans votre boîte de réception.
              </p>
              <div className="flex flex-col md:flex-row gap-3 max-w-lg mx-auto">
                <input 
                  type="email" 
                  placeholder="Entrez votre email"
                  className="flex-grow py-3 px-4 rounded-full bg-[#0d1117] border border-gray-800 text-white focus:outline-none focus:border-[#40E0D0] transition-colors duration-300"
                />
                <motion.button
                  className="bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] hover:from-[#00BFFF] hover:to-[#40E0D0] text-black font-bold py-3 px-6 rounded-full transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  S'abonner
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServerUpdates;

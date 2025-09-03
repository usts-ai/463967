import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import CountUp from 'react-countup';
import { serverStats } from '../data/serverData';

const StatsCounter: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      className="py-16 relative bg-[#131c2a] overflow-hidden"
    >
      {/* Animated background gradients */}
      <motion.div
        className="absolute top-0 left-0 w-1/3 h-1/3 bg-[#40E0D0] rounded-full opacity-5 blur-[100px]"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 15,
          ease: "easeInOut",
        }}
      ></motion.div>
      <motion.div
        className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-[#00BFFF] rounded-full opacity-5 blur-[100px]"
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 12,
          ease: "easeInOut",
        }}
      ></motion.div>

      {/* Overlay with noise texture */}
      <div className="absolute inset-0 bg-[#131c2a] opacity-90 z-0"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serverStats.map((stat, index) => (
            <motion.div
              key={stat.id}
              className="bg-[#0d1117] border border-gray-800 rounded-xl p-6 shadow-lg relative overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-r from-[#40E0D0]/10 to-[#00BFFF]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              
              <div className="mb-4 inline-flex p-3 rounded-lg bg-[#40E0D0]/10 text-[#40E0D0]">
                {stat.icon === 'users' && (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                )}
                {stat.icon === 'clock' && (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                {stat.icon === 'code' && (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                )}
                {stat.icon === 'calendar' && (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                )}
              </div>

              <h3 className="text-xl font-bold text-white mb-1">{stat.title}</h3>
              
              <div className="text-3xl font-bold bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] bg-clip-text text-transparent">
                {isInView && (
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2.5}
                    separator=" "
                    useEasing={true}
                  />
                )}
              </div>
              
              <p className="mt-2 text-gray-400">{stat.description}</p>
              
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#40E0D0] to-[#00BFFF]"
                initial={{ width: 0 }}
                animate={isInView ? { width: "100%" } : { width: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 1, ease: "easeOut" }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { performanceData, playerActivity } from '../data/serverData';

const ServerPerformance: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip bg-[#0d1117] p-3 border border-gray-800 rounded-md shadow-lg">
          <p className="label text-white font-medium">{`${label}`}</p>
          {payload.map((entry: any, index: number) => (
            <p key={`item-${index}`} className="text-sm" style={{ color: entry.color }}>
              {`${entry.name}: ${entry.value}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <section 
      id="serveur" 
      ref={ref} 
      className="py-20 bg-gradient-to-b from-[#171f2e] to-[#0d1117] relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-[#40E0D0] opacity-5 blur-[100px]"></div>
      <div className="absolute bottom-40 left-10 w-80 h-80 rounded-full bg-[#00BFFF] opacity-5 blur-[120px]"></div>
      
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
            <span className="text-white">Performances du </span> 
            <span className="text-[#40E0D0]">Serveur</span>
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
            Suivez en temps réel les métriques de performance de notre serveur FiveM optimisé
            pour une expérience de jeu fluide et sans latence.
          </motion.p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Performance Chart */}
          <motion.div
            className="bg-[#131c2a] rounded-xl border border-gray-800 shadow-xl p-6"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold text-white mb-6">Métriques de Performance</h3>
            <div className="h-[300px] sm:h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={performanceData}
                  margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e2a3a" />
                  <XAxis dataKey="nom" stroke="#8b9cb3" />
                  <YAxis stroke="#8b9cb3" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="FPS"
                    stroke="#40E0D0"
                    strokeWidth={2}
                    dot={{ r: 4, strokeWidth: 2 }}
                    activeDot={{ r: 6, strokeWidth: 0, fill: '#40E0D0', stroke: '#fff' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Latence"
                    stroke="#00BFFF"
                    strokeWidth={2}
                    dot={{ r: 4, strokeWidth: 2 }}
                    activeDot={{ r: 6, strokeWidth: 0, fill: '#00BFFF', stroke: '#fff' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="CPU"
                    stroke="#9B59B6"
                    strokeWidth={2}
                    dot={{ r: 4, strokeWidth: 2 }}
                    activeDot={{ r: 6, strokeWidth: 0, fill: '#9B59B6', stroke: '#fff' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="bg-[#0d1117] p-3 rounded-lg border border-gray-800">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#40E0D0] rounded-full mr-2"></div>
                  <p className="text-gray-400 text-sm">FPS</p>
                </div>
                <p className="text-white text-lg font-bold">75 moy.</p>
              </div>
              <div className="bg-[#0d1117] p-3 rounded-lg border border-gray-800">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#00BFFF] rounded-full mr-2"></div>
                  <p className="text-gray-400 text-sm">Latence</p>
                </div>
                <p className="text-white text-lg font-bold">7ms</p>
              </div>
              <div className="bg-[#0d1117] p-3 rounded-lg border border-gray-800">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#9B59B6] rounded-full mr-2"></div>
                  <p className="text-gray-400 text-sm">CPU</p>
                </div>
                <p className="text-white text-lg font-bold">22%</p>
              </div>
            </div>
          </motion.div>
          
          {/* Player Activity Chart */}
          <motion.div
            className="bg-[#131c2a] rounded-xl border border-gray-800 shadow-xl p-6"
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 className="text-xl font-bold text-white mb-6">Activité des Joueurs</h3>
            <div className="h-[300px] sm:h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={playerActivity}
                  margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
                >
                  <defs>
                    <linearGradient id="colorPlayers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#40E0D0" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#40E0D0" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e2a3a" />
                  <XAxis dataKey="mois" stroke="#8b9cb3" />
                  <YAxis stroke="#8b9cb3" />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="joueurs"
                    stroke="#40E0D0"
                    fillOpacity={1}
                    fill="url(#colorPlayers)"
                    strokeWidth={2}
                    activeDot={{ r: 6, strokeWidth: 0, fill: '#40E0D0', stroke: '#fff' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 flex justify-between">
              <div className="bg-[#0d1117] p-3 rounded-lg border border-gray-800 flex-grow mr-4">
                <p className="text-gray-400 text-sm mb-1">Pic de joueurs</p>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-[#40E0D0] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 11l7-7 7 7M5 19l7-7 7 7" />
                  </svg>
                  <p className="text-white text-lg font-bold">1300 joueurs</p>
                </div>
              </div>
              <div className="bg-[#0d1117] p-3 rounded-lg border border-gray-800 flex-grow">
                <p className="text-gray-400 text-sm mb-1">Croissance mensuelle</p>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-[#40E0D0] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <p className="text-white text-lg font-bold">+6.2%</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Server Status Indicators */}
          <motion.div
            className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            {/* Server Status */}
            <div className="bg-[#131c2a] rounded-xl border border-gray-800 shadow-xl p-6 flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500/20 to-green-600/20 rounded-full flex items-center justify-center mr-4">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h4 className="text-lg font-bold text-white">Serveur en ligne</h4>
                <p className="text-gray-400">Uptime: 99.8%</p>
              </div>
            </div>
            
            {/* Current Players */}
            <div className="bg-[#131c2a] rounded-xl border border-gray-800 shadow-xl p-6">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-white">Joueurs connectés</h4>
                <span className="bg-[#40E0D0] text-black text-xs font-bold px-2 py-1 rounded-full">En direct</span>
              </div>
              <div className="flex items-center justify-center my-3">
                <div className="text-4xl font-bold text-white">62</div>
                <div className="text-2xl text-gray-400 ml-2">/ 64</div>
              </div>
              <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#40E0D0] to-[#00BFFF]"
                  initial={{ width: "0%" }}
                  animate={{ width: "97%" }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                ></motion.div>
              </div>
            </div>
            
            {/* Update Status */}
            <div className="bg-[#131c2a] rounded-xl border border-gray-800 shadow-xl p-6">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-white">Dernière mise à jour</h4>
                <span className="bg-[#00BFFF]/20 text-[#00BFFF] text-xs font-bold px-2 py-1 rounded-full">v2.4.1</span>
              </div>
              <p className="text-gray-400 mt-2">15 août 2025 - Nouveau système d'inventaire</p>
              <div className="mt-3 flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-green-500">À jour</p>
              </div>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <motion.button
            className="bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] hover:from-[#00BFFF] hover:to-[#40E0D0] text-white font-bold py-3 px-8 rounded-full transition-all duration-300"
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 15px rgba(64, 224, 208, 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            Consulter les logs du serveur
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServerPerformance;

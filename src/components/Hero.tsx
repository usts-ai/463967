import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
  };

  // Particle effect for background
  useEffect(() => {
    const canvas = document.getElementById('hero-canvas') as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
    }[] = [];

    const createParticles = () => {
      for (let i = 0; i < 100; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          color: '#40E0D0',
          alpha: Math.random() * 0.5 + 0.1
        });
      }
    };

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, index) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0 || particle.x > canvas.width) {
          particle.speedX = -particle.speedX;
        }

        if (particle.y < 0 || particle.y > canvas.height) {
          particle.speedY = -particle.speedY;
        }

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(64, 224, 208, ${particle.alpha})`;
        ctx.fill();
      });

      // Draw connections
      particles.forEach((particleA, i) => {
        particles.slice(i + 1).forEach((particleB) => {
          const dx = particleA.x - particleB.x;
          const dy = particleA.y - particleB.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(particleA.x, particleA.y);
            ctx.lineTo(particleB.x, particleB.y);
            ctx.strokeStyle = `rgba(64, 224, 208, ${0.2 * (1 - distance / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(animateParticles);
    };

    createParticles();
    animateParticles();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0d1117] to-[#171f2e]">
      {/* Particles background */}
      <canvas id="hero-canvas" className="absolute inset-0"></canvas>
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d1117] via-transparent to-[#0d1117] opacity-90"></div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left column - Text content */}
          <motion.div className="w-full md:w-7/12 text-center md:text-left" variants={itemVariants}>
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              variants={itemVariants}
            >
              <span className="text-[#40E0D0]">Pulse Authority</span>
              <span className="block text-white mt-2">L'expérience ultime <br />FiveM RP française</span>
            </motion.h1>
            
            <motion.p 
              className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed"
              variants={itemVariants}
            >
              Découvrez un serveur optimisé avec des scripts exclusifs, 
              un gameplay fluide et une communauté passionnée. 
              Immergez-vous dans une expérience roleplay sans précédent.
            </motion.p>
            
            <motion.div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start" variants={itemVariants}>
              <motion.button
                className="bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg shadow-[#40E0D0]/20"
                whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(64, 224, 208, 0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                Rejoindre le serveur
              </motion.button>
              
              <motion.button
                className="bg-transparent border-2 border-[#40E0D0] text-white font-bold py-3 px-8 rounded-full transition-all duration-300"
                whileHover={{ scale: 1.05, borderColor: "#00BFFF", color: "#00BFFF" }}
                whileTap={{ scale: 0.95 }}
              >
                Discord communautaire
              </motion.button>
            </motion.div>
            
            <motion.div 
              className="mt-12 flex flex-wrap justify-center md:justify-start gap-6"
              variants={itemVariants}
            >
              <div className="flex items-center">
                <div className="bg-[#40E0D0] bg-opacity-20 p-2 rounded-full mr-3">
                  <svg className="w-6 h-6 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                  </svg>
                </div>
                <span className="text-white font-medium">+1250 joueurs actifs</span>
              </div>
              
              <div className="flex items-center">
                <div className="bg-[#40E0D0] bg-opacity-20 p-2 rounded-full mr-3">
                  <svg className="w-6 h-6 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <span className="text-white font-medium">Scripts optimisés</span>
              </div>
              
              <div className="flex items-center">
                <div className="bg-[#40E0D0] bg-opacity-20 p-2 rounded-full mr-3">
                  <svg className="w-6 h-6 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <span className="text-white font-medium">Mises à jour régulières</span>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right column - 3D rotating server showcase */}
          <motion.div 
            className="w-full md:w-5/12"
            variants={itemVariants}
          >
            <div className="relative perspective-1000">
              <motion.div 
                className="w-full h-[500px] relative shadow-2xl shadow-[#40E0D0]/10 rounded-xl overflow-hidden border-2 border-[#40E0D0]/30"
                animate={{ 
                  rotateY: [0, 5, 0, -5, 0],
                  rotateX: [0, 3, 0, -3, 0]
                }}
                transition={{ 
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 10,
                  ease: "easeInOut"
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#0d1117]/90 via-transparent to-[#0d1117]/90 z-10"></div>
                <motion.img
                  src="https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                  className="absolute inset-0 w-full h-full object-cover"
                  alt="Serveur FiveM GTA RP"
                />
                <div className="absolute inset-x-0 top-0 flex justify-between items-center p-4 bg-gradient-to-b from-[#0d1117] to-transparent z-20">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-green-500 mr-2 animate-pulse"></div>
                    <span className="text-white font-medium">Pulse Authority RP</span>
                  </div>
                  <div className="text-white">
                    <span className="bg-[#40E0D0] text-black text-xs font-bold px-2 py-1 rounded-full">
                      64 / 64 joueurs
                    </span>
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0d1117] to-transparent z-20">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "85%" }}
                    transition={{ duration: 2, ease: "easeInOut", delay: 1.5 }}
                    className="h-2 bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] rounded-full"
                  >
                    <div className="absolute -right-2 -top-1 w-4 h-4 bg-white rounded-full shadow-lg shadow-[#40E0D0]/50"></div>
                  </motion.div>
                  <p className="text-white text-sm mt-2">Chargement de l'expérience roleplay...</p>
                </div>
              </motion.div>
              
              {/* Floating elements */}
              <motion.div
                className="absolute -right-10 -bottom-10 w-24 h-24 bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] rounded-2xl"
                animate={{ 
                  rotate: [0, 180],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 20,
                  ease: "easeInOut"
                }}
                style={{ filter: "blur(40px)", opacity: 0.4 }}
              />
              <motion.div
                className="absolute -left-10 -top-10 w-32 h-32 bg-gradient-to-r from-purple-500 to-[#00BFFF] rounded-full"
                animate={{ 
                  rotate: [180, 0],
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 15,
                  ease: "easeInOut"
                }}
                style={{ filter: "blur(50px)", opacity: 0.3 }}
              />
            </div>
          </motion.div>
        </motion.div>
        
        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <span className="text-gray-400 text-sm mb-2">Découvrir plus</span>
          <motion.div
            className="w-6 h-10 border-2 border-[#40E0D0] rounded-full flex justify-center p-1"
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <motion.div
              className="w-2 h-2 bg-[#40E0D0] rounded-full"
              animate={{ y: [0, 16, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;

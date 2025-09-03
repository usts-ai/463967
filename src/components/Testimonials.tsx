import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { testimonials } from '../data/serverData';

const Testimonials: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  const [activeIndex, setActiveIndex] = useState(0);
  
  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };
  
  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };
  
  return (
    <section 
      ref={ref}
      className="py-20 bg-gradient-to-b from-[#171f2e] to-[#131c2a] relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-40 left-20 w-72 h-72 bg-[#40E0D0] rounded-full opacity-5 blur-[100px]"></div>
      <div className="absolute -bottom-20 right-40 w-80 h-80 bg-[#00BFFF] rounded-full opacity-5 blur-[120px]"></div>
      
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
            <span className="text-white">Ce que disent </span> 
            <span className="text-[#40E0D0]">nos joueurs</span>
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
            Découvrez l'expérience vécue par notre communauté de joueurs
            passionnés sur le serveur Pulse Authority.
          </motion.p>
        </motion.div>
        
        <div className="relative max-w-5xl mx-auto">
          {/* Desktop testimonial slider */}
          <div className="hidden md:block">
            <div className="relative">
              <motion.div 
                className="relative flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                {testimonials.map((testimonial, index) => {
                  // Calculate position based on active index
                  let position = index - activeIndex;
                  if (position >= testimonials.length / 2) position -= testimonials.length;
                  if (position < -testimonials.length / 2) position += testimonials.length;
                  
                  const isActive = index === activeIndex;
                  const isNext = (activeIndex + 1) % testimonials.length === index;
                  const isPrev = activeIndex === 0 ? index === testimonials.length - 1 : index === activeIndex - 1;
                  
                  return (
                    <motion.div
                      key={testimonial.id}
                      className={`absolute max-w-lg transition-all duration-500 ${
                        isActive ? 'z-20 opacity-100 scale-100' : 
                        isNext || isPrev ? 'z-10 opacity-60 scale-90' : 
                        'opacity-0 scale-80'
                      }`}
                      animate={{
                        x: position === 0 ? 0 : position > 0 ? 300 : -300,
                        rotateY: position === 0 ? 0 : position > 0 ? 10 : -10,
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      <div className={`bg-gradient-to-b from-[#0d1117] to-[#131c2a] p-8 rounded-xl shadow-xl border ${
                        isActive ? 'border-[#40E0D0]/30' : 'border-gray-800'
                      }`}>
                        <div className="flex items-center mb-6">
                          <div className="w-16 h-16 rounded-full overflow-hidden mr-4 border-2 border-[#40E0D0]">
                            <img 
                              src={testimonial.avatar} 
                              alt={testimonial.name}
                              className="w-full h-full object-cover" 
                            />
                          </div>
                          <div>
                            <h4 className="text-xl font-bold text-white">{testimonial.name}</h4>
                            <p className="text-[#40E0D0]">{testimonial.role}</p>
                          </div>
                        </div>
                        
                        <div className="relative">
                          <svg className="absolute -top-4 -left-2 w-8 h-8 text-[#40E0D0] opacity-30" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                          </svg>
                          <p className="text-gray-300 mb-6 italic relative z-10 pl-6">
                            "{testimonial.content}"
                          </p>
                        </div>
                        
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <svg
                              key={i}
                              className={`w-5 h-5 ${
                                i < testimonial.rating ? 'text-[#40E0D0]' : 'text-gray-600'
                              }`}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
              
              {/* Navigation buttons */}
              <motion.button
                className="absolute top-1/2 -left-8 transform -translate-y-1/2 w-12 h-12 rounded-full bg-[#0d1117] border border-gray-800 flex items-center justify-center text-white hover:bg-[#40E0D0] hover:text-black transition-colors duration-300 z-30"
                onClick={handlePrev}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>
              
              <motion.button
                className="absolute top-1/2 -right-8 transform -translate-y-1/2 w-12 h-12 rounded-full bg-[#0d1117] border border-gray-800 flex items-center justify-center text-white hover:bg-[#40E0D0] hover:text-black transition-colors duration-300 z-30"
                onClick={handleNext}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
              
              {/* Indicator dots */}
              <div className="flex justify-center mt-8">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    className={`w-3 h-3 rounded-full mx-1 ${
                      activeIndex === index ? 'bg-[#40E0D0]' : 'bg-gray-700'
                    }`}
                    onClick={() => setActiveIndex(index)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* Mobile testimonial stack */}
          <div className="md:hidden space-y-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className="bg-[#0d1117] p-6 rounded-xl shadow-lg border border-gray-800"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden mr-4 border-2 border-[#40E0D0]">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-[#40E0D0]">{testimonial.role}</p>
                  </div>
                </div>
                
                <p className="text-gray-300 mb-4 text-sm">
                  "{testimonial.content}"
                </p>
                
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating ? 'text-[#40E0D0]' : 'text-gray-600'
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <p className="text-white text-lg mb-6">
            Rejoignez plus de 1,250 joueurs et créez votre propre histoire !
          </p>
          <motion.button
            className="bg-transparent border-2 border-[#40E0D0] hover:bg-[#40E0D0] hover:text-black text-white transition-all duration-300 font-bold py-3 px-8 rounded-full"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Laisser un avis
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;

"use client";
// components/Advantage.tsx
import { motion } from 'framer-motion';

const Advantage = () => {
  const advantages = [
    "Dedicated local team providing personalised care",
    "Hairline designs tailored for the Kalavasal community",
    "High graft survival rate of 90 to 95 percent",
    "Hygienic safe and comfortable procedures",
    "Thousands of local success stories",
    "4.9 out of 5 Google rating for patient satisfaction"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 25,
      scale: 0.98
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 20,
        mass: 0.9
      }
    }
  };

  return (
      <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>

    <section className="py-10 max-[420px]:py-5 bg-white relative overflow-hidden" style={{fontFamily: "'Outfit', sans-serif"}}>
      {/* Sophisticated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Professional grid pattern */}
        <div 
          className="absolute inset-0 opacity-3"
          style={{
            backgroundImage: `linear-gradient(rgba(30, 30, 30, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 30, 30, 0.03) 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        ></div>

        {/* Subtle geometric accents */}
        <motion.div 
          className="absolute top-32 right-24 w-64 h-64 rounded-full opacity-2 blur-3xl"
          style={{ backgroundColor: '#ea2629' }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.02, 0.04, 0.02]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        ></motion.div>
        
        <motion.div 
          className="absolute bottom-40 left-32 w-48 h-48 opacity-2 blur-2xl"
          style={{ 
            backgroundColor: '#e2e2e2',
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.05, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        ></motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Professional header section */}
        <motion.div
          className="text-center max-[420px]:mb-5 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.6,
            ease: "easeOut"
          }}
        >
         
            <h2 
              className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-3 relative"
              style={{ color: '#1e1e1e' }}
            >
                 <motion.h2 
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 sm:mb-5 md:mb-6 lg:mb-8 text-gray-900 relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.8,
            type: "spring",
            stiffness: 80,
            damping: 15
          }}
        >
          <span className="relative inline-block">
            Why Choose Adgro Kalavasal
            <motion.div 
              className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-red-600 to-red-400 rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
            ></motion.div>
          </span>
        </motion.h2>
             
            </h2>
              <motion.p
            className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
             Hair restoration with expert care and personalized treatment plans.
          </motion.p>
       
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {advantages.map((advantage, index) => (
            <motion.div 
              key={index}
              className="group relative"
              variants={cardVariants}
            >
              {/* Professional card container */}
              <motion.div
                className="relative bg-white p-8 lg:p-10 rounded-3xl border border-opacity-8 shadow-sm hover:shadow-2xl transition-all duration-500"
                style={{ 
                  borderColor: '#e2e2e2',
                  boxShadow: '0 2px 20px rgba(30, 30, 30, 0.04)'
                }}
                whileHover={{ 
                  y: -12,
                  scale: 1.02,
                  boxShadow: '0 20px 60px rgba(30, 30, 30, 0.12)',
                  transition: { duration: 0.4, ease: "easeOut" }
                }}
              >
                {/* Professional accent border */}
                <div 
                  className="absolute left-0 top-8 bottom-8 w-1 rounded-r-full transition-all duration-500 group-hover:w-2"
                  style={{ backgroundColor: '#ea2629' }}
                ></div>

                {/* Card number */}
                <motion.div 
                  className="absolute -top-4 -right-4 w-12 h-12 rounded-2xl flex items-center justify-center font-medium text-sm shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-400"
                  style={{ 
                    backgroundColor: '#ea2629',
                    color: 'white'
                  }}
                  whileHover={{ 
                    scale: 1.1,
                    rotate: 5
                  }}
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.div>

                {/* Content */}
                <div className="flex items-start relative z-10">
                  {/* Professional icon treatment */}
                  <motion.div
                    className="relative mr-6 flex-shrink-0 p-3 rounded-2xl transition-all duration-400"
                    style={{ backgroundColor: 'rgba(234, 38, 41, 0.08)' }}
                    whileHover={{
                      backgroundColor: 'rgba(234, 38, 41, 0.12)',
                      scale: 1.05
                    }}
                  >
                    <svg 
                      className="h-7 w-7 transition-all duration-300" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="#ea2629"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </motion.div>
                  
                  {/* Professional typography */}
                  <div className="flex-1">
                    <motion.p 
                      className="text-lg font-normal leading-relaxed tracking-wide"
                      style={{ color: '#1e1e1e' }}
                      whileHover={{
                        x: 2,
                        transition: { duration: 0.2 }
                      }}
                    >
                      {advantage}
                    </motion.p>
                  </div>
                </div>

                {/* Subtle hover overlay */}
                <motion.div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(135deg, rgba(234, 38, 41, 0.01) 0%, rgba(226, 226, 226, 0.02) 100%)'
                  }}
                ></motion.div>

                {/* Professional shine effect */}
                <motion.div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100"
                  style={{
                    background: 'linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%)'
                  }}
                  animate={{ 
                    x: ["-100%", "200%"] 
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 4,
                    ease: "easeInOut"
                  }}
                ></motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

      
      </div>
    </section>
    </>
  );
};

export default Advantage;
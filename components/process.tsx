"use client";
import { motion } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';

const ProcessTimeline = () => {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
     <>
     <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
    <div className="py-6 md:py-8 px-4 bg-[#e2e2e2]" ref={sectionRef} style={{fontFamily: "'Outfit', sans-serif"}}>
      <div className="max-w-6xl mx-auto">
         <motion.h2 
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16 text-gray-900 relative"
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
            How It Works
            <motion.div 
              className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-red-600 to-red-400 rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
            ></motion.div>
          </span>
        </motion.h2>
        
        {/* Desktop Timeline (horizontal) */}
        <div className="hidden md:block relative">
          {/* Main connecting line with animated progress */}
          <div className="absolute left-16 right-16 top-12 h-1 bg-gray-300 z-0">
            <div 
              className="h-full bg-[#ea2629] transition-all duration-1000 ease-out"
              style={{ width: inView ? '100%' : '0%' }}
            ></div>
          </div>
          
          <div className="grid grid-cols-4 gap-8 relative z-10">
            {[
              { number: 1, title: "Consultation", desc: "Personal assessment and treatment plan", icon: "M12 16v-4m0-4h.01M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10z" },
              { number: 2, title: "Procedure", desc: "Performed by experienced surgeons", icon: "M12 11v5m0 0l2-2m-2 2l-2-2m6-7a2 2 0 11-4 0 2 2 0 014 0zM6 21a2 2 0 100-4 2 2 0 000 4z" },
              { number: 3, title: "Recovery", desc: "Safe comfortable minimal downtime", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
              { number: 4, title: "Results", desc: "Natural permanent growth", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" }
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white border-4 border-[#ea2629] flex items-center justify-center text-[#1e1e1e] text-xl md:text-2xl font-bold shadow-lg mb-4 relative">
                  <div className="absolute -top-1 -right-1 w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#ea2629] flex items-center justify-center text-white text-sm md:text-base">
                    {item.number}
                  </div>
                  <svg className="w-8 h-8 md:w-10 md:h-10 text-[#ea2629]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d={item.icon} />
                  </svg>
                </div>
                <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg text-center">
                  <h3 className="text-lg md:text-xl font-bold text-[#1e1e1e] mb-2">{item.title}</h3>
                  <p className="text-sm md:text-base text-[#1e1e1e]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline (vertical) */}
        <div className="md:hidden relative">
          {/* Vertical connecting line */}
          <div className="absolute left-6 top-4 bottom-4 w-1 bg-gray-300 z-0">
            <div 
              className="w-full bg-[#ea2629] transition-all duration-1000 ease-out"
              style={{ height: inView ? '100%' : '0%' }}
            ></div>
          </div>
          
          <div className="space-y-8 relative z-10 pl-16">
            {[
              { number: 1, title: "Consultation", desc: "Personal assessment and treatment plan", icon: "M12 16v-4m0-4h.01M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10z" },
              { number: 2, title: "Procedure", desc: "Performed by experienced surgeons", icon: "M12 11v5m0 0l2-2m-2 2l-2-2m6-7a2 2 0 11-4 0 2 2 0 014 0zM6 21a2 2 0 100-4 2 2 0 000 4z" },
              { number: 3, title: "Recovery", desc: "Safe comfortable minimal downtime", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
              { number: 4, title: "Results", desc: "Natural permanent growth", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" }
            ].map((item, index) => (
              <div key={index} className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-white border-4 border-[#ea2629] flex items-center justify-center text-[#1e1e1e] font-bold shadow-lg relative -ml-16 flex-shrink-0">
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#ea2629] flex items-center justify-center text-white text-xs">
                    {item.number}
                  </div>
                  <svg className="w-6 h-6 text-[#ea2629]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d={item.icon} />
                  </svg>
                </div>
                <div className="bg-white rounded-2xl p-4 shadow-lg ml-4 flex-1">
                  <h3 className="text-lg font-bold text-[#1e1e1e] mb-1">{item.title}</h3>
                  <p className="text-sm text-[#1e1e1e]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default ProcessTimeline;
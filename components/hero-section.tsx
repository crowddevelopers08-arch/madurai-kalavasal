"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';

const Hero = () => {
  return (
    <> 
    
    
    <section className="relative min-h-screen flex items-center bg-gradient-to-r from-gray-50 to-gray-100 overflow-hidden mt-[40px]"style={{fontFamily: "'Outfit', sans-serif"}}>
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 left-4 md:top-20 md:left-10 w-48 h-48 md:w-72 md:h-72 bg-red-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-20 right-4 md:top-40 md:right-10 w-48 h-48 md:w-72 md:h-72 bg-red-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-12 left-10 md:-bottom-8 md:left-20 w-48 h-48 md:w-72 md:h-72 bg-red-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 max-[420px]:gap-3 md:gap-10">
          {/* Left Content */}
          <motion.div 
            className="w-full lg:w-1/2 text-center lg:text-left"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl max-[420px]:mb-2 max-[375px]:text-[22px] font-bold mb-4 md:mb-6 text-gray-900"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Hair Transplants for Just <span className="text-red-600">₹99,999/-</span> with Customized Graft Count & Long-lasting Results
            </motion.h1>
            <motion.p 
              className="text-lg sm:text-xl md:text-2xl mb-6 md:mb-8 text-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Join 8000+ patients who have undergone our advanced, clinically tested treatments at Kalavasal.
            </motion.p>
            <a href="#form">
            <motion.button 
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-full text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-red-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              Book Your Free Consultation
            </motion.button>
            </a>
          </motion.div>
          
          {/* Right Image with Advanced Design */}
          <motion.div 
            className="w-full lg:w-1/2 relative mt-8 lg:mt-0"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px]">
              {/* Main image container */}
              <div className="absolute inset-0 rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl lg:shadow-2xl">
                {/* Replace with your actual image */}
                <div className="w-full h-full relative">
                  <Image
                    src="hairrrr.png" // Replace with your image path
                    alt="Hair transplant results at Kalavasal"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Image overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
              
              {/* Floating elements */}
              <motion.div 
                className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-white rounded-full shadow-md lg:shadow-lg flex items-center justify-center z-10"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                <div className="text-center">
                  <span className="block text-lg sm:text-xl lg:text-2xl font-bold text-red-600">8K+</span>
                  <span className="text-xs text-gray-600">Patients</span>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-white rounded-lg shadow-md lg:shadow-lg flex items-center justify-center z-10"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: 1 }}
              >
                <div className="text-center">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 mx-auto text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-xs max-[420px]:text-[10px] text-gray-600">Confidence</span>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute top-1/2 -right-4 sm:-right-6 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-white rounded-lg shadow-md lg:shadow-lg flex items-center justify-center z-10"
                animate={{ rotate: [0, 5, 0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 5 }}
              >
                <div className="text-center">
                  <svg className="w-5 h-5 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mx-auto text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span className="text-xs text-gray-600">Safe</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
       <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
      {/* Custom animation styles */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        @media (max-width: 640px) {
          @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(15px, -25px) scale(1.1); }
            66% { transform: translate(-10px, 10px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
        }
      `}</style>
    </section>
    </>
  );
};

export default Hero;
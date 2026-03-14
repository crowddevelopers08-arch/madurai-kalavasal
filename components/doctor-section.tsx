"use client";
import { motion } from 'framer-motion';
import { useState, useRef, useEffect, SetStateAction } from 'react';
import { ChevronLeft, ChevronRight, Play, MapPin, Star, Users, Award } from 'lucide-react';

const Trust = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState({});
  const [autoPlay, setAutoPlay] = useState(true);
  const videoRefs = useRef({});
  const carouselIntervalRef = useRef(null);

  const stats = [
    { 
      value: "90–95%", 
      label: "graft survival", 
      icon: Users,
      color: "from-red-500 to-red-600"
    },
    { 
      value: "500+", 
      label: "successful transplants", 
      icon: Award,
      color: "from-gray-700 to-gray-800"
    }
  ];

  // Updated with your YouTube videos
  const testimonialVideos = [
    {
      id: "AdtPF4As8yo",
      title: "Patient Success Story - Hair Restoration Journey",
      thumbnail: "https://img.youtube.com/vi/AdtPF4As8yo/maxresdefault.jpg"
    },
    {
      id: "r6GtCzswGFM",
      title: "Life-Changing Hair Transplant Experience",
      thumbnail: "https://img.youtube.com/vi/r6GtCzswGFM/maxresdefault.jpg"
    },
    {
      id: "fxBvnLPPATY",
      title: "Natural Results That Changed My Confidence",
      thumbnail: "https://img.youtube.com/vi/fxBvnLPPATY/maxresdefault.jpg"
    }
  ];

  const beforeAfterGallery = [
    {
      before: "one.png",
      after: "two.png",
      age: "32",
      procedure: "FUE Hair Transplant"
    },
    {
      before: "four.png",
      after: "three.png",
      age: "28",
      procedure: "DHI Technique"
    },
    {
      before: "five.png",
      after: "six.png",
      age: "35",
      procedure: "Beard Transplant"
    },
    {
      before: "seven.png",
      after: "eight.png",
      age: "29",
      procedure: "Eyebrow Restoration"
    }
  ];

  // Set up auto-scroll interval
  useEffect(() => {
    if (autoPlay) {
      carouselIntervalRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % beforeAfterGallery.length);
      }, 4000);
    }
    
    return () => {
      if (carouselIntervalRef.current) {
        clearInterval(carouselIntervalRef.current);
      }
    };
  }, [autoPlay, beforeAfterGallery.length]);

  const handleVideoPlay = (videoId: string) => {
    setIsPlaying(prev => ({ ...prev, [videoId]: true }));
  };

  const nextSlide = () => {
    // Pause auto-play when user manually navigates
    setAutoPlay(false);
    if (carouselIntervalRef.current) {
      clearInterval(carouselIntervalRef.current);
    }
    
    setCurrentSlide((prev) => (prev + 1) % beforeAfterGallery.length);
    
    // Resume auto-play after a delay
    setTimeout(() => setAutoPlay(true), 5000);
  };

  const prevSlide = () => {
    // Pause auto-play when user manually navigates
    setAutoPlay(false);
    if (carouselIntervalRef.current) {
      clearInterval(carouselIntervalRef.current);
    }
    
    setCurrentSlide((prev) => (prev - 1 + beforeAfterGallery.length) % beforeAfterGallery.length);
    
    // Resume auto-play after a delay
    setTimeout(() => setAutoPlay(true), 5000);
  };

  const goToSlide = (index: SetStateAction<number>) => {
    // Pause auto-play when user manually navigates
    setAutoPlay(false);
    if (carouselIntervalRef.current) {
      clearInterval(carouselIntervalRef.current);
    }
    
    setCurrentSlide(index);
    
    // Resume auto-play after a delay
    setTimeout(() => setAutoPlay(true), 5000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <>
     <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
    <section className="py-6 sm:py-8 md:py-10 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden"style={{fontFamily: "'Outfit', sans-serif"}}>
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 sm:-top-40 sm:-right-40 w-60 h-60 sm:w-80 sm:h-80 bg-gradient-to-br from-red-100 to-red-50 rounded-full opacity-20"></div>
        <div className="absolute -bottom-20 -left-20 sm:-bottom-40 sm:-left-40 w-60 h-60 sm:w-80 sm:h-80 bg-gradient-to-br from-gray-100 to-gray-50 rounded-full opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          className="text-center mb-6 md:mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-6 sm:mb-8 md:mb-10 text-gray-900 relative"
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
              Real Patients Real Transformations
              <motion.div 
                className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-red-600 to-red-400 rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
              ></motion.div>
            </span>
          </motion.h2>
          
          <motion.p
            className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Witness the life-changing journeys of our patients through their own words and remarkable transformations
          </motion.p>
        </motion.div>
        
        {/* Stats Section */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-8 md:mb-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div 
                key={index}
                className="relative group"
                variants={itemVariants}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-xl sm:rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>
                <div className="relative bg-white/80 backdrop-blur-sm p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-gray-200/50 text-center shadow-xl hover:shadow-2xl transition-all duration-500 group-hover:scale-[1.02]">
                  <div className="flex items-center justify-center mb-4">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center shadow-lg`}>
                      <IconComponent className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                  </div>
                  <div className={`text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                    {stat.value}
                  </div>
                  <div className="text-gray-700 text-base sm:text-lg font-medium">{stat.label}</div>
                  <div className="flex justify-center mt-3 sm:mt-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
        
        {/* Video Testimonials */}
        <motion.div 
          className="mb-8 md:mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="text-center mb-4 sm:mb-5 md:mb-6">
            <motion.h2 
            className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-6 sm:mb-4 md:mb-5 text-gray-900 relative"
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
             Patient Video Testimonials
              <motion.div 
                className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-red-600 to-red-400 rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
              ></motion.div>
            </span>
          </motion.h2>
            <p className="text-gray-600 text-sm sm:text-base">Hear directly from our patients about their transformational experiences</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
            {testimonialVideos.map((video, index) => (
              <motion.div 
                key={video.id}
                className="group relative overflow-hidden rounded-xl sm:rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="relative h-64 sm:h-72 md:h-80 bg-gradient-to-br from-gray-900 to-gray-700 rounded-xl sm:rounded-2xl overflow-hidden">
                  {!isPlaying[video.id] ? (
                    <>
                      <img 
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <button
                        onClick={() => handleVideoPlay(video.id)}
                        className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                      >
                        <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-red-600 rounded-full flex items-center justify-center shadow-2xl group-hover:bg-red-700 transition-colors duration-300">
                          <Play className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white ml-1" fill="currentColor" />
                        </div>
                      </button>
                      <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                        <h4 className="text-white font-semibold text-xs sm:text-sm leading-tight">{video.title}</h4>
                      </div>
                    </>
                  ) : (
                    <iframe
                      src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
                      title={video.title}
                      className="w-full h-full rounded-xl sm:rounded-2xl"
                      frameBorder="0"
                      allowFullScreen
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Before-After Carousel */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="text-center mb-4 sm:mb-5 md:mb-6">
                <motion.h2 
            className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-6 sm:mb-4 md:mb-5 text-gray-900 relative"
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
            Before & After Gallery
              <motion.div 
                className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-red-600 to-red-400 rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
              ></motion.div>
            </span>
          </motion.h2>
            <p className="text-gray-600 text-sm sm:text-base">Results may vary for each individual. Not a guarantee of outcome.</p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-xl lg:shadow-2xl bg-white">
              <div className="relative">
                <div 
                  className="flex transition-transform duration-700 ease-in-out"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {beforeAfterGallery.map((item, index) => (
                    <div key={index} className="w-full flex-shrink-0">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                        {/* Before */}
                        <div className="relative group">
                          <img 
                            src={item.before}
                            alt={`Before - ${item.procedure}`}
                            className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      
                         
                        </div>
                        
                        {/* After */}
                        <div className="relative group">
                          <img 
                            src={item.after}
                            alt={`After - ${item.procedure}`}
                            className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                         
                          <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white">
                           
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Navigation buttons */}
                <button
                  onClick={prevSlide}
                  className="absolute left-2 sm:left-3 md:left-4 top-1/2 transform -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white rounded-full shadow-lg md:shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-700 group-hover:text-red-600 transition-colors" />
                </button>
                
                <button
                  onClick={nextSlide}
                  className="absolute right-2 sm:right-3 md:right-4 top-1/2 transform -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white rounded-full shadow-lg md:shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-700 group-hover:text-red-600 transition-colors" />
                </button>
              </div>
              
              {/* Dots indicator */}
              <div className="flex justify-center space-x-2 sm:space-x-3 p-4 sm:p-5 md:p-6 bg-gray-50">
                {beforeAfterGallery.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                      currentSlide === index 
                        ? 'bg-red-600 scale-125' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Map Section */}
     
      </div>
    </section>
    </>
  );
};

export default Trust;
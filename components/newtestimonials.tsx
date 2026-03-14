"use client";
import React, { useState, useRef, useEffect } from "react";
import { Quote, UserCircle, ChevronLeft, ChevronRight } from "lucide-react";

const NewTestimonials: React.FC = () => {
  const reviews = [
    {
      text: "I had a great experience with AdGrow Hair Clinic. The way they take care of their clients is genuinely impressive. This is my very first consultation, the staff was friendly, professional, and made sure I felt comfortable and informed at every step.",
      name: "Poojasri S",
      place: "Vijayawada",
    },
    {
      text: "The experience was exceptional from start to finish. The team conducted a thorough scalp and hair analysis, explaining potential causes for my concerns like thinning and breakage. They tailored a treatment plan focusing on improving scalp health and promoting hair growth.",
      name: "Aadhithya 12",
      place: "Guntur",
    },
    {
      text: "I had a very good experience at Advancd Grohair and Gloskin, Kalavasal. Visible results and value for money. Recommend for those seeking skin and hair treatments.",
      name: "GURUPRAKASH R",
      place: "Hyderabad",
    },
    {
      text: "I had visited adgro kalavasal for hairfall issues.Now it's third session and results are awesome.I suggest you all to visit advanced grohair ,kalavasal.",
      name: "Thayaalan",
      place: "Vizag",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const carouselIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Set up auto-scroll interval for mobile
  useEffect(() => {
    if (autoPlay && window.innerWidth < 640) {
      carouselIntervalRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % reviews.length);
      }, 5000);
    }
    
    return () => {
      if (carouselIntervalRef.current) {
        clearInterval(carouselIntervalRef.current);
      }
    };
  }, [autoPlay, reviews.length]);

  const nextSlide = () => {
    setAutoPlay(false);
    if (carouselIntervalRef.current) {
      clearInterval(carouselIntervalRef.current);
    }
    
    setCurrentSlide((prev) => (prev + 1) % reviews.length);
    
    setTimeout(() => setAutoPlay(true), 7000);
  };

  const prevSlide = () => {
    setAutoPlay(false);
    if (carouselIntervalRef.current) {
      clearInterval(carouselIntervalRef.current);
    }
    
    setCurrentSlide((prev) => (prev - 1 + reviews.length) % reviews.length);
    
    setTimeout(() => setAutoPlay(true), 7000);
  };

  const goToSlide = (index: number) => {
    setAutoPlay(false);
    if (carouselIntervalRef.current) {
      clearInterval(carouselIntervalRef.current);
    }
    
    setCurrentSlide(index);
    
    setTimeout(() => setAutoPlay(true), 7000);
  };

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
      <div className="bg-[#101828] text-white max-w-6xl mx-auto px-6 sm:px-10 md:px-16 py-12 mt-12 max-[470px]:mt-4 max-[470px]:py-6 rounded-2xl shadow-lg" style={{ fontFamily: "'Outfit', sans-serif" }}>
        <h2 className="text-2xl md:text-3xl font-bold text-center max-[470px]:mb-6 mb-12">
          Patient Reviews
        </h2>

        {/* Mobile Carousel View */}
        <div className="sm:hidden relative">
          <div className="overflow-hidden rounded-xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="w-full flex-shrink-0 px-2"
                >
                  <div className="relative pl-10 bg-[#1c2534] p-6 rounded-xl shadow-md min-h-[280px]">
                    {/* Quote icon */}
                    <Quote className="w-8 h-8 text-[#ec2028] absolute left-4 top-4 opacity-80" />

                    {/* Review text */}
                    <p className="text-gray-200 text-base leading-relaxed mb-4 mt-6">
                      “{review.text}”
                    </p>

                    {/* User details */}
                    <div className="flex items-center gap-3 mt-6">
                      <UserCircle className="w-10 h-10 text-gray-400" />
                      <div>
                        <h4 className="text-sm font-semibold">{review.name}</h4>
                        <span className="text-gray-400 text-xs">{review.place}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group z-10"
          >
            <ChevronLeft className="w-4 h-4 text-gray-700 group-hover:text-[#ec2028] transition-colors" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group z-10"
          >
            <ChevronRight className="w-4 h-4 text-gray-700 group-hover:text-[#ec2028] transition-colors" />
          </button>

          {/* Mobile Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-6">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index 
                    ? 'bg-[#ec2028] scale-125' 
                    : 'bg-gray-500 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Grid View */}
        <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 gap-10">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="relative pl-10 bg-[#1c2534] p-6 rounded-xl shadow-md"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-[#ec2028] absolute left-4 top-4 opacity-80" />

              {/* Review text */}
              <p className="text-gray-200 text-base leading-relaxed mb-4 mt-6">
                “{review.text}”
              </p>

              {/* User details */}
              <div className="flex items-center gap-3">
                <UserCircle className="w-10 h-10 text-gray-400" />
                <div>
                  <h4 className="text-sm font-semibold">{review.name}</h4>
                  <span className="text-gray-400 text-xs">{review.place}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default NewTestimonials;
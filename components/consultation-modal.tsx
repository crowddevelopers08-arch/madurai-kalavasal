// components/CombinedSection.tsx
"use client";
import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { MapPin, Navigation, Car, X } from 'lucide-react';
import { FaWalking } from 'react-icons/fa';

interface FormData {
  name: string;
  email: string;
  phone: string;
  concern: string;
}

interface SubmitResponse {
  success: boolean;
  leadId?: string;
  error?: string;
  telecrmError?: string;
}

const CombinedSection = () => {
  // Form state
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    concern: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Map state
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [showDirections, setShowDirections] = useState(false);
  const [travelMode, setTravelMode] = useState<'driving' | 'walking'>('driving');

  // Intersection observer for map animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-zoom-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (mapContainerRef.current) {
      observer.observe(mapContainerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Form handlers
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          source: window.location.href, // Capture current URL
          pageUrl: window.location.href,
          referrer: document.referrer || 'direct'
        }),
      });

      const result: SubmitResponse = await response.json();
      
      if (result.success) {
        setSubmitMessage({
          type: 'success',
          text: 'Thank you! Your consultation has been booked successfully. You will be redirected to the thank you page.'
        });
        
        setFormData({
          name: '',
          email: '',
          phone: '',
          concern: ''
        });
        
        // Redirect to thank you page after 2 seconds
        setTimeout(() => {
          window.location.href = '/thank-you';
        }, 500);
      } else {
        setSubmitMessage({
          type: 'error',
          text: result.error || 'There was an error submitting the form. Please try again.'
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitMessage({
        type: 'error',
        text: 'There was an error submitting the form. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Directions link
  const directionsLink = travelMode === 'driving' 
    ? 'https://www.google.com/maps/dir/?api=1&destination=12.978456,77.501695&travelmode=driving'
    : 'https://www.google.com/maps/dir/?api=1&destination=12.978456,77.501695&travelmode=walking';

  return (
    <section className="py-16 max-[420px]:py-6 bg-gray-50" style={{fontFamily: "'Outfit', sans-serif"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <section id='form'>
          <motion.h2 
            className="text-2xl max-[470px]:text-[22px] sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16 text-gray-900 relative"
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
              Begin Your Hair Transformation
            </span>
          </motion.h2>
        </section>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 max-[420px]:gap-5 gap-10 items-start">
          {/* Form Column */}
          <motion.div 
            className="bg-[#101828] p-8 rounded-lg shadow-md"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {submitMessage && (
              <div className={`mb-4 p-3 rounded-md ${
                submitMessage.type === 'success' 
                  ? 'bg-green-100 text-green-700 border border-green-200' 
                  : 'bg-red-100 text-red-700 border border-red-200'
              }`}>
                {submitMessage.text}
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label htmlFor="name" className="block text-gray-200 mb-2">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 bg-gray-800 text-white placeholder-gray-400"
                  required
                  disabled={isSubmitting}
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="email" className="block text-gray-200 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 bg-gray-800 text-white placeholder-gray-400"
                  disabled={isSubmitting}
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="phone" className="block text-gray-200 mb-2">Phone *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 bg-gray-800 text-white placeholder-gray-400"
                  required
                  disabled={isSubmitting}
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="concern" className="block text-gray-200 mb-2">Concern *</label>
                <select
                  id="concern"
                  name="concern"
                  value={formData.concern}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 bg-gray-800 text-white placeholder-gray-400"
                  required
                  disabled={isSubmitting}
                >
                  <option value="">Select your concern</option>
                  <option value="HairFall">Hair fall in recent times</option>
                  <option value="HairThinning">Hair Thinning / Hair Shedding</option>
                  <option value="HairLoss">Hair loss stage 3+</option>
                  <option value="RecedingHairline">Receding Hairline</option>
                  <option value="Dandruff">Dandruff issues</option>
                  <option value="MalePatternBaldness">Male Pattern Baldness</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full cursor-pointer ${
                  isSubmitting 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-red-600 hover:bg-red-700'
                } text-white font-bold py-3 px-4 rounded-md transition-colors duration-300`}
              >
                {isSubmitting ? 'Submitting...' : 'Book your Consultation'}
              </button>
            </form>
          </motion.div>

          {/* Map Column */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div 
              ref={mapContainerRef}
              className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-white transform scale-95 opacity-0 transition-all duration-700 h-full"
            >
              {/* Pulsing border animation */}
              <div className="absolute inset-0 border-[10px] border-green-500/20 rounded-xl pointer-events-none animate-pulse-slow"></div>
              
              {/* Main map iframe */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31441.307225021323!2d78.05508827431642!3d9.92034570000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00cfa4060d0eeb%3A0x319be5e877b4aa31!2sAdvanced%20GroHair%20%26%20Advanced%20GloSkin%20Clinic%20-%20Kalavasal!5e0!3m2!1sen!2sin!4v1757138026449!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10"
                aria-label="Hair Clinic Location"
              ></iframe>
              
              {/* Animated location pin */}
              <div className="absolute top-1/2 left-1/2 z-20 transform -translate-x-1/2 -translate-y-full">
                <div className="animate-bounce-slow">
                  <div className="bg-blue-500 p-2 rounded-full shadow-lg">
                    <MapPin className="w-6 h-6 text-white fill-white" />
                  </div>
                </div>
              </div>

              {/* Clinic badge */}
              <div className="absolute bottom-4 left-4 z-20 bg-white/90 px-3 py-1.5 rounded-full shadow-md max-w-[90%]">
                <div className="flex items-center space-x-2 truncate">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full flex-shrink-0"></div>
                  <span className="text-blue-500 font-medium text-sm truncate">Addgrow Hair Clinic</span>
                </div>
              </div>
              
              <a href="https://maps.app.goo.gl/2cXmcvEmmStmFmai8" target="_blank" rel="noopener noreferrer">
                <button 
                  className="absolute bottom-4 right-4 z-20 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-full shadow-lg flex items-center space-x-2 transition-all text-sm"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Directions</span>
                </button>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Directions Panel */}
        {showDirections && (
          <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white p-4 border-b flex justify-between items-center">
                <h3 className="text-xl font-bold text-blue-600 flex items-center">
                  <Navigation className="w-5 h-5 mr-2" />
                  Directions
                </h3>
                <button 
                  onClick={() => setShowDirections(false)}
                  className="text-gray-500 hover:text-gray-700 p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6">
                <div className="mb-6">
                  <h4 className="font-semibold text-lg mb-3 text-gray-800">Get Directions:</h4>
                  
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <button
                      onClick={() => setTravelMode('driving')}
                      className={`flex items-center justify-center p-3 rounded-lg ${
                        travelMode === 'driving' 
                          ? 'bg-blue-100 text-blue-600 border border-blue-200' 
                          : 'bg-gray-50 text-gray-600 border border-gray-200'
                      }`}
                    >
                      <Car className="w-5 h-5 mr-2" />
                      <span>By Car</span>
                    </button>
                    <button
                      onClick={() => setTravelMode('walking')}
                      className={`flex items-center justify-center p-3 rounded-lg ${
                        travelMode === 'walking' 
                          ? 'bg-blue-100 text-blue-600 border border-blue-200' 
                          : 'bg-gray-50 text-gray-600 border border-gray-200'
                      }`}
                    >
                      <FaWalking className="w-5 h-5 mr-2" />
                      <span>Walking</span>
                    </button>
                  </div>
                  
                  <a
                    href={directionsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg shadow-md transition-colors"
                  >
                    <Navigation className="w-5 h-5 mr-2" />
                    Open in Google Maps
                  </a>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <h4 className="font-semibold text-blue-700 mb-2">Nearby Landmarks:</h4>
                  <ul className="text-gray-700 space-y-2">
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      Opposite to Salem Government Hospital
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      Next to Vijaya Bank
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      500m from Salem Railway Station
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
        `}</style>

        <style jsx>{`
          .animate-zoom-in {
            animation: zoomIn 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
          }
          @keyframes zoomIn {
            0% {
              transform: scale(0.95);
              opacity: 0;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
          .animate-pulse-slow {
            animation: pulse 6s infinite;
          }
          @keyframes pulse {
            0%, 100% {
              opacity: 0.2;
            }
            50% {
              opacity: 0.4;
            }
          }
          .animate-bounce-slow {
            animation: bounce 3s infinite;
          }
          @keyframes bounce {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-10px);
            }
          }
          .animate-fade-in {
            animation: fadeIn 0.2s ease-out forwards;
          }
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
        `}</style>
      </div>
    </section>
  );
};

export default CombinedSection;
"use client";
// components/Problem.tsx
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const Problem = () => {
  const [imageError, setImageError] = useState(false);
  const signals = [
    "Hair thinning at the crown or temples",
    "Receding hairline affecting your appearance",
    "Daily hair fall in the shower or comb",
    "Patchy bald spots",
    "Unhealthy or itchy scalp",
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap");
      `}</style>

      <section
        className="py-4 sm:py-6 md:py-6 lg:py-6 bg-white relative overflow-hidden"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {/* Background decorative elements - responsive positioning */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-5 right-5 sm:top-10 sm:right-10 w-48 h-48 sm:w-72 sm:h-72 bg-gradient-to-bl from-red-50 to-transparent rounded-full blur-3xl opacity-30"></div>
          <div className="absolute bottom-5 left-5 sm:bottom-10 sm:left-10 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-tr from-gray-50 to-transparent rounded-full blur-3xl opacity-40"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16 text-gray-900 relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              type: "spring",
              stiffness: 80,
              damping: 15,
            }}
          >
            <span className="relative inline-block">
              Is Your Hair Sending You Signals?
              <motion.div
                className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-red-600 to-red-400 rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
              ></motion.div>
            </span>
          </motion.h2>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10 lg:gap-12 xl:gap-16">
            <motion.div
              className="w-full lg:w-1/2 relative order-2 lg:order-2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                type: "spring",
                stiffness: 60,
                damping: 15,
              }}
            >
              {/* Decorative background card - responsive scaling */}
              <div className="absolute inset-0 bg-gradient-to-bl from-white to-gray-50 rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl transform -rotate-1 scale-105 opacity-30"></div>
              <div className="relative bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg sm:shadow-xl border border-gray-100 backdrop-blur-sm">
                <motion.h3
                  className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 sm:mb-6 text-gray-800 relative"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  Notice any of these signs
                  <motion.div
                    className="absolute -left-2 sm:-left-4 top-0 w-0.5 sm:w-1 h-full bg-gradient-to-b from-red-600 to-red-400 rounded-full"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                  ></motion.div>
                </motion.h3>

                <motion.ul
                  className="space-y-3 sm:space-y-4"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {signals.map((signal, index) => (
                    <motion.li
                      key={index}
                      className="flex items-start group relative"
                      variants={itemVariants}
                      whileHover={{
                        x: 4,
                        transition: {
                          type: "spring",
                          stiffness: 400,
                          damping: 25,
                        },
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-red-50 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -m-1 sm:-m-2 p-1 sm:p-2"></div>

                      <motion.div
                        className="relative z-10"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <svg
                          className="h-5 w-5 sm:h-6 sm:w-6 text-red-600 mr-2 sm:mr-3 flex-shrink-0 drop-shadow-sm mt-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </motion.div>

                      <span className="text-sm sm:text-base text-gray-700 relative z-10 leading-relaxed">
                        {signal}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
                <a href="#form">
                  <motion.button
                    className="mt-6 sm:mt-8 bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 sm:py-3 px-4 sm:px-6 md:px-8 rounded-lg text-sm sm:text-base transition-all duration-300 relative overflow-hidden group shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full sm:w-auto"
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.8,
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-lg"></div>
                    <motion.div
                      className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    ></motion.div>
                    <span className="relative z-10">
                      Find out if you qualify for a free consultation
                    </span>
                  </motion.button>
                </a>
              </div>
            </motion.div>

            <motion.div
              className="w-full lg:w-1/2 flex justify-center relative order-1 lg:order-1"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                type: "spring",
                stiffness: 60,
                damping: 15,
                delay: 0.2,
              }}
            >
              {/* Floating decorative elements - responsive sizing */}
              <motion.div
                className="absolute -top-2 sm:-top-4 -right-2 sm:-right-4 w-4 h-4 sm:w-8 sm:h-8 bg-red-200 rounded-full opacity-60"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              ></motion.div>

              <motion.div
                className="absolute -bottom-3 sm:-bottom-6 -left-3 sm:-left-6 w-3 h-3 sm:w-6 sm:h-6 bg-gray-300 rounded-full opacity-60"
                animate={{
                  y: [0, 10, 0],
                  x: [0, 5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              ></motion.div>

              <div className="relative w-full max-w-md h-64 sm:h-72 md:h-80 lg:h-96 group">
                {/* Multiple layered backgrounds for depth - responsive */}
                <div className="absolute inset-0 bg-gradient-to-bl from-gray-100 to-gray-200 rounded-xl sm:rounded-2xl transform -rotate-2 group-hover:-rotate-1 transition-transform duration-500 shadow-md sm:shadow-lg"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-gray-150 to-gray-200 rounded-xl sm:rounded-2xl transform rotate-1 group-hover:rotate-0 transition-transform duration-700 shadow-sm sm:shadow-md"></div>

                <motion.div
                  className="relative w-full h-full bg-gray-200 rounded-xl sm:rounded-2xl overflow-hidden shadow-xl sm:shadow-2xl border border-gray-300"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Image content with proper error handling */}
                  {!imageError ? (
                    <Image
                      src="ban1.png" // Updated path to a more likely location
                      alt="Hair Loss Stage Illustration"
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                      priority
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    // Fallback content (shown if image fails to load)
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-bl from-gray-100 to-gray-300">
                      <motion.div
                        className="text-gray-600 text-center p-4 relative text-sm sm:text-base"
                        initial={{ opacity: 0.7 }}
                        whileHover={{ opacity: 1 }}
                      >
                        <motion.div
                          animate={{
                            scale: [1, 1.05, 1],
                            opacity: [0.7, 1, 0.7],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="flex flex-col items-center"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-12 w-12 sm:h-16 sm:w-16 mb-2 sm:mb-4 text-gray-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                            />
                          </svg>
                          <p>Hair Loss Stage Illustration</p>
                        </motion.div>

                        {/* Decorative dots - responsive sizing */}
                        <div className="flex justify-center mt-2 sm:mt-4 space-x-1 sm:space-x-2">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-500 rounded-full"
                              animate={{
                                scale: [1, 1.5, 1],
                                opacity: [0.5, 1, 0.5],
                              }}
                              transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                delay: i * 0.2,
                              }}
                            ></motion.div>
                          ))}
                        </div>
                      </motion.div>
                    </div>
                  )}

                  {/* Animated gradient overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-bl from-white/20 via-transparent to-gray-800/10"
                    animate={{
                      background: [
                        "linear-gradient(315deg, rgba(255,255,255,0.2), transparent, rgba(0,0,0,0.1))",
                        "linear-gradient(135deg, rgba(255,255,255,0.1), transparent, rgba(0,0,0,0.2))",
                        "linear-gradient(315deg, rgba(255,255,255,0.2), transparent, rgba(0,0,0,0.1))",
                      ],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  ></motion.div>

                  {/* Shimmer effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-l from-transparent via-white/20 to-transparent skew-x-12"
                    initial={{ x: "100%" }}
                    animate={{ x: "-200%" }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatDelay: 2,
                      ease: "easeInOut",
                    }}
                  ></motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Problem;

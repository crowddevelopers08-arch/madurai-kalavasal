"use client"

import { useEffect, useRef, useState } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { motion } from "framer-motion"

const faqs = [
  {
    question: "Does it hurt?",
    answer: "Not really. With local anaesthesia most people only feel mild discomfort.",
  },
  {
    question: "How long is recovery?",
    answer:
      "Most are back to work in 2 to 3 days, feeling like themselves again.",
  },
  {
    question: "Are the results permanent?",
    answer:
      "Yes. Once transplanted, your hair grows naturally for life.",
  },
  {
    question: "Why this treatment instead of others?",
    answer: " It is a one-time procedure that gives lasting results without the need for endless sessions or medications.",
  },
]

export function FAQSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');
      `}</style>
    
   
    <section id="faq" ref={sectionRef} className="py-20 max-[426px]:py-5 lg:py-10 bg-white" style={{fontFamily: "'Outfit', sans-serif"}}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">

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
             Frequently Asked Questions
              <motion.div 
                className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-red-600 to-red-400 rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
              ></motion.div>
            </span>
          </motion.h2>
            

          <div className={`${isVisible ? "animate-fade-in-up animation-delay-400" : "opacity-0"}`}>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-gray-50 border-[#ea2629]/20 rounded-lg px-6 hover:bg-gray-100 transition-colors duration-300"
                >
                  <AccordionTrigger className="text-left max-[426px]:text-[20px] text-gray-900 hover:text-[#ea2629] font-semibold text-lg py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 max-[426px]:text-[16px] text-base leading-relaxed pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
     </>
  )
}
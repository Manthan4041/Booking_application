"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Rajesh Sharma",
    location: "Mumbai, India",
    image: "/testimonials/person1.jpg",
    text: "I was unable to visit the temple due to my health issues. Hindu Mandir Puja made it possible for me to receive darshan and prasad from my favorite temple. The experience was truly divine!",
  },
  {
    id: 2,
    name: "Priya Patel",
    location: "New Jersey, USA",
    image: "/testimonials/person2.jpg",
    text: "Living abroad, I missed the spiritual connection with our temples back home. This platform has bridged that gap beautifully. The online puja was conducted with all the traditional rituals.",
  },
  {
    id: 3,
    name: "Anand Gupta",
    location: "Bangalore, India",
    image: "/testimonials/person3.jpg",
    text: "The prasad delivery was prompt and the puja was performed exactly as per our family traditions. The pandit was very knowledgeable and guided us through the entire process.",
  },
]

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoplay, setIsAutoplay] = useState(true)
  const [direction, setDirection] = useState(1) // 1 for right, -1 for left
  const autoplayRef = useRef<NodeJS.Timeout | null>(null)

  const nextTestimonial = () => {
    setDirection(1)
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setDirection(-1)
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1))
  }

  useEffect(() => {
    if (isAutoplay) {
      autoplayRef.current = setInterval(nextTestimonial, 5000)
    }

    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current)
      }
    }
  }, [isAutoplay])

  const handleManualNavigation = () => {
    setIsAutoplay(false)
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current)
    }
  }

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -100 : 100,
      opacity: 0,
    }),
  }

  return (
    <section className="py-16 bg-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mb-4">Devotee Testimonials</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from our devotees about their spiritual experiences with our services
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <motion.div
            className="absolute -top-10 -left-10 text-orange-500 opacity-20"
            animate={{
              rotate: [0, 5, 0, -5, 0],
              scale: [1, 1.05, 1, 1.05, 1],
            }}
            transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
          >
            <Quote size={80} />
          </motion.div>

          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 relative z-10">
            <div className="flex flex-col md:flex-row items-center">
              <div className="mb-6 md:mb-0 md:mr-8">
                <motion.div
                  className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-orange-500"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Image
                    src={testimonials[currentIndex].image || "/placeholder.svg?height=96&width=96"}
                    alt={testimonials[currentIndex].name}
                    fill
                    className="object-cover"
                  />
                </motion.div>
              </div>

              <div className="flex-1">
                <AnimatePresence custom={direction} mode="wait">
                  <motion.p
                    key={`text-${testimonials[currentIndex].id}`}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.5 }}
                    className="text-gray-700 italic mb-4 text-lg"
                  >
                    "{testimonials[currentIndex].text}"
                  </motion.p>
                </AnimatePresence>

                <AnimatePresence custom={direction} mode="wait">
                  <motion.div
                    key={`name-${testimonials[currentIndex].id}`}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    <h4 className="font-bold text-xl text-gray-800">{testimonials[currentIndex].name}</h4>
                    <p className="text-gray-600">{testimonials[currentIndex].location}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1)
                    setCurrentIndex(index)
                    handleManualNavigation()
                  }}
                  className={`w-3 h-3 rounded-full ${index === currentIndex ? "bg-orange-500" : "bg-gray-300"}`}
                  whileHover={{ scale: 1.5 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <motion.div
              className="absolute top-1/2 -translate-y-1/2 left-4 md:-left-6"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <button
                onClick={() => {
                  prevTestimonial()
                  handleManualNavigation()
                }}
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-700 hover:bg-orange-100 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
            </motion.div>

            <motion.div
              className="absolute top-1/2 -translate-y-1/2 right-4 md:-right-6"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <button
                onClick={() => {
                  nextTestimonial()
                  handleManualNavigation()
                }}
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-700 hover:bg-orange-100 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials


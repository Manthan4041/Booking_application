"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Rajesh Sharma",
    location: "Mumbai, India",
    image: "/testimonials/person1.jpg",
    rating: 5,
    text: "I was unable to visit Kashi Vishwanath Temple due to health issues. Hindu Mandir Puja arranged everything perfectly. They performed the puja on my behalf and sent me the prasad and photos. It was a deeply spiritual experience even from a distance.",
  },
  {
    id: 2,
    name: "Priya Patel",
    location: "New Jersey, USA",
    image: "/testimonials/person2.jpg",
    rating: 5,
    text: "Living abroad, I always missed participating in temple rituals. Hindu Mandir Puja bridged that gap beautifully. The Mangala Gauri puja they performed for my daughter's marriage was authentic and the video they shared made us feel like we were there.",
  },
  {
    id: 3,
    name: "Amit Verma",
    location: "Bangalore, India",
    image: "/testimonials/person3.jpg",
    rating: 4,
    text: "The Rudrabhishek puja was conducted with great devotion. The priests were knowledgeable and the entire process was transparent. I received the prasad within a week. Would definitely recommend their services.",
  },
  {
    id: 4,
    name: "Sunita Agarwal",
    location: "London, UK",
    image: "/testimonials/person4.jpg",
    rating: 5,
    text: "I booked a special chadhava at Kamakhya Devi Temple for my mother's health. The team was very responsive and kept me updated throughout. The blessings have worked wonders and my mother is recovering well.",
  },
]

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 bg-cream">
      <div className="container mx-auto px-4">
        <motion.div
          className="flex justify-center items-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Image src="/testimonial-icon.png" alt="Testimonial Icon" width={40} height={40} className="floating" />
          <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mx-4">Devotee Testimonials</h2>
          <Image src="/testimonial-icon.png" alt="Testimonial Icon" width={40} height={40} className="floating" />
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-lg shadow-lg p-8 text-center"
            >
              <div className="w-20 h-20 mx-auto mb-4 relative rounded-full overflow-hidden">
                <Image
                  src={testimonials[currentIndex].image || "/placeholder.svg"}
                  alt={testimonials[currentIndex].name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">{testimonials[currentIndex].name}</h3>
              <p className="text-gray-500 mb-2">{testimonials[currentIndex].location}</p>
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={
                      i < testimonials[currentIndex].rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
                    }
                  />
                ))}
              </div>
              <p className="text-gray-600 italic">"{testimonials[currentIndex].text}"</p>
            </motion.div>
          </div>

          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-8 bg-white rounded-full p-2 shadow-md hover:bg-orange-50"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} className="text-orange-500" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-8 bg-white rounded-full p-2 shadow-md hover:bg-orange-50"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} className="text-orange-500" />
          </button>

          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full ${
                  index === currentIndex ? "bg-orange-500" : "bg-gray-300"
                } transition-colors`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

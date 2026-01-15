"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const services = [
  {
    id: 1,
    title: "Daily Pujas",
    description: "Regular pujas performed daily at various temples",
    icon: "/icons/daily-puja.png",
    link: "/pujas?category=daily",
  },
  {
    id: 2,
    title: "Special Pujas",
    description: "Specialized pujas for specific purposes and occasions",
    icon: "/icons/special-puja.png",
    link: "/pujas?category=special",
  },
  {
    id: 3,
    title: "Festival Pujas",
    description: "Pujas performed during major Hindu festivals",
    icon: "/icons/festival-puja.png",
    link: "/pujas?category=festival",
  },
  {
    id: 4,
    title: "Chadhavas",
    description: "Sacred offerings to deities at various temples",
    icon: "/icons/chadhava.png",
    link: "/chadhavas",
  },
]

const PujaServices = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="flex justify-center items-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Image src="/puja-icon.png" alt="Puja Icon" width={40} height={40} className="floating" />
          <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mx-4">Our Puja Services</h2>
          <Image src="/puja-icon.png" alt="Puja Icon" width={40} height={40} className="floating" />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="bg-cream rounded-lg p-6 text-center card-hover-effect"
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                  <Image src={service.icon || "/placeholder.svg"} alt={service.title} width={40} height={40} />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <Link href={service.link}>
                <Button
                  variant="outline"
                  className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
                >
                  Learn More
                </Button>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link href="/pujas">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
              View All Pujas
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default PujaServices

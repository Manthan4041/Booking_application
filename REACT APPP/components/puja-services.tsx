"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"

const pujaCategories = [
  {
    id: "daily",
    name: "Daily Pujas",
    services: [
      {
        id: 1,
        name: "Puja for Marriage ",
        description: "Evening prayer ritual performed at sunset",
        price: "₹501",
        image: "/pujas/sandhya-aarti.jpg",
      },
      {
        id: 2,
        name: "Mantra Chanting & Rudrabhishek",
        description: "Morning prayer ritual performed at sunrise",
        price: "₹501",
        image: "/pujas/mangala-aarti.jpg",
      },
    ],
  },
  {
    id: "special",
    name: "Special Pujas",
    services: [
      {
        id: 3,
        name: "Mantra Chanting & Rudrabhishek",
        description: "Sacred bathing ceremony of the deity",
        price: "₹1,100",
        image: "/pujas/abhishekam.jpg",
      },
      {
        id: 4,
        name: "Puja for Marriage ",
        description: "Recitation of 1000 names of the deity",
        price: "₹1,001",
        image: "/pujas/archana.jpg",
      },
    ],
  },
  {
    id: "festival",
    name: "Festival Pujas",
    services: [
      {
        id: 5,
        name: "Shiv Ratri",
        description: "Special puja for Shiv Ji",
        price: "₹2,100",
        image: "/pujas/ganesh-chaturthi.jpg",
      },
      {
        id: 6,
        name: "Navratri Puja",
        description: "Nine nights of worship to Divine Mother",
        price: "₹2,500",
        image: "/pujas/navratri.jpg",
      },
    ],
  },
]

const PujaServices = () => {
  const [activeTab, setActiveTab] = useState("daily")

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  const staggerContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  return (
    <section className="py-16 bg-orange-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeInUpVariants}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mb-4">Our Puja Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer a wide range of authentic puja services performed by experienced pandits following traditional
            Vedic rituals
          </p>
        </motion.div>

        <Tabs defaultValue="daily" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-8">
            {pujaCategories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="data-[state=active]:bg-orange-500 data-[state=active]:text-white transition-all duration-300"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {pujaCategories.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
                variants={staggerContainerVariants}
                initial="hidden"
                animate="visible"
              >
                {category.services.map((service) => (
                  <motion.div
                    key={service.id}
                    variants={fadeInUpVariants}
                    className="bg-white rounded-lg overflow-hidden shadow-md flex flex-col md:flex-row card-hover-effect"
                  >
                    <div className="relative h-48 md:h-auto md:w-1/3 image-zoom-container">
                      <Image
                        src={service.image || "/placeholder.svg?height=192&width=192"}
                        alt={service.name}
                        fill
                        className="object-cover image-zoom"
                      />
                    </div>
                    <div className="p-5 md:w-2/3">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{service.name}</h3>
                      <p className="text-gray-600 mb-3">{service.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-orange-500 font-bold text-lg">{service.price}</span>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Link
                            href={`/booking?type=puja&id=${service.id}&name=${encodeURIComponent(service.name)}&price=${encodeURIComponent(service.price)}`}
                          >
                            <Button size="sm" className="bg-orange-500 hover:bg-orange-600 btn-primary">
                              Book Now
                            </Button>
                          </Link>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="text-center mt-10">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/pujas">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 btn-primary">
                View All Pujas
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default PujaServices


"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

interface TempleCardProps {
  temple: {
    id: number
    name: string
    image: string
    location: string
    description: string
  }
}

const TempleCard = ({ temple }: TempleCardProps) => {
  const [isHovered, setIsHovered] = useState(false)

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  return (
    <motion.div
      variants={cardVariants}
      className="temple-card bg-white rounded-lg overflow-hidden shadow-md"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={temple.image || "/placeholder.svg?height=224&width=400"}
          alt={temple.name}
          fill
          className={`object-cover temple-image`}
        />
        <motion.div
          className="absolute top-3 right-3"
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <Link
            href={`/booking?type=puja&id=${temple.id}&name=${encodeURIComponent(temple.name)}&temple=${encodeURIComponent(temple.location)}`}
          >
            <Button size="sm" className="bg-orange-500 hover:bg-orange-600 btn-primary">
              Book Now
            </Button>
          </Link>
        </motion.div>
      </div>
      <div className="p-5">
        <motion.h3
          className="text-xl font-bold text-gray-800 mb-2"
          initial={{ x: 0 }}
          whileHover={{ x: 5 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          {temple.name}
        </motion.h3>
        <div className="flex items-center text-gray-600 mb-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-1 text-orange-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{temple.location}</span>
        </div>
        <p className="text-gray-600 mb-4">{temple.description}</p>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link href={`/temples/${temple.id}`}>
            <Button
              variant="outline"
              className="w-full border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
            >
              View Details
            </Button>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default TempleCard


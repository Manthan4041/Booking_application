"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { MapPin } from "lucide-react"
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
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <motion.div variants={cardVariants} className="bg-white rounded-lg overflow-hidden shadow-md temple-card">
      <div className="relative h-48 image-zoom-container">
        <Image src={temple.image || "/placeholder.svg"} alt={temple.name} fill className="object-cover image-zoom" />
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{temple.name}</h3>
        <div className="flex items-center text-gray-600 mb-3">
          <MapPin size={16} className="mr-1 text-orange-500" />
          <span className="text-sm">{temple.location}</span>
        </div>
        <p className="text-gray-600 mb-4">{temple.description}</p>
        <div className="flex justify-between items-center">
          <Link href={`/temples/${temple.id}`}>
            <Button
              variant="outline"
              className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
            >
              View Temple
            </Button>
          </Link>
          <Link href={`/pujas?temple=${temple.id}`}>
            <Button className="bg-orange-500 hover:bg-orange-600">Book Puja</Button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default TempleCard

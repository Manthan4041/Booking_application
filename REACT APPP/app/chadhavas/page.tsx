"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const chadhavas = [
  {
    id: 1,
    name: "11111",
    temple: " Temple",
    location: "Kashi",
    image: "/chadhavas/flower-garland.jpg",
    category: "Regular",
    description: "Offer a beautiful flower garland to Lord Ganesha as a symbol of devotion and respect.",
  },
  {
    id: 2,
    name: "22222",
    temple: "Temple",
    location: "Kashi",
    image: "/chadhavas/coconut.jpg",
    category: "Regular",
    description: "Present a coconut, symbolizing the ego that must be broken before the divine.",
  },
  {
    id: 3,
    name: " 333",
    temple: "Kashi Vishwanath",
    location: "Varanasi",
    image: "/chadhavas/gold-ornament.jpg",
    category: "Premium",
    description: "Offer a gold ornament to Lord Shiva as a symbol of prosperity and devotion.",
  },
  {
    id: 4,
    name: "444",
    temple: "Temple",
    location: "Kashi",
    image: "/chadhavas/silver-crown.jpg",
    category: "Premium",
    description: "Present a silver crown to Lord Jagannath as a mark of reverence and devotion.",
  },
  {
    id: 5,
    name: "555",
    temple: "Temple",
    location: "Kashi",
    image: "/chadhavas/silk-vastram.jpg",
    category: "Special",
    description: "Offer a silk vastram (garment) to the deity as a symbol of purity and respect.",
  },
  {
    id: 6,
    name: "6666",
    temple: "Temple",
    location: "Kumbakonam",
    image: "/chadhavas/ghee-lamp.jpg",
    category: "Regular",
    description: "Light a ghee lamp at the temple to dispel darkness and ignorance.",
  },
]

export default function ChadhavasPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedLocation, setSelectedLocation] = useState("")
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const filteredChadhavas = chadhavas.filter((chadhava) => {
    const matchesSearch =
      chadhava.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      chadhava.temple.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory =
      selectedCategory && selectedCategory !== "all" ? chadhava.category === selectedCategory : true
    const matchesLocation =
      selectedLocation && selectedLocation !== "all" ? chadhava.location === selectedLocation : true

    return matchesSearch && matchesCategory && matchesLocation
  })

  const categories = [...new Set(chadhavas.map((chadhava) => chadhava.category))]
  const locations = [...new Set(chadhavas.map((chadhava) => chadhava.location))]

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
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          className="relative rounded-xl overflow-hidden mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0">
            <Image src="/chadhavas-banner.jpg" alt="Chadhavas Banner" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-900/40" />
          </div>

          <div className="relative py-16 px-8 md:py-24 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-2xl"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Sacred Chadhavas</h1>
              <p className="text-lg text-white/90 mb-8">
                Offer divine gifts and sacred items to deities at India's most revered temples as a symbol of your
                devotion and faith
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/booking?type=chadhava">
                    <Button size="lg" className="bg-orange-500 hover:bg-orange-600 btn-primary">
                      Book a Chadhava
                    </Button>
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-blue-900 btn-secondary"
                  >
                    Learn More
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          className="bg-white rounded-lg shadow-md p-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="text"
                placeholder="Search chadhavas or temples..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="transition-all duration-300 hover:border-orange-500">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="transition-all duration-300 hover:border-orange-500">
                <SelectValue placeholder="Filter by location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {locations.map((location) => (
                  <SelectItem key={location} value={location}>
                    {location}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Chadhavas List */}
        <AnimatePresence>
          {isLoaded && (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainerVariants}
              initial="hidden"
              animate="visible"
            >
              {filteredChadhavas.length > 0 ? (
                filteredChadhavas.map((chadhava) => (
                  <motion.div
                    key={chadhava.id}
                    variants={fadeInUpVariants}
                    className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow temple-card"
                  >
                    <div className="relative h-48 image-zoom-container">
                      <Image
                        src={chadhava.image || "/placeholder.svg?height=192&width=400"}
                        alt={chadhava.name}
                        fill
                        className="object-cover temple-image"
                      />
                      <div className="absolute top-3 right-3 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {chadhava.category}
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="text-xl font-bold text-gray-800 mb-2 hover:text-orange-500 transition-colors">
                        {chadhava.name}
                      </h3>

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
                            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                          />
                        </svg>
                        <span>
                          {chadhava.temple}, {chadhava.location}
                        </span>
                      </div>

                      <p className="text-gray-600 mb-4 line-clamp-2">{chadhava.description}</p>

                      <div className="flex justify-between items-center">
                        <span className="text-orange-500 font-bold text-lg">{chadhava.price}</span>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Link
                            href={`/booking?type=chadhava&id=${chadhava.id}&name=${encodeURIComponent(chadhava.name)}&temple=${encodeURIComponent(chadhava.temple)}&price=${encodeURIComponent(chadhava.price)}`}
                          >
                            <Button className="bg-orange-500 hover:bg-orange-600 btn-primary">Book Now</Button>
                          </Link>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  className="col-span-full text-center py-12"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="text-gray-500 mb-4">
                    <Filter size={48} className="mx-auto" />
                  </div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">No chadhavas found</h3>
                  <p className="text-gray-500">Try adjusting your search or filter criteria</p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {filteredChadhavas.length > 0 && (
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                variant="outline"
                className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
              >
                Load More
              </Button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}


"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Search, MapPin, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Chadhava data
const chadhavas = [
  {
    id: 1,
    name: "Kashi Vishwanath Temple Chadhava",
    image: "/chadhavas/vishwanath-chadhava.jpg",
    location: "Kashi Vishwanath Temple, Varanasi",
    category: "regular",
    price: 1100,
  },
  {
    id: 2,
    name: "Sankat Mochan Hanuman Temple Chadhava",
    image: "/chadhavas/hanuman-chadhava.jpg",
    location: "Sankat Mochan Temple, Varanasi",
    category: "regular",
    price: 1100,
  },
  {
    id: 3,
    name: "Maa Kamakhya Devi Temple Chadhava",
    image: "/chadhavas/kamakhya-chadhava.jpg",
    location: "Maa Kamakhya Devi Temple, Kashi",
    category: "special",
    price: 1100,
  },
  {
    id: 4,
    name: "Mangala Gauri Temple Chadhava",
    image: "/chadhavas/mangala-gauri-chadhava.jpg",
    location: "Mangala Gauri Temple, Kashi",
    category: "special",
    price: 1100,
  },
  {
    id: 5,
    name: "Kaal Bhairav Temple Chadhava",
    image: "/chadhavas/kaal-bhairav-chadhava.jpg",
    location: "Kaal Bhairav Temple, Varanasi",
    category: "premium",
    price: 1100,
  },
  {
    id: 6,
    name: "Annapurna Temple Chadhava",
    image: "/chadhavas/annapurna-chadhava.jpg",
    location: "Annapurna Temple, Varanasi",
    category: "premium",
    price: 1100,
  },
  {
    id: 7,
    name: "Durga Temple Chadhava",
    image: "/chadhavas/durga-chadhava.jpg",
    location: "Durga Kund Temple, Varanasi",
    category: "regular",
    price: 1100,
  },
  {
    id: 8,
    name: "Chintamani Ganesh Temple Chadhava",
    image: "/chadhavas/ganesh-chadhava.jpg",
    location: "Chintamani Ganesh Temple, Kashi",
    category: "special",
    price: 1100,
  },
  {
    id: 9,
    name: "Santaneshwar Mahadev Temple Chadhava",
    image: "/chadhavas/santaneshwar-chadhava.jpg",
    location: "Santaneshwar Mahadev Temple, Kashi",
    category: "premium",
    price: 1100,
  },
]

// Categories for filtering
const categories = [
  { value: "all", label: "All Categories" },
  { value: "regular", label: "Regular Offerings" },
  { value: "special", label: "Special Offerings" },
  { value: "premium", label: "Premium Offerings" },
]

export default function ChadhavasPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Filter chadhavas based on search term and category
  const filteredChadhavas = chadhavas.filter((chadhava) => {
    const matchesSearch =
      chadhava.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      chadhava.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || chadhava.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen pt-24 pb-16 bg-cream">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Book Chadhavas</h1>
          <div className="w-24 h-1 bg-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Offer sacred chadhavas (offerings) to deities at India's most revered temples. Your offerings will be made
            with proper rituals and you'll receive divine blessings and prasad.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <Input
              type="text"
              placeholder="Search chadhavas by name or location..."
              className="pl-10 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="w-full md:w-64">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="bg-white">
                <div className="flex items-center">
                  <Filter size={18} className="mr-2 text-gray-500" />
                  <SelectValue placeholder="Filter by category" />
                </div>
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Chadhavas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChadhavas.map((chadhava) => (
            <motion.div
              key={chadhava.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-lg overflow-hidden shadow-md"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={chadhava.image || "/placeholder.svg"}
                  alt={chadhava.name}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{chadhava.name}</h3>
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin size={16} className="mr-1 text-orange-500" />
                  <span className="text-sm">{chadhava.location}</span>
                </div>
                <Link href={`/booking?chadhava=${chadhava.id}`}>
                  <Button className="w-full bg-orange-500 hover:bg-orange-600">Participate Now</Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No results message */}
        {filteredChadhavas.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl text-gray-600">No chadhavas found matching your search criteria.</h3>
            <p className="text-gray-500 mt-2">Try adjusting your filters or search term.</p>
          </div>
        )}

        {/* Information Section */}
        <div className="mt-16 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">About Chadhavas</h2>
          <div className="space-y-4 text-gray-600">
            <p>
              Chadhava is a sacred offering made to deities in Hindu temples. It is a way to express devotion and seek
              blessings from the divine. The offerings typically include flowers, fruits, sweets, and other items that
              are considered pure and auspicious.
            </p>
            <p>
              When you book a chadhava through Hindu Mandir Puja, our priests will perform the offering on your behalf
              at the temple of your choice. You will receive the divine prasad (blessed offering) by mail, along with
              photos of the ceremony.
            </p>
            <p>
              Different temples have different traditions and requirements for chadhavas. We ensure that all offerings
              are made according to the specific rituals and customs of each temple, maintaining the sanctity and
              spiritual significance of the practice.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

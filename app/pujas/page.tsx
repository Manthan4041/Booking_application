"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Search, MapPin, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Puja data
const pujas = [
  {
    id: 1,
    name: "Mangala Gauri Mandir Kashi - Puja for Marriage",
    image: "/pujas/mangala-gauri.jpg",
    location: "Mangala Gauri Temple, Kashi",
    category: "marriage",
    price: 1100,
  },
  {
    id: 2,
    name: "Santaneshwar Mahadev Rudrabhishek Puja",
    image: "/pujas/santaneshwar-mahadev.jpg",
    location: "Santaneshwar Mahadev, Kashi",
    category: "rudrabhishek",
    price: 1100,
  },
  {
    id: 3,
    name: "Mahamrityunjaya Mantra Chanting & Rudrabhishek",
    image: "/pujas/mahamrityunjaya.jpg",
    location: "Mrityu Mahadev Temple, Varanasi",
    category: "rudrabhishek",
    price: 1100,
  },
  {
    id: 4,
    name: "Rinamukteshwar Mahadev Mandir Puja",
    image: "/pujas/rinamukteshwar.jpg",
    location: "Rinamukteshwar Mahadev Temple, Kashi",
    category: "general",
    price: 1100,
  },
  {
    id: 5,
    name: "Maa Maa Kamakhya Devi Mandir",
    image: "/pujas/kamakhya-devi.jpg",
    location: "Maa Maa Kamakhya Devi Mandir, Kashi",
    category: "devi",
    price: 1100,
  },
  {
    id: 6,
    name: "Chintamani Ganesh Puja",
    image: "/pujas/chintamani-ganesh.jpg",
    location: "Chintamani Ganesh Mandir, Kashi",
    category: "ganesh",
    price: 1100,
  },
  {
    id: 7,
    name: "Kaal Bhairav Puja",
    image: "/pujas/kaal-bhairav.jpg",
    location: "Kaal Bhairav Temple, Varanasi",
    category: "general",
    price: 1100,
  },
  {
    id: 8,
    name: "Vishwanath Temple Puja",
    image: "/pujas/vishwanath.jpg",
    location: "Kashi Vishwanath Temple, Varanasi",
    category: "special",
    price: 1100,
  },
  {
    id: 9,
    name: "Sankat Mochan Hanuman Puja",
    image: "/pujas/hanuman.jpg",
    location: "Sankat Mochan Temple, Varanasi",
    category: "special",
    price: 1100,
  },
]

// Categories for filtering
const categories = [
  { value: "all", label: "All Categories" },
  { value: "marriage", label: "Marriage Pujas" },
  { value: "rudrabhishek", label: "Rudrabhishek" },
  { value: "devi", label: "Devi Pujas" },
  { value: "ganesh", label: "Ganesh Pujas" },
  { value: "special", label: "Special Pujas" },
  { value: "general", label: "General Pujas" },
]

export default function PujasPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Filter pujas based on search term and category
  const filteredPujas = pujas.filter((puja) => {
    const matchesSearch =
      puja.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      puja.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || puja.category === selectedCategory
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
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Book Pujas</h1>
          <div className="w-24 h-1 bg-orange-500 mx-auto"></div>
        </motion.div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <Input
              type="text"
              placeholder="Search pujas by name or location..."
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

        {/* Pujas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPujas.map((puja) => (
            <motion.div
              key={puja.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-lg overflow-hidden shadow-md"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={puja.image || "/placeholder.svg"}
                  alt={puja.name}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{puja.name}</h3>
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin size={16} className="mr-1 text-orange-500" />
                  <span className="text-sm">{puja.location}</span>
                </div>
                <Link href={`/booking?puja=${puja.id}`}>
                  <Button className="w-full bg-orange-500 hover:bg-orange-600">Participate Now</Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No results message */}
        {filteredPujas.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl text-gray-600">No pujas found matching your search criteria.</h3>
            <p className="text-gray-500 mt-2">Try adjusting your filters or search term.</p>
          </div>
        )}
      </div>
    </div>
  )
}

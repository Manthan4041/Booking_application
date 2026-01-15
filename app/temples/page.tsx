"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Search, MapPin, Filter, Calendar, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Temple data
const temples = [
  {
    id: 1,
    name: "Kashi Vishwanath Temple",
    image: "/temples/vishwanath-temple.jpg",
    location: "Varanasi, Uttar Pradesh",
    category: "shiva",
    description:
      "One of the most famous Hindu temples dedicated to Lord Shiva. It is located in Varanasi, the holiest city for Hindus.",
    established: "Around 1780 CE (current structure)",
    timing: "3:00 AM - 11:00 PM",
    significance: "One of the twelve Jyotirlingas, the holiest of Shiva shrines.",
  },
  {
    id: 2,
    name: "Tirupati Balaji Temple",
    image: "/temples/tirupati-temple.jpg",
    location: "Tirupati, Andhra Pradesh",
    category: "vishnu",
    description:
      "The Temple of Lord Venkateshwara is located in the hill town of Tirumala at Tirupati in Andhra Pradesh.",
    established: "300 CE",
    timing: "6:00 AM - 9:00 PM",
    significance: "One of the richest temples in the world and most visited place of worship.",
  },
  {
    id: 3,
    name: "Meenakshi Amman Temple",
    image: "/temples/meenakshi-temple.jpg",
    location: "Madurai, Tamil Nadu",
    category: "devi",
    description: "A historic Hindu temple located on the southern bank of the Vaigai River in Madurai, Tamil Nadu.",
    established: "1600 years ago",
    timing: "5:00 AM - 9:30 PM",
    significance: "Dedicated to Goddess Meenakshi, a form of Parvati, and her consort, Sundareshwar, a form of Shiva.",
  },
  {
    id: 4,
    name: "Jagannath Temple",
    image: "/temples/jagannath-temple.jpg",
    location: "Puri, Odisha",
    category: "vishnu",
    description:
      "A famous Hindu temple dedicated to Jagannath, a form of Vishnu, located in the coastal town of Puri in Odisha.",
    established: "12th century CE",
    timing: "5:00 AM - 11:00 PM",
    significance: "One of the Char Dham pilgrimage sites for Hindus.",
  },
  {
    id: 5,
    name: "Somnath Temple",
    image: "/temples/somnath-temple.jpg",
    location: "Somnath, Gujarat",
    category: "shiva",
    description: "One of the twelve Jyotirlinga shrines of Shiva, located in Prabhas Patan, Gujarat.",
    established: "Reconstructed in 1951 (original temple dates back to ancient times)",
    timing: "6:00 AM - 9:00 PM",
    significance: "First among the twelve Jyotirlinga shrines of Shiva.",
  },
  {
    id: 6,
    name: "Kamakhya Temple",
    image: "/temples/kamakhya-temple.jpg",
    location: "Guwahati, Assam",
    category: "devi",
    description: "A Hindu temple dedicated to the mother goddess Kamakhya, located in Guwahati, Assam.",
    established: "8th-9th century CE",
    timing: "8:00 AM - 6:00 PM",
    significance: "One of the oldest of the 51 Shakti Pithas.",
  },
  {
    id: 7,
    name: "Golden Temple",
    image: "/temples/golden-temple.jpg",
    location: "Amritsar, Punjab",
    category: "sikh",
    description: "The holiest Gurdwara and the most important pilgrimage site of Sikhism, located in Amritsar, Punjab.",
    established: "1604 CE",
    timing: "Open 24 hours",
    significance: "Houses the Guru Granth Sahib, the holy scripture of Sikhism.",
  },
  {
    id: 8,
    name: "Kedarnath Temple",
    image: "/temples/kedarnath-temple.jpg",
    location: "Kedarnath, Uttarakhand",
    category: "shiva",
    description:
      "A Hindu temple dedicated to Lord Shiva, located in the Garhwal Himalayan range near the Mandakini river.",
    established: "8th century CE",
    timing: "6:00 AM - 7:00 PM (May to October only)",
    significance: "One of the twelve Jyotirlingas and part of Char Dham yatra.",
  },
  {
    id: 9,
    name: "Badrinath Temple",
    image: "/temples/badrinath-temple.jpg",
    location: "Badrinath, Uttarakhand",
    category: "vishnu",
    description: "A Hindu temple dedicated to Vishnu, located in the town of Badrinath in Uttarakhand.",
    established: "8th century CE",
    timing: "6:00 AM - 9:00 PM (May to October only)",
    significance: "One of the Char Dham pilgrimage sites in India.",
  },
]

// Categories for filtering
const categories = [
  { value: "all", label: "All Temples" },
  { value: "shiva", label: "Shiva Temples" },
  { value: "vishnu", label: "Vishnu Temples" },
  { value: "devi", label: "Devi Temples" },
  { value: "sikh", label: "Sikh Temples" },
]

// Upcoming events data
const upcomingEvents = [
  {
    id: 1,
    title: "Maha Shivaratri Celebration",
    temple: "Kashi Vishwanath Temple",
    date: "March 11, 2023",
    image: "/events/shivaratri.jpg",
  },
  {
    id: 2,
    title: "Navratri Festival",
    temple: "Kamakhya Temple",
    date: "April 22-30, 2023",
    image: "/events/navratri.jpg",
  },
  {
    id: 3,
    title: "Rath Yatra",
    temple: "Jagannath Temple",
    date: "July 1, 2023",
    image: "/events/rathyatra.jpg",
  },
]

export default function TemplesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedTemple, setSelectedTemple] = useState<number | null>(null)

  // Filter temples based on search term and category
  const filteredTemples = temples.filter((temple) => {
    const matchesSearch =
      temple.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      temple.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || temple.category === selectedCategory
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
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Sacred Temples</h1>
          <div className="w-24 h-1 bg-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Explore India's most revered temples where you can book pujas and chadhavas through our platform. Experience
            the divine blessings from these sacred places.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <Input
              type="text"
              placeholder="Search temples by name or location..."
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

        {/* Temples Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemples.map((temple) => (
            <motion.div
              key={temple.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-lg overflow-hidden shadow-md"
              onClick={() => setSelectedTemple(selectedTemple === temple.id ? null : temple.id)}
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={temple.image || "/placeholder.svg"}
                  alt={temple.name}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{temple.name}</h3>
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin size={16} className="mr-1 text-orange-500" />
                  <span className="text-sm">{temple.location}</span>
                </div>

                {selectedTemple === temple.id ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2 mb-4"
                  >
                    <p className="text-gray-600 text-sm mb-3">{temple.description}</p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex">
                        <span className="font-medium w-24">Established:</span>
                        <span>{temple.established}</span>
                      </div>
                      <div className="flex">
                        <span className="font-medium w-24">Timing:</span>
                        <span>{temple.timing}</span>
                      </div>
                      <div className="flex">
                        <span className="font-medium w-24">Significance:</span>
                        <span>{temple.significance}</span>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{temple.description}</p>
                )}

                <div className="flex justify-between items-center">
                  <Button
                    variant="outline"
                    className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedTemple(selectedTemple === temple.id ? null : temple.id)
                    }}
                  >
                    {selectedTemple === temple.id ? "Show Less" : "View Details"}
                  </Button>
                  <Link href={`/booking?temple=${temple.id}`}>
                    <Button className="bg-orange-500 hover:bg-orange-600">Book Puja</Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No results message */}
        {filteredTemples.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl text-gray-600">No temples found matching your search criteria.</h3>
            <p className="text-gray-500 mt-2">Try adjusting your filters or search term.</p>
          </div>
        )}

        {/* Upcoming Events Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Upcoming Temple Events</h2>

          <Tabs defaultValue="events" className="w-full">
            <TabsList className="mb-6">
              <TabsTrigger value="events">Events Calendar</TabsTrigger>
              <TabsTrigger value="festivals">Major Festivals</TabsTrigger>
            </TabsList>

            <TabsContent value="events">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {upcomingEvents.map((event) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="bg-white rounded-lg overflow-hidden shadow-md"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image src={event.image || "/placeholder.svg"} alt={event.title} fill className="object-cover" />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">{event.title}</h3>
                      <div className="flex items-center text-gray-600 mb-2">
                        <Calendar size={16} className="mr-1 text-orange-500" />
                        <span className="text-sm">{event.date}</span>
                      </div>
                      <div className="flex items-center text-gray-600 mb-4">
                        <MapPin size={16} className="mr-1 text-orange-500" />
                        <span className="text-sm">{event.temple}</span>
                      </div>
                      <Button className="w-full bg-orange-500 hover:bg-orange-600">Book Special Puja</Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="festivals">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="space-y-6">
                  <div className="flex flex-col md:flex-row gap-4 border-b pb-6">
                    <div className="md:w-1/4">
                      <div className="bg-orange-100 rounded-lg p-4 text-center">
                        <h3 className="text-xl font-bold text-orange-600">April 2023</h3>
                        <p className="text-orange-800">22-30</p>
                      </div>
                    </div>
                    <div className="md:w-3/4">
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">Navratri Festival</h3>
                      <p className="text-gray-600 mb-3">
                        A nine-night festival celebrating the divine feminine. Special pujas are performed at Devi
                        temples across India.
                      </p>
                      <div className="flex items-center text-gray-600 mb-4">
                        <MapPin size={16} className="mr-1 text-orange-500" />
                        <span className="text-sm">All Devi Temples</span>
                      </div>
                      <Button className="bg-orange-500 hover:bg-orange-600">Book Festival Puja</Button>
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row gap-4 border-b pb-6">
                    <div className="md:w-1/4">
                      <div className="bg-orange-100 rounded-lg p-4 text-center">
                        <h3 className="text-xl font-bold text-orange-600">July 2023</h3>
                        <p className="text-orange-800">1</p>
                      </div>
                    </div>
                    <div className="md:w-3/4">
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">Rath Yatra</h3>
                      <p className="text-gray-600 mb-3">
                        The famous chariot festival of Lord Jagannath. Thousands gather to pull the massive chariots
                        through the streets of Puri.
                      </p>
                      <div className="flex items-center text-gray-600 mb-4">
                        <MapPin size={16} className="mr-1 text-orange-500" />
                        <span className="text-sm">Jagannath Temple, Puri</span>
                      </div>
                      <Button className="bg-orange-500 hover:bg-orange-600">Book Festival Puja</Button>
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="md:w-1/4">
                      <div className="bg-orange-100 rounded-lg p-4 text-center">
                        <h3 className="text-xl font-bold text-orange-600">August 2023</h3>
                        <p className="text-orange-800">30-31</p>
                      </div>
                    </div>
                    <div className="md:w-3/4">
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">Krishna Janmashtami</h3>
                      <p className="text-gray-600 mb-3">
                        Celebration of Lord Krishna's birth. Temples are beautifully decorated and special midnight arti
                        is performed.
                      </p>
                      <div className="flex items-center text-gray-600 mb-4">
                        <MapPin size={16} className="mr-1 text-orange-500" />
                        <span className="text-sm">All Krishna Temples</span>
                      </div>
                      <Button className="bg-orange-500 hover:bg-orange-600">Book Festival Puja</Button>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Virtual Temple Tours Section */}
        <div className="mt-16">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Virtual Temple Tours</h2>
            <Button
              variant="outline"
              className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
            >
              View All Tours
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-lg overflow-hidden shadow-md"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="/virtual-tours/kashi-vishwanath.jpg"
                  alt="Kashi Vishwanath Virtual Tour"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-2">Kashi Vishwanath Temple Virtual Tour</h3>
                    <div className="flex items-center text-white/80 mb-4">
                      <Clock size={16} className="mr-1" />
                      <span className="text-sm">Duration: 30 minutes</span>
                    </div>
                    <Button className="bg-orange-500 hover:bg-orange-600">Start Tour</Button>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-lg overflow-hidden shadow-md"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="/virtual-tours/tirupati.jpg"
                  alt="Tirupati Balaji Virtual Tour"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-2">Tirupati Balaji Temple Virtual Tour</h3>
                    <div className="flex items-center text-white/80 mb-4">
                      <Clock size={16} className="mr-1" />
                      <span className="text-sm">Duration: 45 minutes</span>
                    </div>
                    <Button className="bg-orange-500 hover:bg-orange-600">Start Tour</Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

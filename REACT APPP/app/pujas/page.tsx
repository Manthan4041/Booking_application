"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const pujas = [
  {
    id: 1,
    name: "Mangala Gauri Mandir Kashi - Puja for Marriage",
    temple: "Mangala Gauri Mandir,Kashi ",
    location: "Kashi",
    image: "\Maa Mangala  Gauri Mandir, Kashi.png",
    category: "Special",
    description:
      "Mangala Gauri Puja is a special prayer to the goddess Maa Mangala Gauri, who helps with marriage and happiness in married life.",
  },
  {
    id: 2,
    name: "Santaneshwar Mahadev Rudrabhishek Puja",
    temple: "Santaneshwar Mahadev",
    location: "Kashi",
    image: "\landing page santaneshwar Mandir Puja Kashi.png",
    category: "Premium",
    description:
      "At the Santaneshwar Mahadev Temple, the Shivling is worshipped, especially by couples wishing for children. It is believed that performing rituals and abhishek here can bring Lord Shiva's blessings for parenthood. This temple is a unique place where devotees pray to fulfill their desires.",
  },
  {
    id: 3,
    name: "Mahamrityunjaya Mantra Chanting & Rudrabhishek",
    temple: "Mahamrityunjaya Mandir, Kashi",
    location: "Varanasi",
    image: "\landing page Mrityunjay  Mahadev Mandir, Kashi (1)-min_11zon (1).png",
    category: "Special",
    description:
      "Mahamrityunjaya Puja is a powerful ritual dedicated to Lord Shiva, performed to overcome challenges, illnesses, and unforeseen dangers in life. This puja involves chanting the Mahamrityunjaya Mantra and performing Rudrabhishek, which are believed to bring immense benefits. Through this ritual, devotees seek Lord Shiva's blessings for peace, protection, and good health.",
  },
  {
    id: 4,
    name: "Rinamukteshwar Mahadev Puja - Freedom from Debt",
    temple: "Rinamukteshwar Mahadev Mandir",
    location: "Kashi",
    image: "\Landing page Rinmukteshwar Mahadev Mandir Puja Kashi.png",
    category: "Regular",
    description:
      "Are you worried about the burden of debt that doesn't seem to end? Increasing loans, financial struggles, and the monthly grind can leave you exhausted. Worship at the Rinamukteshwar Mahadev Temple is believed to provide relief from these troubles. With sincere prayers, devotees receive blessings for debt relief, stability, and prosperity. Lord Rinamukteshwar Mahadev's grace not only helps overcome financial burdens but also brings peace and abundance into life.",
  },
  {
    id: 5,
    name: "Maa Kamakhya Visesh Tantra Siddhi Puja",
    temple: "Maa Kamakhya Devi Mandir",
    location: "Kashi",
    image: "",
    category: "Regular",
    description:
      "The Maa Kamakhya Temple in Kashi (Varanasi) is a significant spiritual and tantric center, dedicated to Maa Kamakhya, the goddess of power, prosperity, fertility, and spiritual wisdom. Known for its ancient tantric practices, the temple attracts devotees seeking divine blessings for overcoming obstacles, spiritual growth, and material abundance. The Maa Kamakhya Visesh Tantra Siddhi Puja is a potent ritual to remove negativity, enhance spiritual discipline, and bring peace and protection into life.",
  },
  {
    id: 6,
    name: "Chintamani Ganesh Puja",
    temple: "Chinamani Ganesh Mandir",
    location: "Kashi",
    image: "/pujas/navagraha.jpg",
    category: "Premium",
    description:
      "The Shri Chintamani Ganesh Temple in Kashi is a sacred site where Lord Ganesh is worshipped in his Chintamani form. This temple is especially revered by those seeking relief from worries and challenges in life. Lord Ganesh is believed to remove obstacles and grant peace, prosperity, and success to his devotees.",
  },
  {
    id: 7,
    name: "GauriKedareshwar Mahadev Rudrabhishek Puja",
    temple: "Gauri Kedareshwar Mandir",
    location: "Kashi",
    image: "/pujas/navagraha.jpg",
    category: "Premium",
    description:
      "Gaurikedeshwar Temple is one of the 12 Jyotirlingas of Lord Shiva located in Kashi. It is worshipped in the Kedarnath form of Lord Shiva. By worshipping here, devotees get relief from all the troubles of life and their virtue increases. It is believed that by worshipping in this temple, devotees get seven times more virtue than Kedarnath Dham. This temple is one of the major pilgrimage sites of Kashi and worshipping here gives spiritual peace and prosperity",
  },
];

export default function PujasPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [mounted, setMounted] = useState(false);
  const [visiblePujas, setVisiblePujas] = useState(6);
  const lastPujaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredPujas = pujas.filter((puja) => {
    const matchesSearch =
      puja.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      puja.temple.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory && selectedCategory !== "all"
        ? puja.category === selectedCategory
        : true;
    const matchesLocation =
      selectedLocation && selectedLocation !== "all"
        ? puja.location === selectedLocation
        : true;

    return matchesSearch && matchesCategory && matchesLocation;
  });

  const handleLoadMore = () => {
    if (!mounted) return;
    
    setVisiblePujas((prev) => {
      const newValue = Math.min(prev + 6, filteredPujas.length);
      
      if (typeof window !== 'undefined') {
        requestAnimationFrame(() => {
          if (lastPujaRef.current) {
            lastPujaRef.current.scrollIntoView({
              behavior: 'smooth',
              block: 'center'
            });
          }
        });
      }
      
      return newValue;
    });
  };

  const categories = [...new Set(pujas.map((puja) => puja.category))];
  const locations = [...new Set(pujas.map((puja) => puja.location))];

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const staggerContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  if (!mounted) {
    return null;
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
            <Image
              src="/family-sits-table-with-sign-that-says-god-min (1).jpg"
              alt="Family performing puja"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-900/40" />
          </div>

          <div className="relative py-16 px-8 md:py-24 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-2xl"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Sacred Pujas
              </h1>
              <p className="text-lg text-white/90 mb-8">
                Experience the divine blessings through authentic Vedic rituals
                performed by experienced pandits at India's most revered temples
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link href="/booking?type=puja">
                    <Button
                      size="lg"
                      className="bg-orange-500 hover:bg-orange-600 btn-primary"
                    >
                      Book a Puja
                    </Button>
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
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
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <Input
                type="text"
                placeholder="Search pujas or temples..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            >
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

            <Select
              value={selectedLocation}
              onValueChange={setSelectedLocation}
            >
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

        {/* Pujas List */}
        <AnimatePresence mode="wait">
          <motion.div
            key="pujas-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredPujas.slice(0, visiblePujas).map((puja, index) => (
              <motion.div
                key={puja.id}
                ref={index === visiblePujas - 1 ? lastPujaRef : null}
                variants={fadeInUpVariants}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow temple-card"
                layout
              >
                <div className="relative h-48 image-zoom-container">
                  <Image
                    src={puja.image || "/placeholder.svg?height=192&width=400"}
                    alt={puja.name}
                    fill
                    className="object-cover temple-image"
                  />
                  <div className="absolute top-3 right-3 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {puja.category}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 hover:text-orange-500 transition-colors">
                    {puja.name}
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
                      {puja.temple}, {puja.location}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {puja.description}
                  </p>

                  <div className="flex justify-between items-center">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Link href={`/booking?type=puja&id=${puja.id}&name=${encodeURIComponent(puja.name)}`}>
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
        </AnimatePresence>

        {/* Load More Button */}
        {filteredPujas.length > visiblePujas && mounted && (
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
                onClick={handleLoadMore}
              >
                Load More
              </Button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

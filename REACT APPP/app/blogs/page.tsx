"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Search, Calendar, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const blogs = [
  {
    id: 1,
    title: "The Significance of Ganesh Chaturthi",
    excerpt: "Learn about the importance and rituals of Ganesh Chaturthi, one of the most popular Hindu festivals.",
    image: "/blogs/ganesh-chaturthi.jpg",
    date: "August 15, 2023",
    author: "Pandit Sharma",
    category: "Festivals",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Understanding the Power of Mantras",
    excerpt: "Explore the science and spirituality behind sacred Sanskrit mantras and their effects on consciousness.",
    image: "/blogs/mantras.jpg",
    date: "July 22, 2023",
    author: "Dr. Anil Gupta",
    category: "Spirituality",
    readTime: "8 min read",
  },
  {
    id: 3,
    title: "The Sacred Rivers of India",
    excerpt: "Discover the spiritual significance of India's holy rivers and their role in Hindu traditions.",
    image: "/blogs/sacred-rivers.jpg",
    date: "June 10, 2023",
    author: "Maya Desai",
    category: "Sacred Geography",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Navratri: Nine Nights of Divine Feminine",
    excerpt: "Understand the symbolism and rituals of Navratri, the festival celebrating the divine feminine energy.",
    image: "/blogs/navratri.jpg",
    date: "May 5, 2023",
    author: "Pandit Sharma",
    category: "Festivals",
    readTime: "7 min read",
  },
  {
    id: 5,
    title: "The Philosophy of Bhagavad Gita",
    excerpt: "Explore the timeless wisdom and practical teachings of the Bhagavad Gita for modern life.",
    image: "/blogs/bhagavad-gita.jpg",
    date: "April 18, 2023",
    author: "Dr. Anil Gupta",
    category: "Philosophy",
    readTime: "10 min read",
  },
  {
    id: 6,
    title: "Temple Architecture: Symbolism and Science",
    excerpt: "Discover the hidden meanings and scientific principles behind Hindu temple architecture.",
    image: "/blogs/temple-architecture.jpg",
    date: "March 7, 2023",
    author: "Raj Patel",
    category: "Architecture",
    readTime: "9 min read",
  },
]

export default function BlogsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory ? blog.category === selectedCategory : true

    return matchesSearch && matchesCategory
  })

  const categories = [...new Set(blogs.map((blog) => blog.category))]

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="relative rounded-xl overflow-hidden mb-12">
          <div className="absolute inset-0">
            <Image src="/blogs-banner.jpg" alt="Blogs Banner" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-900/40" />
          </div>

          <div className="relative py-16 px-8 md:py-24 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Spiritual Insights</h1>
              <p className="text-lg text-white/90 mb-8">
                Explore our collection of articles on Hindu traditions, rituals, philosophy, and spiritual practices
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
                  Latest Articles
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-900"
                >
                  Subscribe
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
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
          </div>
        </div>

        {/* Featured Article */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-lg overflow-hidden shadow-lg"
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative h-64 md:h-auto">
                <Image src="/blogs/featured-article.jpg" alt="Featured Article" fill className="object-cover" />
                <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Featured
                </div>
              </div>

              <div className="p-6 md:p-8">
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <div className="flex items-center mr-4">
                    <Calendar size={16} className="mr-1" />
                    <span>September 1, 2023</span>
                  </div>
                  <div className="flex items-center">
                    <User size={16} className="mr-1" />
                    <span>Dr. Anil Gupta</span>
                  </div>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                  The Spiritual Significance of Temples in Hindu Tradition
                </h2>

                <p className="text-gray-600 mb-6">
                  Temples in Hinduism are not merely places of worship but cosmic centers that connect the human realm
                  with the divine. This article explores the deep symbolism, architectural marvels, and spiritual
                  practices associated with Hindu temples.
                </p>

                <Button className="bg-orange-500 hover:bg-orange-600">Read Full Article</Button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Blogs List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((blog) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <Link href={`/blogs/${blog.id}`}>
                <div className="relative h-48">
                  <Image
                    src={blog.image || "/placeholder.svg"}
                    alt={blog.title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {blog.category}
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center text-gray-500 text-sm mb-3">
                    <div className="flex items-center mr-4">
                      <Calendar size={14} className="mr-1" />
                      <span>{blog.date}</span>
                    </div>
                    <div className="flex items-center">
                      <User size={14} className="mr-1" />
                      <span>{blog.author}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-2 hover:text-orange-500 transition-colors">
                    {blog.title}
                  </h3>

                  <p className="text-gray-600 mb-4 line-clamp-3">{blog.excerpt}</p>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">{blog.readTime}</span>
                    <span className="text-orange-500 font-medium hover:underline">Read More</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredBlogs.length > 0 && (
          <div className="mt-12 text-center">
            <Button
              size="lg"
              variant="outline"
              className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
            >
              Load More Articles
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}


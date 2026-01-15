"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react"

const Footer = () => {
  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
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
    <footer className="bg-blue-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* About */}
          <motion.div variants={fadeInUpVariants}>
            <div className="flex items-center mb-4">
              <div className="relative h-10 w-10 mr-3">
                <Image src="/logo-white.png" alt="Hindu Mandir Puja Logo" fill className="object-contain" />
              </div>
              <h3 className="text-xl font-bold">Hindu Mandir Puja</h3>
            </div>
            <p className="text-blue-200 mb-4">
              Connecting devotees with sacred temples across India through online pujas, live darshan, and prasad
              delivery services.
            </p>
            <div className="flex space-x-4">
              <motion.div whileHover={{ scale: 1.2, y: -3 }} whileTap={{ scale: 0.9 }}>
                <Link href="#" className="text-blue-200 hover:text-orange-500 transition-colors">
                  <Facebook size={20} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.2, y: -3 }} whileTap={{ scale: 0.9 }}>
                <Link href="#" className="text-blue-200 hover:text-orange-500 transition-colors">
                  <Twitter size={20} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.2, y: -3 }} whileTap={{ scale: 0.9 }}>
                <Link href="#" className="text-blue-200 hover:text-orange-500 transition-colors">
                  <Instagram size={20} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.2, y: -3 }} whileTap={{ scale: 0.9 }}>
                <Link href="#" className="text-blue-200 hover:text-orange-500 transition-colors">
                  <Youtube size={20} />
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeInUpVariants}>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <motion.li whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                <Link href="/about" className="text-blue-200 hover:text-orange-500 transition-colors">
                  About Us
                </Link>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                <Link href="/pujas" className="text-blue-200 hover:text-orange-500 transition-colors">
                  Pujas
                </Link>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                <Link href="/chadhavas" className="text-blue-200 hover:text-orange-500 transition-colors">
                  Chadhavas
                </Link>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                <Link href="/temples" className="text-blue-200 hover:text-orange-500 transition-colors">
                  Temples
                </Link>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                <Link href="/blogs" className="text-blue-200 hover:text-orange-500 transition-colors">
                  Blogs
                </Link>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                <Link href="/contact" className="text-blue-200 hover:text-orange-500 transition-colors">
                  Contact Us
                </Link>
              </motion.li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeInUpVariants}>
            <h3 className="text-xl font-bold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <motion.li whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                <Link href="/services/online-puja" className="text-blue-200 hover:text-orange-500 transition-colors">
                  Online Puja
                </Link>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                <Link href="/services/live-darshan" className="text-blue-200 hover:text-orange-500 transition-colors">
                  Live Darshan
                </Link>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                <Link
                  href="/services/prasad-delivery"
                  className="text-blue-200 hover:text-orange-500 transition-colors"
                >
                  Prasad Delivery
                </Link>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                <Link href="/services/temple-tours" className="text-blue-200 hover:text-orange-500 transition-colors">
                  Temple Tours
                </Link>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                <Link href="/services/astrology" className="text-blue-200 hover:text-orange-500 transition-colors">
                  Astrology Services
                </Link>
              </motion.li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeInUpVariants}>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <motion.li
                className="flex items-start"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <MapPin size={20} className="mr-3 text-orange-500 flex-shrink-0 mt-1" />
                <span className="text-blue-200">123 Temple Street, Spiritual Complex, New Delhi, India - 110001</span>
              </motion.li>
              <motion.li
                className="flex items-center"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Phone size={20} className="mr-3 text-orange-500" />
                <span className="text-blue-200">+91 98765 43210</span>
              </motion.li>
              <motion.li
                className="flex items-center"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Mail size={20} className="mr-3 text-orange-500" />
                <span className="text-blue-200">info@hindumandirpuja.com</span>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        <hr className="border-blue-800 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-blue-200 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Hindu Mandir Puja. All rights reserved.
          </p>
          <div className="flex space-x-4 text-sm text-blue-200">
            <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
              <Link href="/privacy-policy" className="hover:text-orange-500 transition-colors">
                Privacy Policy
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
              <Link href="/terms-of-service" className="hover:text-orange-500 transition-colors">
                Terms of Service
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
              <Link href="/refund-policy" className="hover:text-orange-500 transition-colors">
                Refund Policy
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer


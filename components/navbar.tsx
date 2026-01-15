"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const toggleDropdown = (dropdown: string) => {
    if (activeDropdown === dropdown) {
      setActiveDropdown(null)
    } else {
      setActiveDropdown(dropdown)
    }
  }

  const closeMenu = () => {
    setIsOpen(false)
    setActiveDropdown(null)
  }

  const navLinks = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "Pujas",
      href: "/pujas",
      dropdown: [
        { name: "Daily Pujas", href: "/pujas?category=daily" },
        { name: "Special Pujas", href: "/pujas?category=special" },
        { name: "Festival Pujas", href: "/pujas?category=festival" },
      ],
    },
    {
      name: "Chadhavas",
      href: "/chadhavas",
      dropdown: [
        { name: "Regular Offerings", href: "/chadhavas?category=regular" },
        { name: "Special Offerings", href: "/chadhavas?category=special" },
        { name: "Premium Offerings", href: "/chadhavas?category=premium" },
      ],
    },
    {
      name: "Temples",
      href: "/temples",
    },
    {
      name: "Blogs",
      href: "/blogs",
    },
    {
      name: "Contact",
      href: "/contact",
    },
  ]

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="relative h-12 w-12 mr-2">
              <Image src="/logo.png" alt="Hindu Mandir Puja Logo" fill className="object-contain" />
            </div>
            <div>
              <h1
                className={`font-bold text-lg md:text-xl ${
                  isScrolled ? "text-orange-500" : "text-orange-500"
                } transition-colors`}
              >
                Hindu Mandir
              </h1>
              <p className={`text-xs ${isScrolled ? "text-gray-600" : "text-white"} transition-colors`}>
                Online Puja Services
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                {link.dropdown ? (
                  <button
                    className={`px-3 py-2 rounded-md flex items-center ${
                      isScrolled ? "text-gray-800 hover:text-orange-500" : "text-white hover:text-orange-300"
                    } transition-colors`}
                    onClick={() => toggleDropdown(link.name)}
                  >
                    {link.name}
                    <ChevronDown
                      size={16}
                      className={`ml-1 transition-transform ${activeDropdown === link.name ? "rotate-180" : ""}`}
                    />
                  </button>
                ) : (
                  <Link
                    href={link.href}
                    className={`px-3 py-2 rounded-md ${
                      isScrolled ? "text-gray-800 hover:text-orange-500" : "text-white hover:text-orange-300"
                    } transition-colors`}
                  >
                    {link.name}
                  </Link>
                )}

                {link.dropdown && (
                  <AnimatePresence>
                    {activeDropdown === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 mt-1 w-48 bg-white rounded-md shadow-lg py-1 z-10"
                      >
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="block px-4 py-2 text-gray-800 hover:bg-orange-50 hover:text-orange-500"
                            onClick={closeMenu}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Login/Register Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link href="/login">
              <Button
                variant="outline"
                className={`${
                  isScrolled
                    ? "border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
                    : "border-white text-white hover:bg-white hover:text-orange-500"
                }`}
              >
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">Register</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-800 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X size={24} className={isScrolled ? "text-gray-800" : "text-white"} />
            ) : (
              <Menu size={24} className={isScrolled ? "text-gray-800" : "text-white"} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t"
          >
            <div className="container mx-auto px-4 py-4">
              <nav className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <div key={link.name} className="w-full">
                    {link.dropdown ? (
                      <div className="w-full">
                        <button
                          className="flex items-center justify-between w-full px-3 py-2 text-gray-800 hover:text-orange-500"
                          onClick={() => toggleDropdown(link.name)}
                        >
                          {link.name}
                          <ChevronDown
                            size={16}
                            className={`transition-transform ${activeDropdown === link.name ? "rotate-180" : ""}`}
                          />
                        </button>

                        <AnimatePresence>
                          {activeDropdown === link.name && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="pl-4 border-l-2 border-orange-200 ml-3 mt-1"
                            >
                              {link.dropdown.map((item) => (
                                <Link
                                  key={item.name}
                                  href={item.href}
                                  className="block px-3 py-2 text-gray-600 hover:text-orange-500"
                                  onClick={closeMenu}
                                >
                                  {item.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={link.href}
                        className="block px-3 py-2 text-gray-800 hover:text-orange-500"
                        onClick={closeMenu}
                      >
                        {link.name}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>

              <div className="mt-6 flex flex-col space-y-3">
                <Link href="/login" onClick={closeMenu}>
                  <Button
                    variant="outline"
                    className="w-full border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/register" onClick={closeMenu}>
                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">Register</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar

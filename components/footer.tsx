import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center mb-4">
              <Image src="/logo.png" alt="Hindu Mandir Puja Logo" width={50} height={50} />
              <div className="ml-3">
                <h3 className="font-bold text-lg text-orange-500">Hindu Mandir Puja</h3>
                <p className="text-xs text-gray-400">Your faith & our service</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Hindu Mandir Puja is a trusted spiritual platform for offering pujas and chadhavas at India's most famous
              temples. We connect devotees worldwide with authentic temple rituals.
            </p>
            <div className="flex space-x-4">
              <Link href="https://facebook.com" className="text-gray-400 hover:text-orange-500">
                <Facebook size={20} />
              </Link>
              <Link href="https://twitter.com" className="text-gray-400 hover:text-orange-500">
                <Twitter size={20} />
              </Link>
              <Link href="https://instagram.com" className="text-gray-400 hover:text-orange-500">
                <Instagram size={20} />
              </Link>
              <Link href="https://youtube.com" className="text-gray-400 hover:text-orange-500">
                <Youtube size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/pujas" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Pujas
                </Link>
              </li>
              <li>
                <Link href="/chadhavas" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Chadhavas
                </Link>
              </li>
              <li>
                <Link href="/temples" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Temples
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/pujas?category=marriage" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Marriage Pujas
                </Link>
              </li>
              <li>
                <Link
                  href="/pujas?category=rudrabhishek"
                  className="text-gray-400 hover:text-orange-500 transition-colors"
                >
                  Rudrabhishek
                </Link>
              </li>
              <li>
                <Link href="/pujas?category=special" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Special Pujas
                </Link>
              </li>
              <li>
                <Link
                  href="/chadhavas?category=regular"
                  className="text-gray-400 hover:text-orange-500 transition-colors"
                >
                  Regular Offerings
                </Link>
              </li>
              <li>
                <Link
                  href="/chadhavas?category=premium"
                  className="text-gray-400 hover:text-orange-500 transition-colors"
                >
                  Premium Offerings
                </Link>
              </li>
              <li>
                <Link href="/prasad" className="text-gray-400 hover:text-orange-500 transition-colors">
                  Prasad Delivery
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={18} className="text-orange-500 mr-2 mt-1" />
                <span className="text-gray-400">123 Temple Street, Varanasi, Uttar Pradesh, India - 221001</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="text-orange-500 mr-2" />
                <span className="text-gray-400">+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="text-orange-500 mr-2" />
                <span className="text-gray-400">info@hindumandirpuja.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Hindu Mandir Puja. All rights reserved.</p>
          <div className="mt-2 flex justify-center space-x-4">
            <Link href="/privacy-policy" className="hover:text-orange-500 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-orange-500 transition-colors">
              Terms of Service
            </Link>
            <Link href="/refund-policy" className="hover:text-orange-500 transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

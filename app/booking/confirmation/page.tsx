"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import confetti from "canvas-confetti"
import { Check, Calendar, MapPin, Clock, Download, Share2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import BookingSteps from "@/components/booking-steps"

export default function ConfirmationPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const bookingType = searchParams.get("type") || "puja"
  const bookingId = searchParams.get("id") || "1"
  const paymentId = searchParams.get("payment") || "pay_123456789"

  const [bookingDetails, setBookingDetails] = useState<any>(null)

  useEffect(() => {
    // Trigger confetti animation on page load
    const duration = 3 * 1000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min
    }

    const interval: NodeJS.Timeout = setInterval(() => {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)

      // since particles fall down, start a bit higher than random
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      })
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      })
    }, 250)

    // Fetch booking details - in a real app, this would be an API call
    // Here we're just simulating it with mock data
    const mockBookingDetails = {
      puja: {
        id: "PJA" + Math.floor(100000 + Math.random() * 900000),
        name: "Mangala Gauri Mandir Kashi - Puja for Marriage",
        image: "/pujas/mangala-gauri.jpg",
        location: "Mangala Gauri Temple, Kashi",
        date: "May 15, 2023",
        time: "10:00 AM",
        price: 1100,
        gst: 198,
        total: 1298,
        customerName: "Rajesh Sharma",
        customerEmail: "rajesh.sharma@example.com",
        paymentId: paymentId,
      },
      chadhava: {
        id: "CHA" + Math.floor(100000 + Math.random() * 900000),
        name: "Kashi Vishwanath Temple Chadhava",
        image: "/chadhavas/vishwanath-chadhava.jpg",
        location: "Kashi Vishwanath Temple, Varanasi",
        date: "May 15, 2023",
        time: "10:00 AM",
        price: 1100,
        gst: 198,
        total: 1298,
        customerName: "Rajesh Sharma",
        customerEmail: "rajesh.sharma@example.com",
        paymentId: paymentId,
      },
    }

    setBookingDetails(mockBookingDetails[bookingType as keyof typeof mockBookingDetails])

    return () => clearInterval(interval)
  }, [bookingType, paymentId])

  if (!bookingDetails) {
    return <div className="min-h-screen pt-24 pb-16 bg-cream flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-cream">
      <div className="container mx-auto px-4">
        <BookingSteps currentStep={3} />

        <div className="max-w-3xl mx-auto mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-lg shadow-md overflow-hidden"
          >
            <div className="bg-green-50 p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <Check size={32} className="text-green-600" />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h1>
              <p className="text-gray-600">
                Your booking has been successfully confirmed. We've sent the details to your email.
              </p>
              <p className="text-gray-600 mt-2">
                Booking ID: <span className="font-semibold">{bookingDetails.id}</span>
              </p>
            </div>

            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-8">
                {/* Booking Details */}
                <div className="md:w-1/2">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Booking Details</h2>

                  <div className="relative h-48 rounded-lg overflow-hidden mb-4">
                    <Image
                      src={bookingDetails.image || "/placeholder.svg"}
                      alt={bookingDetails.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <h3 className="text-lg font-medium text-gray-800 mb-3">{bookingDetails.name}</h3>

                  <div className="space-y-3">
                    <div className="flex items-center text-gray-600">
                      <MapPin size={18} className="mr-2 text-orange-500" />
                      <span>{bookingDetails.location}</span>
                    </div>

                    <div className="flex items-center text-gray-600">
                      <Calendar size={18} className="mr-2 text-orange-500" />
                      <span>{bookingDetails.date}</span>
                    </div>

                    <div className="flex items-center text-gray-600">
                      <Clock size={18} className="mr-2 text-orange-500" />
                      <span>{bookingDetails.time}</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 my-4 pt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Price:</span>
                      <span>₹{bookingDetails.price}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">GST (18%):</span>
                      <span>₹{bookingDetails.gst}</span>
                    </div>
                    <div className="flex justify-between items-center font-bold text-lg mt-2">
                      <span>Total:</span>
                      <span className="text-orange-600">₹{bookingDetails.total}</span>
                    </div>
                    <div className="flex justify-between items-center mt-2 text-sm text-gray-600">
                      <span>Payment ID:</span>
                      <span>{bookingDetails.paymentId}</span>
                    </div>
                  </div>
                </div>

                {/* Customer Details & Actions */}
                <div className="md:w-1/2">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Customer Information</h2>

                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <p className="mb-2">
                      <span className="font-medium">Name:</span> {bookingDetails.customerName}
                    </p>
                    <p>
                      <span className="font-medium">Email:</span> {bookingDetails.customerEmail}
                    </p>
                  </div>

                  <h3 className="text-lg font-medium text-gray-800 mb-3">What's Next?</h3>

                  <div className="space-y-4 text-gray-600 mb-6">
                    <p>Our priest will perform the {bookingType} on your behalf on the scheduled date and time.</p>
                    <p>You will receive photos and videos of the {bookingType} within 24 hours after completion.</p>
                    <p>The prasad will be shipped to your address within 3-5 working days.</p>
                  </div>

                  <div className="space-y-3">
                    <Button className="w-full flex items-center justify-center bg-orange-500 hover:bg-orange-600">
                      <Download size={18} className="mr-2" />
                      Download Receipt
                    </Button>

                    <Button variant="outline" className="w-full flex items-center justify-center">
                      <Share2 size={18} className="mr-2" />
                      Share Booking Details
                    </Button>

                    <Link href="/dashboard">
                      <Button variant="outline" className="w-full flex items-center justify-center mt-2">
                        View My Bookings
                        <ArrowRight size={18} className="ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

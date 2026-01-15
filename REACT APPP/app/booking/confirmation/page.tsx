"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { CheckCircle, Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import BookingSteps from "@/components/booking-steps"
import confetti from "canvas-confetti"

export default function ConfirmationPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const type = searchParams.get("type") || "puja"
  const packageType = searchParams.get("package") || "standard"
  const [bookingId, setBookingId] = useState("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Generate a booking ID only after component is mounted on client
    const randomId = Math.floor(100000 + Math.random() * 900000).toString()
    setBookingId(randomId)

    // Only run confetti after component is mounted
    if (typeof window !== 'undefined') {
      const duration = 3 * 1000
      const startTime = Date.now()
      const animationEnd = startTime + duration
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

      function randomInRange(min: number, max: number) {
        return Math.random() * (max - min) + min
      }

      const interval: any = setInterval(() => {
        const timeLeft = animationEnd - Date.now()

        if (timeLeft <= 0) {
          return clearInterval(interval)
        }

        const particleCount = 50 * (timeLeft / duration)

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

      return () => clearInterval(interval)
    }
  }, [])

  // Only render content after mounting on client
  if (!mounted) {
    return null // or a loading spinner
  }

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-cream">
      <div className="container mx-auto px-4">
        <BookingSteps currentStep={3} />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUpVariants}
          className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden mt-8 text-center"
        >
          <div className="bg-green-50 py-10 px-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 0.2,
              }}
              className="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6"
            >
              <CheckCircle className="w-16 h-16 text-green-600" />
            </motion.div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Booking Confirmed!</h1>
            <p className="text-lg text-gray-600">
              Your {type === "puja" ? "puja" : "chadhava"} booking has been successfully confirmed.
            </p>
          </div>

          <div className="p-6 md:p-10">
            <div className="bg-orange-50 border border-orange-100 rounded-lg p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Booking Details</h2>

              <div className="grid gap-4 md:grid-cols-2 text-left">
                <div className="space-y-1">
                  <p className="text-gray-500 text-sm">Booking ID</p>
                  <p className="font-medium">{bookingId}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-gray-500 text-sm">Package</p>
                  <p className="font-medium capitalize">{packageType} Package</p>
                </div>

                <div className="space-y-1 flex items-start">
                  <Calendar className="w-5 h-5 text-orange-500 mr-2 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-500 text-sm">Date & Time</p>
                    <p className="font-medium">May 15, 2023 • 10:30 AM</p>
                  </div>
                </div>

                <div className="space-y-1 flex items-start">
                  <MapPin className="w-5 h-5 text-orange-500 mr-2 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-500 text-sm">Temple</p>
                    <p className="font-medium">Siddhivinayak Temple, Mumbai</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h2 className="text-xl font-bold text-gray-800">What's Next?</h2>

              <div className="text-left space-y-4">
                <div className="flex items-start">
                  <div className="bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center text-blue-600 font-bold mr-3 mt-0.5 flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">Confirmation Email</h3>
                    <p className="text-gray-600">
                      You will receive a detailed confirmation email with all the information about your booking.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center text-blue-600 font-bold mr-3 mt-0.5 flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">Pandit Assignment</h3>
                    <p className="text-gray-600">
                      Our team will assign an experienced pandit for your {type === "puja" ? "puja" : "chadhava"}.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-blue-100 rounded-full w-8 h-8 flex items-center justify-center text-blue-600 font-bold mr-3 mt-0.5 flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800">Pre-{type === "puja" ? "Puja" : "Chadhava"} Call</h3>
                    <p className="text-gray-600">
                      You will receive a call 24 hours before the scheduled time to confirm all details.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600 btn-primary"
                  onClick={() => router.push("/dashboard")}
                >
                  View My Bookings
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white btn-secondary"
                  onClick={() => router.push("/")}
                >
                  Return to Home
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}


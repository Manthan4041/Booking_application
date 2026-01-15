"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Image from "next/image"
import { motion } from "framer-motion"
import { Calendar, Clock, Check, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import BookingSteps from "@/components/booking-steps"

export default function BookingPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const type = searchParams.get("type") || "puja"
  const itemId = searchParams.get("id") || "1"
  const itemName = searchParams.get("name") || "Ganesh Puja"
  const temple = searchParams.get("temple") || "Siddhivinayak Temple"
  const price = searchParams.get("price") || "₹1,100"

  const [bookingDate, setBookingDate] = useState("")
  const [bookingTime, setBookingTime] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [specialRequests, setSpecialRequests] = useState("")
  const [selectedPackage, setSelectedPackage] = useState("standard")

  const packages = {
    standard: {
      name: "Standard Package",
      price: price,
      features: ["Basic puja ritual", "Online participation", "E-prasad certificate"],
    },
    premium: {
      name: "Premium Package",
      price: `₹${Number.parseInt(price.replace(/[^\d]/g, "")) * 1.5}`,
      features: ["Enhanced puja ritual", "Online participation", "Physical prasad delivery", "Video recording"],
    },
    deluxe: {
      name: "Deluxe Package",
      price: `₹${Number.parseInt(price.replace(/[^\d]/g, "")) * 2}`,
      features: [
        "Complete puja ritual",
        "Online participation",
        "Premium prasad box",
        "Video recording",
        "Personal consultation with pandit",
      ],
    },
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would submit the form data to your backend
    router.push(`/booking/confirmation?type=${type}&id=${itemId}&package=${selectedPackage}`)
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
        <BookingSteps currentStep={1} />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUpVariants}
          className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden mt-8"
        >
          <div className="relative h-48 md:h-64">
            <Image
              src={`/${type === "puja" ? "pujas" : "chadhavas"}-banner.jpg`}
              alt={`${type === "puja" ? "Puja" : "Chadhava"} Booking`}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-900/40 flex items-center">
              <div className="px-6 md:px-10">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  Book Your {type === "puja" ? "Puja" : "Chadhava"}
                </h1>
                <p className="text-white/90 text-lg">
                  {itemName} at {temple}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-10">
            <Tabs defaultValue="package" className="mb-8">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="package" className="text-lg">
                  Select Package
                </TabsTrigger>
                <TabsTrigger value="details" className="text-lg">
                  Personal Details
                </TabsTrigger>
              </TabsList>

              <TabsContent value="package" className="pt-6">
                <div className="grid gap-6 md:grid-cols-3">
                  {Object.entries(packages).map(([key, pkg]) => (
                    <motion.div
                      key={key}
                      whileHover={{ y: -5 }}
                      className={`border rounded-lg p-5 cursor-pointer transition-all ${
                        selectedPackage === key
                          ? "border-orange-500 bg-orange-50 shadow-md"
                          : "border-gray-200 hover:border-orange-300"
                      }`}
                      onClick={() => setSelectedPackage(key)}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="font-bold text-lg">{pkg.name}</h3>
                        {selectedPackage === key && (
                          <div className="bg-orange-500 text-white rounded-full p-1">
                            <Check size={16} />
                          </div>
                        )}
                      </div>
                      <p className="text-2xl font-bold text-orange-500 mb-4">{pkg.price}</p>
                      <ul className="space-y-2">
                        {pkg.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <Check size={18} className="text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button
                        className={`w-full mt-4 ${
                          selectedPackage === key
                            ? "bg-orange-500 hover:bg-orange-600"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                        onClick={() => setSelectedPackage(key)}
                      >
                        {selectedPackage === key ? "Selected" : "Select"}
                      </Button>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 flex justify-end">
                  <Button
                    size="lg"
                    className="bg-orange-500 hover:bg-orange-600 btn-primary"
                    onClick={() => {
                      document.querySelector('[data-value="details"]')?.scrollIntoView({ behavior: "smooth" })
                      ;(document.querySelector('[data-value="details"]') as HTMLButtonElement)?.click()
                    }}
                  >
                    Continue to Details <ChevronRight className="ml-2" size={18} />
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="details" className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="booking-date">Preferred Date</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <Input
                          id="booking-date"
                          type="date"
                          className="pl-10"
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="booking-time">Preferred Time</Label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <Input
                          id="booking-time"
                          type="time"
                          className="pl-10"
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address (for prasad delivery)</Label>
                    <Textarea
                      id="address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      rows={3}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="special-requests">Special Requests (optional)</Label>
                    <Textarea
                      id="special-requests"
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      rows={3}
                    />
                  </div>

                  <div className="pt-4 flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-500">Selected Package:</p>
                      <p className="font-medium">
                        {packages[selectedPackage as keyof typeof packages].name} -{" "}
                        {packages[selectedPackage as keyof typeof packages].price}
                      </p>
                    </div>

                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button type="submit" size="lg" className="bg-orange-500 hover:bg-orange-600 btn-primary">
                        Proceed to Payment <ChevronRight className="ml-2" size={18} />
                      </Button>
                    </motion.div>
                  </div>
                </form>
              </TabsContent>
            </Tabs>
          </div>
        </motion.div>
      </div>
    </div>
  )
}


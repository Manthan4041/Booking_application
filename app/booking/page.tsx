"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Image from "next/image"
import { motion } from "framer-motion"
import { Calendar, Clock, User, Mail, Phone, MapPin, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import BookingSteps from "@/components/booking-steps"

export default function BookingPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pujaId = searchParams.get("puja")
  const chadhavaId = searchParams.get("chadhava")

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    address: "",
    city: "",
    state: "",
    country: "India",
    specialInstructions: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)

    // In a real app, you would save this data to your backend
    // Then redirect to payment page with the booking details
    const bookingType = pujaId ? "puja" : "chadhava"
    const bookingId = pujaId || chadhavaId

    router.push(`/booking/payment?type=${bookingType}&id=${bookingId}`)
  }

  // Determine if we're booking a puja or chadhava
  const bookingType = pujaId ? "puja" : "chadhava"
  const bookingId = pujaId || chadhavaId

  // Mock data - in a real app, you would fetch this from an API
  const bookingDetails = {
    puja: {
      name: "Mangala Gauri Mandir Kashi - Puja for Marriage",
      image: "/pujas/mangala-gauri.jpg",
      location: "Mangala Gauri Temple, Kashi",
      price: 1100,
      duration: "1 hour",
    },
    chadhava: {
      name: "Kashi Vishwanath Temple Chadhava",
      image: "/chadhavas/vishwanath-chadhava.jpg",
      location: "Kashi Vishwanath Temple, Varanasi",
      price: 1100,
      type: "Regular Offering",
    },
  }

  const details = bookingType === "puja" ? bookingDetails.puja : bookingDetails.chadhava

  return (
    <div className="min-h-screen pt-24 pb-16 bg-cream">
      <div className="container mx-auto px-4">
        <BookingSteps currentStep={1} />

        <div className="max-w-5xl mx-auto mt-8">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-8">
                {/* Booking Details */}
                <div className="md:w-1/3">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-orange-50 rounded-lg p-6"
                  >
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Booking Details</h2>

                    <div className="relative h-48 rounded-lg overflow-hidden mb-4">
                      <Image
                        src={details.image || "/placeholder.svg"}
                        alt={details.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <h3 className="text-lg font-medium text-gray-800 mb-2">{details.name}</h3>

                    <div className="flex items-center text-gray-600 mb-2">
                      <MapPin size={16} className="mr-2 text-orange-500" />
                      <span className="text-sm">{details.location}</span>
                    </div>

                    {bookingType === "puja" && (
                      <div className="flex items-center text-gray-600 mb-2">
                        <Clock size={16} className="mr-2 text-orange-500" />
                        <span className="text-sm">Duration: {details.duration}</span>
                      </div>
                    )}

                    {bookingType === "chadhava" && (
                      <div className="flex items-center text-gray-600 mb-2">
                        <FileText size={16} className="mr-2 text-orange-500" />
                        <span className="text-sm">Type: {details.type}</span>
                      </div>
                    )}

                    <div className="border-t border-orange-200 my-4 pt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-600">Price:</span>
                        <span className="font-semibold">₹{details.price}</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-600">GST (18%):</span>
                        <span className="font-semibold">₹{Math.round(details.price * 0.18)}</span>
                      </div>
                      <div className="flex justify-between items-center font-bold text-lg mt-2">
                        <span>Total:</span>
                        <span className="text-orange-600">₹{Math.round(details.price * 1.18)}</span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Booking Form */}
                <div className="md:w-2/3">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <h2 className="text-2xl font-semibold text-gray-800 mb-6">Personal Information</h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">
                            Full Name <span className="text-red-500">*</span>
                          </Label>
                          <div className="relative">
                            <User
                              size={18}
                              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            />
                            <Input
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              className="pl-10"
                              placeholder="Enter your full name"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email">
                            Email Address <span className="text-red-500">*</span>
                          </Label>
                          <div className="relative">
                            <Mail
                              size={18}
                              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            />
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              value={formData.email}
                              onChange={handleChange}
                              className="pl-10"
                              placeholder="Enter your email"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phone">
                            Phone Number <span className="text-red-500">*</span>
                          </Label>
                          <div className="relative">
                            <Phone
                              size={18}
                              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            />
                            <Input
                              id="phone"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="pl-10"
                              placeholder="Enter your phone number"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="date">
                            Preferred Date <span className="text-red-500">*</span>
                          </Label>
                          <div className="relative">
                            <Calendar
                              size={18}
                              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            />
                            <Input
                              id="date"
                              name="date"
                              type="date"
                              value={formData.date}
                              onChange={handleChange}
                              className="pl-10"
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="time">Preferred Time</Label>
                          <div className="relative">
                            <Clock
                              size={18}
                              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            />
                            <Input
                              id="time"
                              name="time"
                              type="time"
                              value={formData.time}
                              onChange={handleChange}
                              className="pl-10"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="country">
                            Country <span className="text-red-500">*</span>
                          </Label>
                          <Select
                            value={formData.country}
                            onValueChange={(value) => handleSelectChange("country", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select your country" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="India">India</SelectItem>
                              <SelectItem value="USA">USA</SelectItem>
                              <SelectItem value="UK">UK</SelectItem>
                              <SelectItem value="Canada">Canada</SelectItem>
                              <SelectItem value="Australia">Australia</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="address">
                          Address <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="address"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          placeholder="Enter your address"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="city">
                            City <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="city"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            placeholder="Enter your city"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="state">
                            State <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="state"
                            name="state"
                            value={formData.state}
                            onChange={handleChange}
                            placeholder="Enter your state"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="specialInstructions">Special Instructions (Optional)</Label>
                        <Textarea
                          id="specialInstructions"
                          name="specialInstructions"
                          value={formData.specialInstructions}
                          onChange={handleChange}
                          placeholder="Any special requests or instructions for the puja"
                          rows={4}
                        />
                      </div>

                      <div className="pt-4">
                        <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600">
                          Continue to Payment
                        </Button>
                      </div>
                    </form>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

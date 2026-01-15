"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, FileText, Download, Eye } from "lucide-react"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("upcoming")

  const upcomingBookings = [
    {
      id: "B123456",
      type: "puja",
      name: "Ganesh Puja",
      temple: "Siddhivinayak Temple",
      location: "Mumbai",
      date: "May 15, 2023",
      time: "10:30 AM",
      status: "confirmed",
      image: "/pujas/ganesh-puja.jpg",
    },
    {
      id: "B123457",
      type: "chadhava",
      name: "Silver Crown",
      temple: "Jagannath Temple",
      location: "Puri",
      date: "June 5, 2023",
      time: "9:00 AM",
      status: "pending",
      image: "/chadhavas/silver-crown.jpg",
    },
  ]

  const pastBookings = [
    {
      id: "B123450",
      type: "puja",
      name: "Rudrabhishek",
      temple: "Kashi Vishwanath",
      location: "Varanasi",
      date: "April 10, 2023",
      time: "11:00 AM",
      status: "completed",
      image: "/pujas/rudrabhishek.jpg",
    },
    {
      id: "B123451",
      type: "chadhava",
      name: "Flower Garland",
      temple: "Meenakshi Temple",
      location: "Madurai",
      date: "March 22, 2023",
      time: "8:30 AM",
      status: "completed",
      image: "/chadhavas/flower-garland.jpg",
    },
    {
      id: "B123452",
      type: "puja",
      name: "Lakshmi Puja",
      temple: "Padmanabhaswamy Temple",
      location: "Thiruvananthapuram",
      date: "February 15, 2023",
      time: "10:00 AM",
      status: "completed",
      image: "/pujas/lakshmi-puja.jpg",
    },
  ]

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">Confirmed</span>
      case "pending":
        return <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded">Pending</span>
      case "completed":
        return <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">Completed</span>
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">My Dashboard</h1>
            <p className="text-gray-600">Manage your bookings and view your spiritual journey</p>
          </div>

          <div className="mt-4 md:mt-0">
            <Button className="bg-orange-500 hover:bg-orange-600 btn-primary">Book New Puja</Button>
          </div>
        </motion.div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <Tabs defaultValue="upcoming" value={activeTab} onValueChange={setActiveTab}>
            <div className="p-6 border-b">
              <TabsList className="grid w-full grid-cols-2 max-w-md">
                <TabsTrigger value="upcoming" className="text-lg">
                  Upcoming Bookings
                </TabsTrigger>
                <TabsTrigger value="past" className="text-lg">
                  Past Bookings
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="upcoming" className="p-6">
              {upcomingBookings.length > 0 ? (
                <motion.div
                  variants={staggerContainerVariants}
                  initial="hidden"
                  animate="visible"
                  className="space-y-6"
                >
                  {upcomingBookings.map((booking) => (
                    <motion.div
                      key={booking.id}
                      variants={fadeInUpVariants}
                      className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex flex-col md:flex-row">
                        <div className="relative h-48 md:h-auto md:w-1/4">
                          <Image
                            src={booking.image || "/placeholder.svg?height=192&width=192"}
                            alt={booking.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="p-6 md:w-3/4">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                            <div>
                              <div className="flex items-center mb-2">
                                <h3 className="text-xl font-bold text-gray-800 mr-3">{booking.name}</h3>
                                {getStatusBadge(booking.status)}
                              </div>
                              <p className="text-gray-600">
                                {booking.type === "puja" ? "Puja" : "Chadhava"} at {booking.temple}, {booking.location}
                              </p>
                            </div>

                            <div className="mt-4 md:mt-0">
                              <p className="text-sm text-gray-500">Booking ID: {booking.id}</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div className="flex items-center">
                              <Calendar className="h-5 w-5 text-orange-500 mr-2" />
                              <div>
                                <p className="text-xs text-gray-500">Date</p>
                                <p className="font-medium">{booking.date}</p>
                              </div>
                            </div>

                            <div className="flex items-center">
                              <Clock className="h-5 w-5 text-orange-500 mr-2" />
                              <div>
                                <p className="text-xs text-gray-500">Time</p>
                                <p className="font-medium">{booking.time}</p>
                              </div>
                            </div>

                            <div className="flex items-center">
                              <MapPin className="h-5 w-5 text-orange-500 mr-2" />
                              <div>
                                <p className="text-xs text-gray-500">Location</p>
                                <p className="font-medium">{booking.location}</p>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                              View Details
                            </Button>
                            {booking.status === "confirmed" && (
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white"
                              >
                                Join Live Stream
                              </Button>
                            )}
                            <Button size="sm" variant="outline">
                              Reschedule
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="h-8 w-8 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">No upcoming bookings</h3>
                  <p className="text-gray-500 mb-6">You don't have any upcoming pujas or chadhavas scheduled</p>
                  <Button className="bg-orange-500 hover:bg-orange-600 btn-primary">Book a Puja Now</Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="past" className="p-6">
              {pastBookings.length > 0 ? (
                <motion.div
                  variants={staggerContainerVariants}
                  initial="hidden"
                  animate="visible"
                  className="space-y-6"
                >
                  {pastBookings.map((booking) => (
                    <motion.div
                      key={booking.id}
                      variants={fadeInUpVariants}
                      className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex flex-col md:flex-row">
                        <div className="relative h-48 md:h-auto md:w-1/4">
                          <Image
                            src={booking.image || "/placeholder.svg?height=192&width=192"}
                            alt={booking.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="p-6 md:w-3/4">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                            <div>
                              <div className="flex items-center mb-2">
                                <h3 className="text-xl font-bold text-gray-800 mr-3">{booking.name}</h3>
                                {getStatusBadge(booking.status)}
                              </div>
                              <p className="text-gray-600">
                                {booking.type === "puja" ? "Puja" : "Chadhava"} at {booking.temple}, {booking.location}
                              </p>
                            </div>

                            <div className="mt-4 md:mt-0">
                              <p className="text-sm text-gray-500">Booking ID: {booking.id}</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div className="flex items-center">
                              <Calendar className="h-5 w-5 text-orange-500 mr-2" />
                              <div>
                                <p className="text-xs text-gray-500">Date</p>
                                <p className="font-medium">{booking.date}</p>
                              </div>
                            </div>

                            <div className="flex items-center">
                              <Clock className="h-5 w-5 text-orange-500 mr-2" />
                              <div>
                                <p className="text-xs text-gray-500">Time</p>
                                <p className="font-medium">{booking.time}</p>
                              </div>
                            </div>

                            <div className="flex items-center">
                              <MapPin className="h-5 w-5 text-orange-500 mr-2" />
                              <div>
                                <p className="text-xs text-gray-500">Location</p>
                                <p className="font-medium">{booking.location}</p>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                              <FileText className="h-4 w-4 mr-2" /> View Certificate
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white"
                            >
                              <Download className="h-4 w-4 mr-2" /> Download Photos
                            </Button>
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-2" /> Watch Recording
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="h-8 w-8 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">No past bookings</h3>
                  <p className="text-gray-500 mb-6">You haven't booked any pujas or chadhavas yet</p>
                  <Button className="bg-orange-500 hover:bg-orange-600 btn-primary">Book Your First Puja</Button>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}


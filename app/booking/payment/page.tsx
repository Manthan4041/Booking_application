"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Image from "next/image"
import { motion } from "framer-motion"
import { MapPin, Calendar, Clock, CreditCard, CheckCircle, AlertCircle } from "lucide-react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import BookingSteps from "@/components/booking-steps"
import RazorpayPayment from "@/components/razorpay-payment"

export default function PaymentPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [paymentMethod, setPaymentMethod] = useState("razorpay")
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "success" | "error">("idle")
  const [paymentDetails, setPaymentDetails] = useState<any>(null)
  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    email: "",
    phone: "",
  })

  // In a real app, you would get these from the previous step or API
  const bookingType = searchParams.get("type") || "puja"
  const bookingId = searchParams.get("id") || "1"

  // Mock data - in a real app, you would fetch this from an API
  const bookingDetails = {
    puja: {
      name: "Mangala Gauri Mandir Kashi - Puja for Marriage",
      image: "/pujas/mangala-gauri.jpg",
      location: "Mangala Gauri Temple, Kashi",
      price: 1100,
      gst: 198,
      total: 1298,
      date: "May 15, 2023",
      time: "10:00 AM",
    },
    chadhava: {
      name: "Kashi Vishwanath Temple Chadhava",
      image: "/chadhavas/vishwanath-chadhava.jpg",
      location: "Kashi Vishwanath Temple, Varanasi",
      price: 1100,
      gst: 198,
      total: 1298,
      date: "May 15, 2023",
      time: "10:00 AM",
    },
  }

  const details = bookingType === "puja" ? bookingDetails.puja : bookingDetails.chadhava

  // In a real app, you would fetch customer details from previous step or session
  useEffect(() => {
    // Simulate fetching customer details
    setCustomerDetails({
      name: "Rajesh Sharma",
      email: "rajesh.sharma@example.com",
      phone: "9876543210",
    })
  }, [])

  const handlePaymentSuccess = (paymentId: string, orderId: string, signature: string) => {
    setPaymentStatus("success")
    setPaymentDetails({ paymentId, orderId, signature })

    // In a real app, you would make an API call to verify and record the payment

    // Redirect to confirmation page after a short delay
    setTimeout(() => {
      router.push(`/booking/confirmation?type=${bookingType}&id=${bookingId}&payment=${paymentId}`)
    }, 2000)
  }

  const handlePaymentFailure = (error: any) => {
    console.error("Payment failed:", error)
    setPaymentStatus("error")
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-cream">
      <div className="container mx-auto px-4">
        <BookingSteps currentStep={2} />

        <div className="max-w-3xl mx-auto mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-lg shadow-md overflow-hidden"
          >
            <div className="p-6 md:p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Payment Details</h2>

              <div className="flex flex-col md:flex-row gap-8">
                {/* Booking Summary */}
                <div className="md:w-1/2">
                  <div className="bg-orange-50 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-800 mb-4">Booking Summary</h3>

                    <div className="relative h-40 rounded-lg overflow-hidden mb-4">
                      <Image
                        src={details.image || "/placeholder.svg"}
                        alt={details.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <h4 className="font-medium text-gray-800 mb-2">{details.name}</h4>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-gray-600">
                        <MapPin size={16} className="mr-2 text-orange-500" />
                        <span className="text-sm">{details.location}</span>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <Calendar size={16} className="mr-2 text-orange-500" />
                        <span className="text-sm">{details.date}</span>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <Clock size={16} className="mr-2 text-orange-500" />
                        <span className="text-sm">{details.time}</span>
                      </div>
                    </div>

                    <div className="border-t border-orange-200 pt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-600">Price:</span>
                        <span>₹{details.price}</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-600">GST (18%):</span>
                        <span>₹{details.gst}</span>
                      </div>
                      <div className="flex justify-between items-center font-bold text-lg mt-2">
                        <span>Total:</span>
                        <span className="text-orange-600">₹{details.total}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Options */}
                <div className="md:w-1/2">
                  <h3 className="text-lg font-medium text-gray-800 mb-4">Select Payment Method</h3>

                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="mb-6">
                    <div className="flex items-center space-x-2 border rounded-lg p-4 mb-3">
                      <RadioGroupItem value="razorpay" id="razorpay" />
                      <Label htmlFor="razorpay" className="flex-1 cursor-pointer">
                        <div className="flex items-center">
                          <Image src="/razorpay-logo.png" alt="Razorpay" width={80} height={24} />
                          <span className="ml-2">Credit/Debit Card, UPI, Netbanking</span>
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2 border rounded-lg p-4">
                      <RadioGroupItem value="cod" id="cod" disabled />
                      <Label htmlFor="cod" className="flex-1 cursor-not-allowed text-gray-400">
                        Cash on Delivery (Not available for this service)
                      </Label>
                    </div>
                  </RadioGroup>

                  {/* Payment Status Messages */}
                  {paymentStatus === "success" && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-start">
                      <CheckCircle className="text-green-500 mr-2 flex-shrink-0 mt-0.5" size={18} />
                      <div>
                        <p className="font-medium text-green-800">Payment Successful!</p>
                        <p className="text-green-700 text-sm">Payment ID: {paymentDetails?.paymentId}</p>
                        <p className="text-green-700 text-sm mt-1">Redirecting to confirmation page...</p>
                      </div>
                    </div>
                  )}

                  {paymentStatus === "error" && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start">
                      <AlertCircle className="text-red-500 mr-2 flex-shrink-0 mt-0.5" size={18} />
                      <div>
                        <p className="font-medium text-red-800">Payment Failed</p>
                        <p className="text-red-700 text-sm">
                          There was an issue processing your payment. Please try again.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Razorpay Payment Button */}
                  {paymentMethod === "razorpay" && paymentStatus === "idle" && (
                    <RazorpayPayment
                      amount={details.total}
                      name={customerDetails.name}
                      email={customerDetails.email}
                      phone={customerDetails.phone}
                      description={`Payment for ${details.name}`}
                      onSuccess={handlePaymentSuccess}
                      onFailure={handlePaymentFailure}
                    />
                  )}

                  <div className="mt-6 text-center text-sm text-gray-500">
                    <div className="flex justify-center mb-2">
                      <CreditCard size={16} className="mr-1" />
                      <span>Secure Payment</span>
                    </div>
                    <p>Your payment information is processed securely.</p>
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

"use client"

import { useState } from "react"
import Script from "next/script"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

interface RazorpayPaymentProps {
  amount: number // Amount in INR
  name: string // Customer name
  email: string // Customer email
  phone: string // Customer phone
  description: string // Payment description
  orderId?: string // Optional order ID
  onSuccess: (paymentId: string, orderId: string, signature: string) => void
  onFailure: (error: any) => void
}

declare global {
  interface Window {
    Razorpay: any
  }
}

const RazorpayPayment = ({
  amount,
  name,
  email,
  phone,
  description,
  orderId = "order_" + Date.now(),
  onSuccess,
  onFailure,
}: RazorpayPaymentProps) => {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isScriptLoaded, setIsScriptLoaded] = useState(false)

  // Function to handle payment
  const handlePayment = () => {
    setIsLoading(true)

    if (!isScriptLoaded) {
      setIsLoading(false)
      onFailure("Razorpay script not loaded")
      return
    }

    try {
      const options = {
        key: "rzp_test_YourTestKey", // Replace with your actual Razorpay key
        amount: amount * 100, // Razorpay expects amount in paise
        currency: "INR",
        name: "Hindu Mandir Puja",
        description: description,
        image: "/logo.png",
        order_id: orderId,
        handler: (response: any) => {
          setIsLoading(false)
          onSuccess(response.razorpay_payment_id, response.razorpay_order_id, response.razorpay_signature)
        },
        prefill: {
          name: name,
          email: email,
          contact: phone,
        },
        notes: {
          address: "Hindu Mandir Puja Office",
        },
        theme: {
          color: "#F97316",
        },
        modal: {
          ondismiss: () => {
            setIsLoading(false)
          },
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (error) {
      setIsLoading(false)
      onFailure(error)
    }
  }

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        onLoad={() => setIsScriptLoaded(true)}
        onError={() => onFailure("Failed to load Razorpay script")}
      />

      <Button
        onClick={handlePayment}
        disabled={isLoading || !isScriptLoaded}
        className="w-full bg-orange-500 hover:bg-orange-600"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...
          </>
        ) : (
          `Pay ₹${amount}`
        )}
      </Button>
    </>
  )
}

export default RazorpayPayment

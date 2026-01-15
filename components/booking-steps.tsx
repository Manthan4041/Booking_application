"use client"

import { Check } from "lucide-react"
import { motion } from "framer-motion"

interface BookingStepsProps {
  currentStep: number
}

const BookingSteps = ({ currentStep }: BookingStepsProps) => {
  const steps = [
    { id: 1, name: "Personal Details" },
    { id: 2, name: "Payment" },
    { id: 3, name: "Confirmation" },
  ]

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex-1 relative">
            {/* Step connector */}
            {index < steps.length - 1 && (
              <div
                className={`absolute top-1/2 left-1/2 w-full h-1 -translate-y-1/2 ${
                  currentStep > step.id ? "bg-orange-500" : "bg-gray-300"
                }`}
              />
            )}

            {/* Step circle */}
            <div className="flex flex-col items-center relative z-10">
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: currentStep === step.id ? 1.1 : 1 }}
                className={`flex items-center justify-center w-10 h-10 rounded-full ${
                  currentStep > step.id
                    ? "bg-orange-500 text-white"
                    : currentStep === step.id
                      ? "bg-orange-500 text-white ring-4 ring-orange-200"
                      : "bg-gray-200 text-gray-500"
                }`}
              >
                {currentStep > step.id ? <Check size={20} /> : step.id}
              </motion.div>
              <p className={`mt-2 text-sm font-medium ${currentStep >= step.id ? "text-orange-500" : "text-gray-500"}`}>
                {step.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BookingSteps

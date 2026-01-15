"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"

interface BookingStepsProps {
  currentStep: number
}

const BookingSteps = ({ currentStep }: BookingStepsProps) => {
  const steps = [
    { id: 1, name: "Select Package" },
    { id: 2, name: "Payment" },
    { id: 3, name: "Confirmation" },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      <div className="relative">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-gray-300" />
        </div>
        <ul className="relative flex justify-between">
          {steps.map((step) => {
            const isCompleted = currentStep > step.id
            const isCurrent = currentStep === step.id

            return (
              <li key={step.id} className="flex items-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: step.id * 0.2 }}
                  className={`relative flex h-12 w-12 items-center justify-center rounded-full ${
                    isCompleted ? "bg-orange-500" : isCurrent ? "bg-orange-500" : "bg-white border-2 border-gray-300"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-6 w-6 text-white" />
                  ) : (
                    <span className={`text-lg font-medium ${isCurrent ? "text-white" : "text-gray-500"}`}>
                      {step.id}
                    </span>
                  )}
                </motion.div>
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: step.id * 0.2 + 0.1 }}
                  className={`ml-4 text-sm font-medium ${isCompleted || isCurrent ? "text-gray-900" : "text-gray-500"}`}
                >
                  {step.name}
                </motion.span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default BookingSteps


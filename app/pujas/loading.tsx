import { Loader2 } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
      <div className="flex flex-col items-center">
        <Loader2 className="h-12 w-12 text-orange-500 animate-spin mb-4" />
        <p className="text-gray-600 text-lg">Loading pujas...</p>
      </div>
    </div>
  )
}

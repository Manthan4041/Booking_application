"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Volume2, Volume } from "lucide-react"
import TempleCard from "@/components/temple-card"
import PujaServices from "@/components/puja-services"
import Testimonials from "@/components/testimonials"
import { Button } from "@/components/ui/button"

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    // Initialize audio
    audioRef.current = new Audio("/om-chant.mp3")
    audioRef.current.loop = true

    // Initialize video with better error handling and cleanup
    const videoElement = videoRef.current
    if (videoElement) {
      videoElement.muted = true
      videoElement.autoplay = true
      videoElement.loop = true

      // Store the play promise so we can handle it properly during cleanup
      let playPromise: Promise<void> | undefined

      const attemptPlay = () => {
        try {
          // Store the promise returned by play()
          playPromise = videoElement.play()

          // If the promise exists, add proper error handling
          if (playPromise !== undefined) {
            playPromise.catch((error) => {
              console.error("Video autoplay failed:", error)
            })
          }
        } catch (error) {
          console.error("Video autoplay error:", error)
        }
      }

      // Try to play the video
      attemptPlay()

      // Return cleanup function
      return () => {
        // Cancel any pending play operation before removing the video
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              // If play was successful, pause the video
              if (videoElement) {
                videoElement.pause()
                videoElement.src = ""
                videoElement.load()
              }
            })
            .catch(() => {
              // Play was already interrupted, do nothing
            })
        }

        // Cleanup audio
        if (audioRef.current) {
          audioRef.current.pause()
          audioRef.current.src = ""
        }
      }
    }

    return () => {
      // Cleanup audio if video element wasn't available
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ""
      }
    }
  }, [])

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play().catch((error) => {
          console.error("Audio play failed:", error)
        })
      }
      setIsPlaying(!isPlaying)
    }
  }

  const temples = [
    {
      id: 1,
      name: "Maa Kali Temple",
      image: "/temples/kali-temple.jpg",
      location: "Kolkata, West Bengal",
      description: "Experience the divine blessings of Maa Kali",
    },
    {
      id: 2,
      name: "Lord Shiva Temple",
      image: "/temples/shiva-temple.jpg",
      location: "Varanasi, Uttar Pradesh",
      description: "Seek blessings from Lord Shiva at the holy city",
    },
    {
      id: 3,
      name: "Shri Balaji Temple",
      image: "/temples/balaji-temple.jpg",
      location: "Tirupati, Andhra Pradesh",
      description: "Visit the richest temple in the world",
    },
  ]

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  const staggerContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Video */}
      <section className="relative overflow-hidden pt-24">
        {/* Background Video */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video ref={videoRef} className="absolute min-w-full min-h-full object-cover" playsInline muted loop autoPlay>
            <source src="/temple-background.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-900/40" />
        </div>

        <div className="container mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeInUpVariants} className="md:w-1/2 z-10">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 mr-3 om-icon-container">
                <Image src="/om-symbol.png" alt="Om Symbol" width={48} height={48} className="w-full h-full" />
              </div>
              <p className="text-lg font-medium text-white">Om is the sound of the universe</p>
              <button
                onClick={toggleAudio}
                className={`ml-3 p-2 rounded-full bg-orange-100 audio-button ${isPlaying ? "playing" : ""}`}
                aria-label={isPlaying ? "Mute Om sound" : "Play Om sound"}
              >
                {isPlaying ? (
                  <div className="flex items-center">
                    <Volume2 size={20} />
                    <div className="sound-wave ml-1">
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                ) : (
                  <Volume size={20} />
                )}
              </button>
            </div>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-orange-500 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Hindu Mandir Puja
            </motion.h1>

            <motion.h2
              className="text-xl md:text-2xl font-medium text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              A Trusted Spiritual Platform for Offering Puja and Chadhavas at India's Most Famous Mandir
            </motion.h2>

            <motion.p
              className="text-white/90 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Experience live darshan, participate in online pujas, and receive sacred prasad from India's most revered
              temples
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <Link href="/pujas">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 btn-primary bulge-animation">
                  Book Pujas
                </Button>
              </Link>
              <Link href="/chadhavas">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-900 btn-secondary"
                >
                  Book Chadhavas
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:w-1/2 mt-10 md:mt-0"
          >
            <div className="relative shine-effect">
              <Image
                src="/hero-image.jpg"
                alt="Family performing puja"
                width={600}
                height={400}
                className="rounded-lg shadow-xl"
              />
              <motion.div
                className="absolute -bottom-5 -right-5 w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center"
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, 5, 0, -5, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "reverse",
                }}
              >
                <Image src="/om-symbol-white.png" alt="Om Symbol" width={40} height={40} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sacred Temples Section */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <motion.div
            className="flex justify-center items-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Image src="/temple-icon.png" alt="Temple Icon" width={40} height={40} className="floating" />
            <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mx-4">Sacred Temples</h2>
            <Image src="/temple-icon.png" alt="Temple Icon" width={40} height={40} className="floating" />
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {temples.map((temple) => (
              <TempleCard key={temple.id} temple={temple} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Puja Services Section */}
      <PujaServices />

      {/* Testimonials Section */}
      <Testimonials />
    </div>
  )
}

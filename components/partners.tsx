"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

export default function Partners() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-20 bg-gradient-to-b from-purple-950/20 to-black">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Our{" "}
            <span className="bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-transparent bg-clip-text">
              Partners
            </span>
          </motion.h2>

          <motion.p variants={itemVariants} className="text-xl text-gray-300 text-center max-w-3xl mx-auto mb-16">
            Collaborating with industry leaders to build the future of AI and blockchain
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center"
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="bg-black/50 backdrop-blur-lg p-6 rounded-xl border border-purple-900/30 w-full h-24 flex items-center justify-center"
              >
                <div className="w-full h-full relative flex items-center justify-center">
                  <Image
                    src={`/placeholder.svg?height=80&width=120`}
                    alt={`Partner ${index + 1}`}
                    width={120}
                    height={80}
                    className="opacity-70 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="mt-20 text-center">
            <h3 className="text-2xl font-bold mb-6">Ready to Join the DecentraMind Ecosystem?</h3>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 px-8 rounded-lg font-medium">
                Become a Partner
              </button>
              <button className="border border-purple-500 text-white hover:bg-purple-950/30 py-3 px-8 rounded-lg font-medium">
                Contact Us
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}


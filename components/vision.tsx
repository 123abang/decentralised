"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { CheckCircle } from "lucide-react"

export default function Vision() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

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
    <section id="vision" className="py-20 bg-gradient-to-b from-black to-purple-950/20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-5xl mx-auto"
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Vision &{" "}
            <span className="bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-transparent bg-clip-text">
              Mission
            </span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              variants={itemVariants}
              className="bg-black/50 backdrop-blur-lg p-8 rounded-2xl border border-purple-900/30"
            >
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
                Vision
              </h3>
              <p className="text-gray-300">
                To create a decentralized, AI-driven digital ecosystem where users can own, interact with, and profit
                from AI-powered agents.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-black/50 backdrop-blur-lg p-8 rounded-2xl border border-purple-900/30"
            >
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
                Mission
              </h3>
              <p className="text-gray-300 mb-6">
                Democratize AI ownership through blockchain-powered NFT agents and enable AI-driven governance via DAOs
                and smart contracts.
              </p>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="mt-12 bg-black/50 backdrop-blur-lg p-8 rounded-2xl border border-purple-900/30"
          >
            <h3 className="text-2xl font-bold mb-6 text-center">Key Objectives</h3>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Democratize AI ownership through blockchain-powered NFT agents",
                "Enable AI-driven governance via DAOs and smart contracts",
                "Tokenize AI services to create a sustainable, decentralized AI economy",
                "Build an AI NFT marketplace where users buy, sell, and train AI agents",
                "Offer enterprise AI & blockchain integration services",
                "Provide AI & blockchain coaching and training services",
                "Leverage Solidity for specific AI integrations",
                "Establish a Treasury Wallet to invest in blockchain and AI-aligned projects",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-300">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}


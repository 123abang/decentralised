"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Cpu, Database, Lock, Zap, Users, Code, Layers, BarChart3 } from "lucide-react"

export default function Technologies() {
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

  const technologies = [
    {
      icon: <Zap className="h-10 w-10 text-purple-500" />,
      title: "Solana SPL Tokens",
      description: "Fast, low-cost transactions for AI-powered operations",
    },
    {
      icon: <Layers className="h-10 w-10 text-blue-500" />,
      title: "AI NFTs",
      description: "Non-Fungible Tokens for AI agent ownership",
    },
    {
      icon: <Users className="h-10 w-10 text-cyan-500" />,
      title: "AI DAOs",
      description: "Decentralized Autonomous Organizations for community-driven AI development",
    },
    {
      icon: <Code className="h-10 w-10 text-green-500" />,
      title: "Smart Contracts",
      description: "For AI training, evolution, and governance",
    },
    {
      icon: <Cpu className="h-10 w-10 text-purple-500" />,
      title: "Visual & Voice AI",
      description: "Advanced user interactions with AI agents",
    },
    {
      icon: <Database className="h-10 w-10 text-blue-500" />,
      title: "Solidity Integration",
      description: "Enhanced library support for AI-related smart contracts",
    },
    {
      icon: <BarChart3 className="h-10 w-10 text-cyan-500" />,
      title: "Treasury Wallet",
      description: "Investment in AI and blockchain innovation",
    },
    {
      icon: <Lock className="h-10 w-10 text-green-500" />,
      title: "Hyperledger",
      description: "Enterprise blockchain solutions for private industries",
    },
  ]

  return (
    <section id="technologies" className="py-20 bg-gradient-to-b from-purple-950/20 to-black">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Blockchain &{" "}
            <span className="bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-transparent bg-clip-text">
              AI Integration
            </span>
          </motion.h2>

          <motion.p variants={itemVariants} className="text-xl text-gray-300 text-center max-w-3xl mx-auto mb-16">
            DecentraMind Labs leverages Solana's fast, low-cost blockchain infrastructure to host AI models, facilitate
            token transactions, and ensure real-time interactions.
          </motion.p>

          <motion.div variants={itemVariants} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-black/50 backdrop-blur-lg p-6 rounded-2xl border border-purple-900/30 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)]"
              >
                <div className="mb-4">{tech.icon}</div>
                <h3 className="text-xl font-bold mb-2">{tech.title}</h3>
                <p className="text-gray-400">{tech.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}


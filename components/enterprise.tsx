"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Building2, Handshake, BadgeDollarSign, Briefcase, Lightbulb, Users, Award, BarChart } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Enterprise() {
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

  const strategies = [
    {
      icon: <Building2 className="h-8 w-8 text-purple-500" />,
      title: "Enterprise Integration Services",
      description: "AI & blockchain solutions for businesses through Hyperledger & Solana",
    },
    {
      icon: <Handshake className="h-8 w-8 text-blue-500" />,
      title: "Joint Ventures & Research",
      description: "Partnering with AI, fintech, and blockchain companies for innovation",
    },
    {
      icon: <BadgeDollarSign className="h-8 w-8 text-cyan-500" />,
      title: "Enterprise Licensing Model",
      description: "Allowing businesses to license DecentraMind AI models through blockchain smart contracts",
    },
    {
      icon: <Briefcase className="h-8 w-8 text-green-500" />,
      title: "Customized AI Solutions",
      description: "Developing tailored AI-powered automation for corporate clients",
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-purple-500" />,
      title: "B2B Referral Incentives",
      description: "Existing investors and users earn commissions for bringing enterprise clients",
    },
    {
      icon: <Users className="h-8 w-8 text-blue-500" />,
      title: "Affiliate Partner Program",
      description: "Individuals can refer businesses to DecentraMind Labs and receive $DMT rewards",
    },
    {
      icon: <Award className="h-8 w-8 text-cyan-500" />,
      title: "Executive Training Programs",
      description: "Educating business leaders on AI & blockchain adoption",
    },
    {
      icon: <BarChart className="h-8 w-8 text-green-500" />,
      title: "AI Strategy Consulting",
      description: "Custom advisory services for businesses transitioning to Web3",
    },
  ]

  return (
    <section id="enterprise" className="py-20 bg-gradient-to-b from-black to-purple-950/20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Enterprise{" "}
            <span className="bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-transparent bg-clip-text">
              Adoption
            </span>
          </motion.h2>

          <motion.p variants={itemVariants} className="text-xl text-gray-300 text-center max-w-3xl mx-auto mb-16">
            Our comprehensive B2B strategy to accelerate enterprise adoption of AI and blockchain technologies
          </motion.p>

          <motion.div variants={itemVariants} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {strategies.map((strategy, index) => (
              <Card
                key={index}
                className="bg-black/50 backdrop-blur-lg border-purple-900/30 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)]"
              >
                <CardHeader className="pb-2">
                  <div className="mb-2">{strategy.icon}</div>
                  <CardTitle className="text-lg">{strategy.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-400">{strategy.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}


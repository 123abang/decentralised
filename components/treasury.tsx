"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Treasury() {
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

  const treasuryData = [
    { name: "Project Development", value: 40, color: "#9333ea" },
    { name: "Buybacks & Burns", value: 30, color: "#3b82f6" },
    { name: "Community Incentives", value: 20, color: "#06b6d4" },
    { name: "Operational Costs", value: 10, color: "#10b981" },
  ]

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black/90 p-3 rounded-lg border border-purple-500/30 text-sm">
          <p className="font-bold">{payload[0].name}</p>
          <p className="text-gray-300">{payload[0].value}%</p>
        </div>
      )
    }
    return null
  }

  return (
    <section id="treasury" className="py-20 bg-gradient-to-b from-black to-purple-950/20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Treasury{" "}
            <span className="bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-transparent bg-clip-text">
              DAO
            </span>{" "}
            Governance
          </motion.h2>

          <motion.p variants={itemVariants} className="text-xl text-gray-300 text-center max-w-3xl mx-auto mb-16">
            Ensuring transparency and decentralized decision-making over Treasury funds through our Treasury DAO (tDAO)
          </motion.p>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants}>
              <Card className="bg-black/50 backdrop-blur-lg border-purple-900/30">
                <CardHeader>
                  <CardTitle className="text-2xl">Investment Yield Allocation</CardTitle>
                  <CardDescription>How the Treasury DAO allocates investment returns</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {treasuryData.map((item, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-4 h-4 rounded-full mr-3" style={{ backgroundColor: item.color }}></div>
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <span className="font-medium">{item.name}</span>
                            <span className="text-gray-400">{item.value}%</span>
                          </div>
                          <div className="w-full bg-gray-800 rounded-full h-2">
                            <div
                              className="h-2 rounded-full"
                              style={{
                                width: `${item.value}%`,
                                backgroundColor: item.color,
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={treasuryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={120}
                    innerRadius={60}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {treasuryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="mt-16 bg-black/50 backdrop-blur-lg p-8 rounded-2xl border border-purple-900/30"
          >
            <h3 className="text-2xl font-bold mb-6 text-center">Treasury DAO Benefits</h3>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-purple-950/20 p-6 rounded-xl border border-purple-900/30">
                <h4 className="text-xl font-semibold mb-3 bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
                  Decentralized Governance
                </h4>
                <p className="text-gray-300">
                  Community-driven decision making for fund allocation and investment strategies
                </p>
              </div>

              <div className="bg-purple-950/20 p-6 rounded-xl border border-purple-900/30">
                <h4 className="text-xl font-semibold mb-3 bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
                  Transparent Operations
                </h4>
                <p className="text-gray-300">
                  All treasury activities are recorded on-chain for full transparency and auditability
                </p>
              </div>

              <div className="bg-purple-950/20 p-6 rounded-xl border border-purple-900/30">
                <h4 className="text-xl font-semibold mb-3 bg-gradient-to-r from-cyan-400 to-green-400 text-transparent bg-clip-text">
                  Sustainable Growth
                </h4>
                <p className="text-gray-300">
                  Strategic investments to ensure long-term project sustainability and token value
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}


"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

export default function Tokenomics() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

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

  const tokenData = [
    { name: "Community & Rewards", value: 35, color: "#9333ea", tokens: "350,000,000" },
    { name: "Development & Innovation", value: 20, color: "#3b82f6", tokens: "200,000,000" },
    { name: "Team & Advisors", value: 15, color: "#06b6d4", tokens: "150,000,000" },
    { name: "Ecosystem & Partnerships", value: 10, color: "#10b981", tokens: "100,000,000" },
    { name: "Liquidity & Exchange", value: 10, color: "#8b5cf6", tokens: "100,000,000" },
    { name: "Marketing & Growth", value: 7, color: "#6366f1", tokens: "70,000,000" },
    { name: "Reserve Fund", value: 3, color: "#ec4899", tokens: "30,000,000" },
  ]

  const tokenUtility = [
    "AI Agent Access: Users pay for decentralized AI agents with $DMT tokens",
    "Governance: Holders participate in DAO voting on AI protocol updates",
    "Staking & Rewards: Users earn rewards for securing the network",
    "AI Model Training: Users can contribute computing power or labeled data",
    "Transaction Fees: $DMT is used for smart contract execution fees",
    "Incentives for Developers: Smart contract and AI model developers are rewarded",
  ]

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index)
  }

  const onPieLeave = () => {
    setActiveIndex(null)
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black/90 p-3 rounded-lg border border-purple-500/30 text-sm">
          <p className="font-bold">{payload[0].name}</p>
          <p className="text-gray-300">
            {payload[0].value}% ({payload[0].payload.tokens} $DMT)
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <section id="tokenomics" className="py-20 bg-gradient-to-b from-purple-950/20 to-black">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-4 text-center">
            <span className="bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-transparent bg-clip-text">
              $DMT
            </span>{" "}
            Tokenomics
          </motion.h2>

          <motion.p variants={itemVariants} className="text-xl text-gray-300 text-center max-w-3xl mx-auto mb-16">
            DecentraMind Token ($DMT) powers our ecosystem with a total supply of 1,000,000,000 tokens on Solana
          </motion.p>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={tokenData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={150}
                    innerRadius={60}
                    fill="#8884d8"
                    dataKey="value"
                    onMouseEnter={onPieEnter}
                    onMouseLeave={onPieLeave}
                  >
                    {tokenData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                        stroke={activeIndex === index ? "#ffffff" : "transparent"}
                        strokeWidth={2}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-6">Token Distribution</h3>
              <div className="space-y-4">
                {tokenData.map((item, index) => (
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
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="mt-16 bg-black/50 backdrop-blur-lg p-8 rounded-2xl border border-purple-900/30"
          >
            <h3 className="text-2xl font-bold mb-6 text-center">Utility of $DMT Token</h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tokenUtility.map((item, index) => (
                <div key={index} className="bg-purple-950/20 p-4 rounded-xl border border-purple-900/30">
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


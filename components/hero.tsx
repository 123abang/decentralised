"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import * as THREE from "three"
import { motion } from "framer-motion"

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current || !canvasRef.current) return

    // Check for WebGL support
    try {
      const canvas = document.createElement("canvas")
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
      if (!gl) {
        console.error("WebGL not supported")
        return
      }
    } catch (e) {
      console.error("Error initializing WebGL", e)
      return
    }

    let renderer: THREE.WebGLRenderer
    let scene: THREE.Scene
    let camera: THREE.PerspectiveCamera
    let animationFrameId: number

    try {
      // Scene setup
      scene = new THREE.Scene()
      camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
      renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        alpha: true,
        antialias: true,
      })

      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

      // Neural Network Visualization - using standard materials instead of shaders
      const particlesCount = 1500
      const particlesGeometry = new THREE.BufferGeometry()
      const particlesPositions = new Float32Array(particlesCount * 3)
      const particlesColors = new Float32Array(particlesCount * 3)
      const particlesSpeeds = new Float32Array(particlesCount)

      // Create particles with colors
      for (let i = 0; i < particlesCount; i++) {
        const i3 = i * 3
        particlesPositions[i3] = (Math.random() - 0.5) * 15
        particlesPositions[i3 + 1] = (Math.random() - 0.5) * 15
        particlesPositions[i3 + 2] = (Math.random() - 0.5) * 15

        // Assign colors based on position (purple to blue to cyan gradient)
        const t = Math.random()
        if (t < 0.33) {
          // Purple
          particlesColors[i3] = 0.58
          particlesColors[i3 + 1] = 0.2
          particlesColors[i3 + 2] = 0.92
        } else if (t < 0.66) {
          // Blue
          particlesColors[i3] = 0.23
          particlesColors[i3 + 1] = 0.51
          particlesColors[i3 + 2] = 0.97
        } else {
          // Cyan
          particlesColors[i3] = 0.02
          particlesColors[i3 + 1] = 0.71
          particlesColors[i3 + 2] = 0.83
        }

        particlesSpeeds[i] = Math.random() * 0.01
      }

      particlesGeometry.setAttribute("position", new THREE.BufferAttribute(particlesPositions, 3))
      particlesGeometry.setAttribute("color", new THREE.BufferAttribute(particlesColors, 3))

      // Use standard PointsMaterial instead of ShaderMaterial
      const particlesMaterial = new THREE.PointsMaterial({
        size: 3,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true,
      })

      const particles = new THREE.Points(particlesGeometry, particlesMaterial)
      scene.add(particles)

      // Line material for connections
      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.2,
      })

      // Create connections - limit the number for performance
      const connections: THREE.Line[] = []
      const maxConnections = 100

      function updateConnections() {
        // Remove old connections
        connections.forEach((line) => scene.remove(line))
        connections.length = 0

        // Create new connections
        let connectionCount = 0
        for (let i = 0; i < particlesCount; i += 10) {
          if (connectionCount >= maxConnections) break

          const i3 = i * 3
          const posA = new THREE.Vector3(particlesPositions[i3], particlesPositions[i3 + 1], particlesPositions[i3 + 2])

          for (let j = i + 1; j < particlesCount; j += 10) {
            if (connectionCount >= maxConnections) break

            const j3 = j * 3
            const posB = new THREE.Vector3(
              particlesPositions[j3],
              particlesPositions[j3 + 1],
              particlesPositions[j3 + 2],
            )

            const distance = posA.distanceTo(posB)

            if (distance < 2.5) {
              const lineGeometry = new THREE.BufferGeometry().setFromPoints([posA, posB])
              const line = new THREE.Line(lineGeometry, lineMaterial)
              scene.add(line)
              connections.push(line)
              connectionCount++
            }
          }
        }
      }

      // Create torus shapes with gradient materials
      const createTorus = (radius: number, tube: number, position: THREE.Vector3, rotation: THREE.Euler) => {
        const torusGeometry = new THREE.TorusGeometry(radius, tube, 16, 100)

        // Use standard material instead of custom shader
        const material = new THREE.MeshStandardMaterial({
          color: 0x3b82f6,
          metalness: 0.7,
          roughness: 0.2,
          emissive: 0x3b82f6,
          emissiveIntensity: 0.2,
        })

        const torus = new THREE.Mesh(torusGeometry, material)
        torus.position.copy(position)
        torus.rotation.copy(rotation)

        return torus
      }

      // Add torus shapes
      const torus1 = createTorus(3, 0.6, new THREE.Vector3(4, -2, -5), new THREE.Euler(Math.PI / 4, Math.PI / 6, 0))
      const torus2 = createTorus(
        2,
        0.4,
        new THREE.Vector3(-4, 2, -7),
        new THREE.Euler(-Math.PI / 3, Math.PI / 4, Math.PI / 5),
      )

      scene.add(torus1, torus2)

      // Create a brain-like structure
      const brainGroup = new THREE.Group()

      // Create spheres to represent brain nodes
      const nodeCount = 15
      const nodeGeometry = new THREE.SphereGeometry(0.15, 16, 16)
      const nodeMaterial = new THREE.MeshStandardMaterial({
        color: 0x9333ea,
        metalness: 0.7,
        roughness: 0.2,
        emissive: 0x9333ea,
        emissiveIntensity: 0.3,
      })

      const nodes = []

      for (let i = 0; i < nodeCount; i++) {
        const node = new THREE.Mesh(nodeGeometry, nodeMaterial)
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const radius = 1.5 + Math.random() * 0.5

        node.position.x = radius * Math.sin(phi) * Math.cos(theta)
        node.position.y = radius * Math.sin(phi) * Math.sin(theta)
        node.position.z = radius * Math.cos(phi)

        nodes.push(node)
        brainGroup.add(node)
      }

      // Create connections between nodes
      const connectionMaterial = new THREE.LineBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.6,
      })

      for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
          if (Math.random() > 0.7) continue // Only connect some nodes

          const points = [nodes[i].position, nodes[j].position]
          const connectionGeometry = new THREE.BufferGeometry().setFromPoints(points)
          const connection = new THREE.Line(connectionGeometry, connectionMaterial)
          brainGroup.add(connection)
        }
      }

      brainGroup.position.set(0, 0, -3)
      scene.add(brainGroup)

      // Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
      scene.add(ambientLight)

      const pointLight1 = new THREE.PointLight(0x9333ea, 2, 10)
      pointLight1.position.set(2, 3, 4)
      scene.add(pointLight1)

      const pointLight2 = new THREE.PointLight(0x3b82f6, 2, 10)
      pointLight2.position.set(-2, -3, 4)
      scene.add(pointLight2)

      // Camera position
      camera.position.z = 5

      // Mouse interaction
      const mouse = new THREE.Vector2()
      const targetRotation = new THREE.Vector2(0, 0)
      const currentRotation = new THREE.Vector2(0, 0)

      function onMouseMove(event: MouseEvent) {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1

        targetRotation.x = mouse.y * 0.5
        targetRotation.y = mouse.x * 0.5
      }

      window.addEventListener("mousemove", onMouseMove)

      // Animation
      const clock = new THREE.Clock()

      const animate = () => {
        const elapsedTime = clock.getElapsedTime()
        animationFrameId = requestAnimationFrame(animate)

        try {
          // Update particles
          for (let i = 0; i < particlesCount; i++) {
            const i3 = i * 3

            // Move particles in a wave pattern
            particlesPositions[i3 + 1] += Math.sin(elapsedTime + i) * 0.003

            // Rotate particles around center
            const x = particlesPositions[i3]
            const z = particlesPositions[i3 + 2]
            const angle = particlesSpeeds[i]

            particlesPositions[i3] = x * Math.cos(angle) - z * Math.sin(angle)
            particlesPositions[i3 + 2] = x * Math.sin(angle) + z * Math.cos(angle)
          }

          particlesGeometry.attributes.position.needsUpdate = true

          // Only update connections every few frames for performance
          if (Math.floor(elapsedTime * 10) % 15 === 0) {
            updateConnections()
          }

          // Rotate torus shapes
          torus1.rotation.x += 0.001
          torus1.rotation.y += 0.002

          torus2.rotation.x += 0.002
          torus2.rotation.y += 0.001

          // Rotate brain group
          brainGroup.rotation.y += 0.003
          brainGroup.rotation.x = Math.sin(elapsedTime * 0.3) * 0.2

          // Pulse brain nodes
          nodes.forEach((node, i) => {
            node.scale.setScalar(1 + Math.sin(elapsedTime * 2 + i) * 0.1)
          })

          // Smooth camera rotation based on mouse position
          currentRotation.x += (targetRotation.x - currentRotation.x) * 0.05
          currentRotation.y += (targetRotation.y - currentRotation.y) * 0.05

          camera.position.x = Math.sin(currentRotation.y) * 5
          camera.position.y = currentRotation.x * 2
          camera.position.z = Math.cos(currentRotation.y) * 5
          camera.lookAt(0, 0, 0)

          renderer.render(scene, camera)
        } catch (e) {
          console.error("Error in animation loop", e)
          cancelAnimationFrame(animationFrameId)
        }
      }

      animate()

      // Handle resize
      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
      }

      window.addEventListener("resize", handleResize)

      return () => {
        window.removeEventListener("resize", handleResize)
        window.removeEventListener("mousemove", onMouseMove)
        cancelAnimationFrame(animationFrameId)

        // Clean up
        scene.remove(torus1, torus2, particles, brainGroup)
        connections.forEach((line) => scene.remove(line))

        // Dispose geometries and materials
        particlesGeometry.dispose()
        particlesMaterial.dispose()
        torus1.geometry.dispose()
        if (torus1.material instanceof THREE.Material) torus1.material.dispose()
        torus2.geometry.dispose()
        if (torus2.material instanceof THREE.Material) torus2.material.dispose()

        renderer.dispose()
      }
    } catch (e) {
      console.error("Error initializing Three.js", e)
      return () => {}
    }
  }, [])

  // Text animation variants
  const titleContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const titleWord = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  }

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 6,
      repeat: Number.POSITIVE_INFINITY,
      repeatType: "reverse" as const,
      ease: "easeInOut",
    },
  }

  return (
    <div className="relative h-screen flex items-center justify-center pt-16" ref={containerRef} id="home">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full -z-10" />

      <div className="container mx-auto px-4 z-10 text-center">
        <motion.div initial="hidden" animate="visible" variants={titleContainer} className="mb-6">
          <motion.h1 className="text-5xl md:text-7xl font-bold" animate={floatingAnimation}>
            <motion.span className="block" variants={titleWord}>
              DecentraMind
            </motion.span>
            <motion.span
              className="bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-transparent bg-clip-text"
              variants={titleWord}
            >
              AI-Powered Web3
            </motion.span>
            <motion.span className="block" variants={titleWord}>
              Ecosystem
            </motion.span>
          </motion.h1>
        </motion.div>

        <motion.p
          className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          Combining AI agents, NFT-based intelligence, decentralized governance, and tokenized AI services on Solana.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-lg py-6 px-8">
            Explore Ecosystem
          </Button>
          <Button variant="outline" className="border-purple-500 text-white hover:bg-purple-950/30 text-lg py-6 px-8">
            Learn More
          </Button>
        </motion.div>
      </div>
    </div>
  )
}


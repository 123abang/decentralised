import Hero from "@/components/hero"
import Navbar from "@/components/navbar"
import Vision from "@/components/vision"
import Technologies from "@/components/technologies"
import Enterprise from "@/components/enterprise"
import Tokenomics from "@/components/tokenomics"
import Treasury from "@/components/treasury"
import Partners from "@/components/partners"
import Footer from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"

export default function Home() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <main className="min-h-screen bg-black text-white overflow-hidden relative">
        <Navbar />
        <Hero />
        <Vision />
        <Technologies />
        <Enterprise />
        <Tokenomics />
        <Treasury />
        <Partners />
        <Footer />
      </main>
    </ThemeProvider>
  )
}


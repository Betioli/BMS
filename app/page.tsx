import NotchNavbar from "@/components/layout/notch-navbar"
import Hero from "@/components/sections/hero"
import PortfolioSection from "@/components/sections/portfolio"
import TimelineSection from "@/components/sections/timeline"
import ServicesSection from "@/components/sections/services"

export default function Home() {
  return (
    <main>
      <NotchNavbar />
      <Hero />
      <PortfolioSection />
      <TimelineSection />
      <ServicesSection />
    </main>
  )
}

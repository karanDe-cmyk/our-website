import Header from "@/components/header"
import Footer from "@/components/footer"
import Hero from "@/components/sections/hero"
import TrustedBy from "@/components/sections/trusted-by"
import Services from "@/components/sections/services"
import WhyChooseUs from "@/components/sections/why-choose-us"
import FeaturedCase from "@/components/sections/featured-case"
import Testimonials from "@/components/sections/testimonials"
import FinalCTA from "@/components/sections/final-cta"

export const metadata = {
  title: "DevForge - Custom Software Development Services",
  description:
    "Professional software development company offering web development, mobile apps, cloud solutions, and consulting.",
  openGraph: {
    title: "DevForge - Custom Software Development Services",
    description:
      "Professional software development company offering web development, mobile apps, cloud solutions, and consulting.",
    url: "https://devforge.example.com",
    type: "website",
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <TrustedBy />
      <Services />
      <WhyChooseUs />
      <FeaturedCase />
      <Testimonials />
      {/* <FinalCTA /> */}
      <Footer />
    </main>
  )
}

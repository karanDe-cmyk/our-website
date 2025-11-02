import Header from "@/components/header"
import Footer from "@/components/footer"
import Team from "@/components/sections/team"

export const metadata = {
  title: "About Us - DevForge",
  description: "Learn about DevForge, our mission, values, and the talented team behind our success.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">About DevForge</h1>
          <p className="text-xl text-foreground/70">Building the future of software development</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
          <p className="text-lg text-foreground/70 mb-4">
            DevForge was founded in 2015 by a group of passionate developers who wanted to bridge the gap between
            cutting-edge technology and real-world business needs.
          </p>
          <p className="text-lg text-foreground/70">
            What started as a small boutique agency has grown into a team of over 50 talented engineers, designers, and
            consultants serving clients worldwide.
          </p>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 px-4 bg-card/50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
            <p className="text-foreground/70 leading-relaxed">
              To empower businesses through innovative software solutions that drive growth, improve efficiency, and
              create lasting value in the digital world.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Our Values</h3>
            <ul className="space-y-3 text-foreground/70">
              <li>
                • <strong>Excellence</strong> - We strive for the highest quality in everything we do
              </li>
              <li>
                • <strong>Innovation</strong> - We embrace new technologies and creative thinking
              </li>
              <li>
                • <strong>Integrity</strong> - We operate with transparency and honesty
              </li>
              <li>
                • <strong>Collaboration</strong> - We work closely with our clients and team
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Team */}
      <Team />

      <Footer />
    </main>
  )
}

import Header from "@/components/header"
import Footer from "@/components/footer"
import PortfolioGrid from "@/components/sections/portfolio-grid"

export const metadata = {
  title: "Portfolio - DevForge",
  description:
    "Explore our collection of successful projects spanning web development, mobile apps, and enterprise solutions.",
}

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution for a fashion retailer",
    image: "/ecommerce-platform.jpg",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    category: "web",
    industry: "retail",
    results: "Increased revenue by 40%, improved page load time by 60%",
  },
  {
    id: 2,
    title: "Fitness Tracking App",
    description: "React Native mobile app for fitness tracking and social sharing",
    image: "/fitness-app-interface.png",
    technologies: ["React Native", "Firebase", "Redux"],
    category: "mobile",
    industry: "health",
    results: "Over 100k downloads, 4.8 star rating",
  },
  {
    id: 3,
    title: "Analytics Dashboard",
    description: "Real-time analytics dashboard for SaaS platform",
    image: "/analytics-dashboard.png",
    technologies: ["React", "D3.js", "Node.js", "MongoDB"],
    category: "web",
    industry: "saas",
    results: "Reduced data processing time by 70%",
  },
  {
    id: 4,
    title: "Healthcare Portal",
    description: "HIPAA-compliant patient management system",
    image: "/healthcare-portal.jpg",
    technologies: ["Next.js", "PostgreSQL", "AWS", "Authentication"],
    category: "web",
    industry: "healthcare",
    results: "Served 50k+ patients, 99.9% uptime",
  },
  {
    id: 5,
    title: "Social Media App",
    description: "Feature-rich social networking platform",
    image: "/social-media-app.jpg",
    technologies: ["React", "Node.js", "GraphQL", "Redis"],
    category: "web",
    industry: "social",
    results: "500k active users, real-time messaging",
  },
  {
    id: 6,
    title: "Fintech Mobile App",
    description: "Mobile banking application with advanced security",
    image: "/fintech-app.jpg",
    technologies: ["React Native", "AWS", "Biometric Auth"],
    category: "mobile",
    industry: "finance",
    results: "200k+ transactions monthly, 0 security breaches",
  },
]

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Portfolio</h1>
          <p className="text-xl text-foreground/70">Proven success with diverse industries and technologies</p>
        </div>
      </section>
      <PortfolioGrid projects={projects} />
      <Footer />
    </main>
  )
}

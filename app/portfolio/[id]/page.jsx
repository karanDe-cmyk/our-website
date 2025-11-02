import Header from "@/components/header"
import Footer from "@/components/footer"
import CaseStudy from "@/components/sections/case-study"

const projects = [
  {
    id: "1",
    title: "E-Commerce Platform Transformation",
    client: "Fashion Retail Co.",
    industry: "Retail",
    challenge: "Legacy platform struggling with traffic spikes and poor user experience causing cart abandonment",
    solution: "Built modern e-commerce platform with Next.js, optimized performance, and seamless Stripe integration",
    process: [
      "Architecture planning and tech stack selection",
      "Database optimization for high-traffic scenarios",
      "Frontend development with responsive design",
      "Payment integration and security implementation",
      "Performance optimization and testing",
    ],
    results: {
      revenue: "40% increase in revenue",
      performance: "60% faster page loads",
      conversion: "35% higher conversion rate",
      satisfaction: "4.9/5 customer satisfaction",
    },
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "AWS"],
    testimonial:
      "DevForge completely transformed our online presence. The new platform is fast, reliable, and our customers love it!",
    testimonialAuthor: "Sarah Johnson, CEO",
  },
  {
    id: "2",
    title: "Fitness Mobile App Launch",
    client: "FitLife Inc.",
    industry: "Health & Wellness",
    challenge: "Needed a cross-platform app to compete with established fitness apps",
    solution:
      "Developed React Native app with social features, real-time notifications, and integrations with wearables",
    process: [
      "User research and feature prioritization",
      "UI/UX design with focus on user engagement",
      "React Native development for iOS and Android",
      "Backend API development with Node.js",
      "App store optimization and launch",
    ],
    results: {
      downloads: "100k+ downloads in first month",
      rating: "4.8 stars across both platforms",
      retention: "65% 30-day retention rate",
      engagement: "Average 25 min daily usage",
    },
    technologies: ["React Native", "Firebase", "Redux", "Node.js"],
    testimonial:
      "The team delivered an exceptional app that our users absolutely love. The quality and attention to detail was impressive.",
    testimonialAuthor: "Mike Chen, Product Manager",
  },
  {
    id: "3",
    title: "Analytics Dashboard for SaaS",
    client: "DataViz Analytics",
    industry: "SaaS/Business Intelligence",
    challenge: "Need real-time analytics dashboard to handle large datasets and provide instant insights",
    solution: "Created interactive dashboard with D3.js, real-time data streaming, and advanced filtering capabilities",
    process: [
      "Requirements analysis and wireframing",
      "Data architecture planning",
      "Frontend development with React and D3.js",
      "Real-time data integration with WebSockets",
      "Performance optimization for large datasets",
    ],
    results: {
      processing: "70% reduction in data processing time",
      queries: "10x faster query execution",
      uptime: "99.99% platform uptime",
      users: "5000+ enterprise users",
    },
    technologies: ["React", "D3.js", "Node.js", "MongoDB", "WebSockets"],
    testimonial:
      "The dashboard is incredibly fast and intuitive. Our team can now make data-driven decisions in real-time.",
    testimonialAuthor: "Alex Rodriguez, VP Engineering",
  },
]

export default function CaseStudyPage({ params }) {
  const project = projects.find((p) => p.id === params.id)

  if (!project) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="py-20 text-center">
          <h1 className="text-3xl font-bold">Case study not found</h1>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <CaseStudy project={project} />
      <Footer />
    </main>
  )
}

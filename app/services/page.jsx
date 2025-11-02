'use client'
import Header from "@/components/header"
import Footer from "@/components/footer"
import ServiceDetail from "@/components/sections/service-detail"
import { motion } from 'framer-motion'

// export const metadata = {
//   title: "Our Services - DevForge",
//   description:
//     "Explore our full range of software development services including web development, mobile apps, UI/UX design, DevOps, and QA testing.",
// }

const services = [
  {
    id: "web-development",
    title: "Web Development",
    description: "Build scalable, high-performance web applications using modern technologies.",
    icon: "🌐",
    details:
      "We specialize in creating responsive, SEO-friendly web applications that drive conversions. From simple websites to complex enterprise solutions, we handle it all.",
    process: ["Discovery & Planning", "Design & Prototyping", "Development", "Testing & QA", "Deployment & Support"],
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    features: ["Progressive Web Apps", "SEO Optimization", "Real-time Features", "API Integration", "Performance Optimization"]
  },
  {
    id: "mobile-development",
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications for iOS and Android.",
    icon: "📱",
    details:
      "Create engaging mobile experiences with React Native and native development. We optimize for performance and user experience on all devices.",
    process: ["Requirements Analysis", "UI/UX Design", "Development", "Testing", "App Store Deployment"],
    technologies: ["React Native", "Swift", "Kotlin", "Firebase", "Redux"],
    features: ["Cross-platform Development", "Offline Capabilities", "Push Notifications", "App Store Optimization", "Security Integration"]
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description: "Award-winning design that combines aesthetics with functionality.",
    icon: "🎨",
    details:
      "Our design team creates beautiful, intuitive interfaces that users love. We follow design thinking principles and conduct thorough user research.",
    process: ["User Research", "Wireframing", "Visual Design", "Prototyping", "User Testing"],
    technologies: ["Figma", "Adobe XD", "Sketch", "Prototyping Tools"],
    features: ["User Research", "Interactive Prototypes", "Design Systems", "Accessibility Compliance", "Usability Testing"]
  },
  {
    id: "devops",
    title: "DevOps & Infrastructure",
    description: "Cloud solutions, CI/CD pipelines, and infrastructure management.",
    icon: "⚙️",
    details:
      "Streamline your development workflow with modern DevOps practices. We manage AWS, Azure, and GCP deployments with security and scalability.",
    process: ["Infrastructure Design", "CI/CD Setup", "Monitoring", "Security Hardening", "Optimization"],
    technologies: ["AWS", "Docker", "Kubernetes", "GitHub Actions", "Terraform"],
    features: ["Infrastructure as Code", "Auto-scaling", "Disaster Recovery", "Security Monitoring", "Cost Optimization"]
  },
  {
    id: "qa-testing",
    title: "QA & Testing",
    description: "Comprehensive testing to ensure product quality and reliability.",
    icon: "✓",
    details:
      "Automated and manual testing across web and mobile. We catch bugs before they reach production and ensure optimal performance.",
    process: ["Test Planning", "Test Automation", "Manual Testing", "Performance Testing", "Security Testing"],
    technologies: ["Jest", "Cypress", "Selenium", "LoadRunner", "OWASP"],
    features: ["Test Automation", "Performance Testing", "Security Audits", "Cross-browser Testing", "Mobile Testing"]
  },
  {
    id: "consulting",
    title: "Technical Consulting",
    description: "Expert guidance for your technology strategy and architecture.",
    icon: "💡",
    details:
      "Get advice from industry experts on technology selection, architecture design, and digital transformation. We help you make informed decisions.",
    process: ["Assessment", "Strategy Development", "Roadmap Planning", "Implementation Support"],
    technologies: ["Architecture Design", "Tech Stack Selection", "Best Practices"],
    features: ["Technology Audit", "Architecture Review", "Team Training", "Best Practices", "Scalability Planning"]
  },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      <Header />
      
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-800/30 text-blue-300 px-6 py-3 rounded-full border border-blue-700/50 mb-8">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              <span className="font-semibold text-sm">Our Expertise</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Comprehensive
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Digital Solutions
              </span>
            </h1>
            
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-12">
              End-to-end software development services designed to transform your business and drive digital innovation. 
              From concept to deployment, we deliver excellence at every stage.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
              {[
                { number: "100+", label: "Projects Delivered" },
                { number: "50+", label: "Happy Clients" },
                { number: "98%", label: "Success Rate" },
                { number: "24/7", label: "Support" }
              ].map((stat, idx) => (
                <div key={idx} className="text-center group">
                  <p className="text-3xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </p>
                  <p className="text-blue-200 text-sm font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Navigation */}
      <section className="py-12 bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto gap-1 py-2 scrollbar-hide">
            {services.map((service, index) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="flex items-center gap-3 whitespace-nowrap px-6 py-3 rounded-full bg-slate-100 text-slate-700 hover:bg-blue-100 hover:text-blue-700 transition-all duration-300 font-medium group"
              >
                <span className="text-lg">{service.icon}</span>
                {service.title}
                <span className="w-2 h-2 bg-blue-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Services Details */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-32">
          {services.map((service, index) => (
            <ServiceDetail key={service.id} service={service} index={index} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-900 to-blue-900">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
              Let's discuss how we can help transform your ideas into powerful digital solutions. 
              Get a free consultation with our experts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105">
                Get Free Consultation
              </button>
              <button className="border border-slate-600 text-slate-300 px-8 py-4 rounded-xl font-semibold hover:bg-slate-800/50 transition-all duration-300 hover:scale-105">
                View Our Portfolio
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
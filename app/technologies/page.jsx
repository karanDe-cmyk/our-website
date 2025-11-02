import Header from "@/components/header"
import Footer from "@/components/footer"

export const metadata = {
  title: "Technologies - DevForge",
  description: "Explore the technologies and tools we use to build exceptional software solutions.",
}

const techCategories = [
  {
    name: "Frontend",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Angular"],
  },
  {
    name: "Backend",
    technologies: ["Node.js", "Python", "Java", "Go", "Ruby on Rails", ".NET"],
  },
  {
    name: "Databases",
    technologies: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Firebase", "DynamoDB"],
  },
  {
    name: "Cloud & DevOps",
    technologies: ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "GitHub Actions"],
  },
  {
    name: "Mobile",
    technologies: ["React Native", "Swift", "Kotlin", "Flutter", "Expo"],
  },
  {
    name: "Testing & QA",
    technologies: ["Jest", "Cypress", "Selenium", "Playwright", "TestNG"],
  },
]

export default function TechnologiesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Technologies</h1>
          <p className="text-xl text-foreground/70">
            We stay at the forefront of modern development tools and practices
          </p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {techCategories.map((category) => (
              <div key={category.name} className="bg-card p-8 rounded-lg border border-border">
                <h3 className="text-2xl font-bold text-foreground mb-6">{category.name}</h3>
                <ul className="space-y-3">
                  {category.technologies.map((tech) => (
                    <li key={tech} className="flex items-center text-foreground/70">
                      <span className="inline-block w-2 h-2 bg-primary rounded-full mr-3"></span>
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-card/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Why We Use These Technologies</h2>
          <p className="text-lg text-foreground/70 leading-relaxed">
            We carefully select technologies based on project requirements, scalability needs, team expertise, and
            long-term maintainability. Our technology choices are always driven by what's best for our clients, not hype
            or trends.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}

"use client"

import { useState } from "react"
import Link from "next/link"

export default function PortfolioGrid({ projects }) {
  const [filter, setFilter] = useState("all")

  const categories = ["all", "web", "mobile"]
  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter)

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Filters */}
        <div className="flex justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-lg font-semibold transition capitalize ${
                filter === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-foreground hover:border-primary"
              }`}
            >
              {cat === "all" ? "All Projects" : cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project) => (
            <Link key={project.id} href={`/portfolio/${project.id}`}>
              <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer group">
                <div className="relative overflow-hidden h-48">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition">
                    {project.title}
                  </h3>
                  <p className="text-foreground/70 mb-4 text-sm">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

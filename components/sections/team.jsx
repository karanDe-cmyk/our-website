export default function Team() {
  const team = [
    {
      name: "John Smith",
      role: "CTO & Co-founder",
      bio: "Full-stack developer with 12+ years of experience in web technologies.",
      image: "/team-member-1.jpg",
    },
    {
      name: "Emma Davis",
      role: "Head of Design",
      bio: "Award-winning UX/UI designer focused on creating delightful user experiences.",
      image: "/team-member-2.jpg",
    },
    {
      name: "Michael Brown",
      role: "DevOps Lead",
      bio: "Cloud infrastructure expert specializing in AWS and Kubernetes deployments.",
      image: "/team-member-3.jpg",
    },
    {
      name: "Sarah Johnson",
      role: "Project Manager",
      bio: "Experienced project manager ensuring seamless delivery and client satisfaction.",
      image: "/placeholder.svg?height=300&width=300",
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Team</h2>
          <p className="text-xl text-foreground/70">Talented professionals dedicated to your success</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-card border border-border rounded-lg overflow-hidden text-center hover:shadow-lg transition"
            >
              <img src={member.image || "/placeholder.svg"} alt={member.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground">{member.name}</h3>
                <p className="text-primary text-sm font-semibold mb-2">{member.role}</p>
                <p className="text-foreground/70 text-sm">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

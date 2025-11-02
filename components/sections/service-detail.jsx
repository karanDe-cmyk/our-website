export default function ServiceDetail({ service }) {
  return (
    <div className="border-b border-border pb-12 last:border-b-0">
      <div className="mb-8">
        <div className="text-5xl mb-4">{service.icon}</div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{service.title}</h2>
        <p className="text-lg text-foreground/70 mb-4">{service.details}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-6">Our Process</h3>
          <ul className="space-y-4">
            {service.process.map((step, idx) => (
              <li key={idx} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold">
                  {idx + 1}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{step}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-foreground mb-6">Technologies</h3>
          <div className="flex flex-wrap gap-3">
            {service.technologies.map((tech) => (
              <span key={tech} className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 p-6 bg-card border border-border rounded-lg">
            <h4 className="font-bold text-foreground mb-3">Interested in this service?</h4>
            <p className="text-foreground/70 mb-4">Let's discuss how we can help your project succeed.</p>
            <button className="w-full bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition">
              Request a Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

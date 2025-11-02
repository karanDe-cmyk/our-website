import Link from "next/link"

export default function FinalCTA() {
  return (
    <section className="py-20 px-4 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Business?</h2>
        <p className="text-xl mb-8 opacity-90">
          Let's discuss how we can help you achieve your goals through innovative software solutions.
        </p>
        <Link
          href="/contact"
          className="bg-primary-foreground text-primary px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition"
        >
          Start Your Project Today
        </Link>
      </div>
    </section>
  )
}

import Header from "@/components/header"
import Footer from "@/components/footer"
import ContactForm from "@/components/sections/contact-form"

export const metadata = {
  title: "Contact Us - DevForge",
  description: "Get in touch with our team for a free consultation or project inquiry.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Get In Touch</h1>
          <p className="text-xl text-foreground/70">Let's talk about your next project</p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mb-20">
          <div className="text-center">
            <div className="text-4xl mb-4">📧</div>
            <h3 className="text-xl font-bold text-foreground mb-2">Email</h3>
            <p className="text-foreground/70">hello@devforge.com</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">📞</div>
            <h3 className="text-xl font-bold text-foreground mb-2">Phone</h3>
            <p className="text-foreground/70">+1 (555) 123-4567</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">📍</div>
            <h3 className="text-xl font-bold text-foreground mb-2">Address</h3>
            <p className="text-foreground/70">123 Tech Street, Silicon Valley, CA 94025</p>
          </div>
        </div>

        <ContactForm />
      </section>

      <Footer />
    </main>
  )
}

import Header from "@/components/header"
import Footer from "@/components/footer"
import BlogGrid from "@/components/sections/blog-grid"

export const metadata = {
  title: "Blog - DevForge",
  description: "Latest insights, tips, and industry updates on software development and technology trends.",
}

const posts = [
  {
    id: 1,
    title: "How to Optimize Next.js Performance: Complete Guide",
    excerpt: "Learn best practices for optimizing your Next.js application for maximum speed and efficiency.",
    date: "2024-03-15",
    author: "John Smith",
    category: "Performance",
    readTime: 8,
    image: "/nextjs-performance.jpg",
    slug: "nextjs-performance-guide",
  },
  {
    id: 2,
    title: "React Server Components: The Future of Web Development",
    excerpt: "Discover how React Server Components can improve your application architecture and performance.",
    date: "2024-03-10",
    author: "Emma Davis",
    category: "React",
    readTime: 6,
    image: "/react-server-components.jpg",
    slug: "react-server-components",
  },
  {
    id: 3,
    title: "Cybersecurity Best Practices for Modern Web Applications",
    excerpt: "Essential security measures every developer should implement to protect user data.",
    date: "2024-03-05",
    author: "Michael Brown",
    category: "Security",
    readTime: 10,
    image: "/cybersecurity-practices.jpg",
    slug: "cybersecurity-practices",
  },
  {
    id: 4,
    title: "Getting Started with TypeScript: A Beginner's Guide",
    excerpt: "Master TypeScript fundamentals and learn why it's becoming the standard for modern JavaScript.",
    date: "2024-02-28",
    author: "Sarah Johnson",
    category: "TypeScript",
    readTime: 7,
    image: "/typescript-guide.jpg",
    slug: "typescript-guide",
  },
  {
    id: 5,
    title: "Mastering Tailwind CSS: Tips and Tricks",
    excerpt: "Advanced techniques to write cleaner, more maintainable CSS with Tailwind CSS.",
    date: "2024-02-20",
    author: "Alex Turner",
    category: "CSS",
    readTime: 5,
    image: "/tailwind-css-tips.jpg",
    slug: "tailwind-css-tips",
  },
  {
    id: 6,
    title: "Microservices Architecture: Scaling Your Applications",
    excerpt: "Learn how to architect microservices for better scalability and maintainability.",
    date: "2024-02-15",
    author: "David Lee",
    category: "Architecture",
    readTime: 9,
    image: "/microservices-architecture.jpg",
    slug: "microservices-architecture",
  },
]

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">DevForge Insights</h1>
          <p className="text-xl text-foreground/70">
            Industry insights, tips, and best practices for modern software development
          </p>
        </div>
      </section>
      <BlogGrid posts={posts} />
      <Footer />
    </main>
  )
}

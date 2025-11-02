import Link from "next/link"

export default function BlogGrid({ posts }) {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`}>
              <article className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer group">
                <div className="relative overflow-hidden h-48">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex gap-3 mb-3">
                    <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">{post.category}</span>
                    <span className="text-xs text-foreground/50">{post.readTime} min read</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition">
                    {post.title}
                  </h3>
                  <p className="text-foreground/70 text-sm mb-4">{post.excerpt}</p>
                  <div className="flex justify-between items-center text-sm text-foreground/50">
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                    <span>{post.author}</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

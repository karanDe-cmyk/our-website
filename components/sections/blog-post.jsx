"use client"

export default function BlogPost({ post }) {
  return (
    <article className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <img
          src={post.image || "/placeholder.svg"}
          alt={post.title}
          className="w-full h-96 object-cover rounded-lg mb-12"
        />

        <div className="mb-8 pb-8 border-b border-border">
          <div className="flex gap-4 mb-4">
            <span className="bg-primary/10 text-primary px-4 py-1 rounded-full text-sm">{post.category}</span>
            <span className="text-foreground/70">{post.readTime} min read</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{post.title}</h1>
          <p className="text-foreground/70">
            {post.author} •{" "}
            {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-3">
            <div
              className="prose prose-invert max-w-none text-foreground/70 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>

          <div className="md:col-span-1">
            <div className="sticky top-24 bg-card border border-border rounded-lg p-6">
              <h3 className="font-bold text-foreground mb-4">Table of Contents</h3>
              <ul className="space-y-2">
                {post.tableOfContents.map((item, idx) => (
                  <li key={idx}>
                    <a href={`#${item}`} className="text-foreground/70 hover:text-primary text-sm">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-foreground/70">Share this article:</p>
          <div className="flex gap-4 mt-4">
            <button className="text-foreground/70 hover:text-primary">Twitter</button>
            <button className="text-foreground/70 hover:text-primary">LinkedIn</button>
            <button className="text-foreground/70 hover:text-primary">Facebook</button>
          </div>
        </div>
      </div>
    </article>
  )
}

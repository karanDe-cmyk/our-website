import Header from "@/components/header"
import Footer from "@/components/footer"
import BlogPost from "@/components/sections/blog-post"

const posts = [
  {
    id: 1,
    title: "How to Optimize Next.js Performance: Complete Guide",
    slug: "nextjs-performance-guide",
    author: "John Smith",
    date: "2024-03-15",
    category: "Performance",
    readTime: 8,
    image: "/nextjs-performance-guide.jpg",
    content: `
      <h2>Introduction</h2>
      <p>Next.js is an incredibly powerful framework, but like any tool, it requires proper optimization to achieve peak performance. In this comprehensive guide, we'll explore the most effective strategies for optimizing your Next.js application.</p>
      
      <h2>1. Image Optimization</h2>
      <p>Images are often the largest assets on a web page. Next.js provides the Image component which automatically optimizes images by serving them in modern formats like WebP and AVIF.</p>
      
      <h2>2. Code Splitting</h2>
      <p>Next.js automatically code splits at the page level. You can further optimize by using dynamic imports for components that are not immediately needed.</p>
      
      <h2>3. Font Optimization</h2>
      <p>The next/font package allows you to self-host Google Fonts, eliminating external network requests and improving font loading performance.</p>
      
      <h2>4. Caching Strategies</h2>
      <p>Implement proper caching strategies using Next.js' revalidateTag and revalidatePath functions to optimize data fetching and reduce server load.</p>
      
      <h2>Conclusion</h2>
      <p>By implementing these optimization techniques, you can significantly improve your Next.js application's performance and user experience.</p>
    `,
    tableOfContents: [
      "Introduction",
      "Image Optimization",
      "Code Splitting",
      "Font Optimization",
      "Caching Strategies",
      "Conclusion",
    ],
  },
  {
    id: 2,
    title: "React Server Components: The Future of Web Development",
    slug: "react-server-components",
    author: "Emma Davis",
    date: "2024-03-10",
    category: "React",
    readTime: 6,
    image: "/react-server-components.jpg",
    content: `
      <h2>Understanding React Server Components</h2>
      <p>React Server Components represent a significant evolution in how we build React applications. They allow you to render components on the server while maintaining interactivity on the client.</p>
      
      <h2>Benefits of Server Components</h2>
      <p>Server components reduce the amount of JavaScript sent to the browser, improve initial page load times, and enable direct database access from components.</p>
      
      <h2>When to Use Server Components</h2>
      <p>Use server components for static content, data fetching, and accessing sensitive information. Use client components for interactive features and user state management.</p>
      
      <h2>Best Practices</h2>
      <p>Always use the 'use server' directive at the top of server component files, and properly handle boundaries between server and client components.</p>
    `,
    tableOfContents: [
      "Understanding React Server Components",
      "Benefits of Server Components",
      "When to Use Server Components",
      "Best Practices",
    ],
  },
]

export default function BlogPostPage({ params }) {
  const post = posts.find((p) => p.slug === params.slug)

  if (!post) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="py-20 text-center">
          <h1 className="text-3xl font-bold">Post not found</h1>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <BlogPost post={post} />
      <Footer />
    </main>
  )
}

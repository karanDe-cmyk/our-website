import Link from "next/link"

export default function Hero() {
  return (
    <section className="py-24 md:py-36 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 bg-blue-800/30 text-blue-300 px-4 py-2 rounded-full text-sm font-medium border border-blue-700/50">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
              Professional Software Solutions
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Building Digital
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"> Excellence</span>
              For Your Business
            </h1>
          </div>
          
          <p className="text-xl text-slate-300 leading-relaxed">
            We deliver enterprise-grade software solutions that drive growth and innovation. 
            Partner with us to transform your vision into scalable, high-performance applications.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="/contact"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-blue-500/25 text-center"
            >
              Schedule Consultation
            </Link>
            <Link
              href="/portfolio"
              className="border border-slate-600 text-slate-200 px-8 py-4 rounded-lg font-semibold hover:bg-slate-800/50 transition-all duration-300 text-center"
            >
              Explore Case Studies
            </Link>
          </div>
          
          <div className="flex items-center gap-8 pt-8 text-slate-400">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-sm">Enterprise Grade</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-sm">24/7 Support</span>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="relative z-10 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-2xl">
            <img 
              src="/software-development-illustration.jpg" 
              alt="Enterprise Software Development" 
              className="w-full rounded-xl shadow-lg"
            />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl rotate-12 shadow-xl"></div>
            <div className="absolute -top-6 -left-6 w-20 h-20 bg-gradient-to-r from-slate-600 to-slate-500 rounded-2xl -rotate-12 shadow-xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
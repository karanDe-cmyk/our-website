'use client'
import Link from "next/link"
import { motion } from 'framer-motion'

export default function FeaturedCase() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50/50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200 hover:shadow-2xl transition-all duration-500 group"
        >
          <div className="grid lg:grid-cols-2">
            {/* Image Section */}
            <div className="relative overflow-hidden">
              <img 
                src="/case-study-featured.jpg" 
                alt="Featured Case Study" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-6 left-6">
                <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-slate-700">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Featured Case Study
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-12 flex flex-col justify-center">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
                  </svg>
                  E-Commerce Transformation
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-4 leading-tight">
                  Revolutionizing Fashion Retail Through Digital Innovation
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  We transformed a legacy e-commerce platform for a leading fashion retailer, implementing cutting-edge 
                  technologies that resulted in exceptional performance improvements and business growth metrics.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-6 mb-8 py-8 border-y border-slate-200">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="text-center group/stat"
                >
                  <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2 group-hover/stat:scale-110 transition-transform duration-300">40%</p>
                  <p className="text-sm text-slate-600 font-medium">Revenue Increase</p>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="text-center group/stat"
                >
                  <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2 group-hover/stat:scale-110 transition-transform duration-300">60%</p>
                  <p className="text-sm text-slate-600 font-medium">Faster Load Times</p>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="text-center group/stat"
                >
                  <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2 group-hover/stat:scale-110 transition-transform duration-300">35%</p>
                  <p className="text-sm text-slate-600 font-medium">Higher Conversion</p>
                </motion.div>
              </div>

              {/* Technologies Used */}
              <div className="mb-8">
                <p className="text-sm font-semibold text-slate-700 mb-3">Technologies Used:</p>
                <div className="flex flex-wrap gap-2">
                  {['Next.js', 'TypeScript', 'Node.js', 'AWS', 'MongoDB', 'Stripe'].map((tech, idx) => (
                    <span 
                      key={idx}
                      className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-blue-100 hover:text-blue-700 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/portfolio/1"
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 group/btn"
                >
                  View Detailed Case Study
                  <svg className="w-5 h-5 transform group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <p className="text-slate-500 text-sm">
            Interested in similar results?{" "}
            <Link href="/contact" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
              Let's discuss your project
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
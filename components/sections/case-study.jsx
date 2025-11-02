'use client'

import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

export default function CaseStudy({ project }) {
  const resultsRef = useRef(null);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-count');
          }
        });
      },
      { threshold: 0.5 }
    );

    const resultElements = resultsRef.current?.querySelectorAll('[data-value]');
    resultElements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl mb-16 group"
        >
          <img
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
          <div className="absolute bottom-6 left-6 text-white">
            <div className="inline-flex items-center gap-2 bg-blue-600/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-4">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Case Study
            </div>
          </div>
        </motion.div>

        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          className="mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            {project.title}
          </h1>
          <div className="flex flex-col md:flex-row md:items-center gap-4 text-slate-600 text-lg">
            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
              {project.client}
            </span>
            <span>•</span>
            <span className="bg-slate-200 text-slate-700 px-4 py-2 rounded-full">
              {project.industry}
            </span>
          </div>
        </motion.div>

        {/* Key Details */}
        <motion.div
          variants={staggerChildren}
          initial="initial"
          animate="animate"
          className="grid md:grid-cols-3 gap-8 mb-20 pb-20 border-b border-slate-200"
        >
          <motion.div
            variants={fadeInUp}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow duration-300"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="font-bold text-slate-900 mb-2 text-lg">Client</h3>
            <p className="text-slate-600">{project.client}</p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow duration-300"
          >
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="font-bold text-slate-900 mb-2 text-lg">Industry</h3>
            <p className="text-slate-600">{project.industry}</p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow duration-300"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="font-bold text-slate-900 mb-2 text-lg">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, idx) => (
                <span key={idx} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* The Challenge */}
        <motion.section
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h2 className="text-4xl font-bold text-slate-900">The Challenge</h2>
          </div>
          <p className="text-xl text-slate-600 leading-relaxed bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            {project.challenge}
          </p>
        </motion.section>

        {/* Our Solution */}
        <motion.section
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-4xl font-bold text-slate-900">Our Solution</h2>
          </div>
          <p className="text-xl text-slate-600 leading-relaxed bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            {project.solution}
          </p>
        </motion.section>

        {/* Our Process */}
        <motion.section
          variants={staggerChildren}
          initial="initial"
          animate="animate"
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <h2 className="text-4xl font-bold text-slate-900">Our Process</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {project.process.map((step, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 transition-transform duration-300">
                    {idx + 1}
                  </div>
                  <p className="text-slate-700 leading-relaxed pt-1">{step}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Key Results & Metrics */}
        <motion.section
          ref={resultsRef}
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          className="mb-20"
        >
          <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-3xl p-12 text-white">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h2 className="text-4xl font-bold">Key Results & Metrics</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {Object.entries(project.results).map(([key, value], idx) => (
                <div key={key} className="text-center">
                  <p className="text-blue-200 text-sm uppercase tracking-wider mb-3">
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </p>
                  <p 
                    data-value={value}
                    className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent count-up"
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Client Testimonial */}
        <motion.section
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-12 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold">Client Testimonial</h2>
            </div>
            <blockquote className="text-2xl leading-relaxed mb-8 italic">
              "{project.testimonial}"
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-2 h-12 bg-cyan-300 rounded-full"></div>
              <div>
                <p className="font-bold text-lg">{project.testimonialAuthor}</p>
                <p className="text-blue-100">{project.testimonialRole}</p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>

      <style jsx>{`
        .count-up {
          visibility: hidden;
        }
        .animate-count {
          animation: countUp 2s ease-out forwards;
        }
        @keyframes countUp {
          from {
            visibility: visible;
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  )
}
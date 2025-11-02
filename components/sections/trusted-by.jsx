'use client'
import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function TrustedBy() {
  const companies = [
    { name: "Google", logo: "/google-logo.png" },
    { name: "Microsoft", logo: "/microsoft-logo.png" },
    { name: "Amazon", logo: "/amazon-logo.png" },
    { name: "Netflix", logo: "/netflix-logo.png" },
    { name: "Apple", logo: "/apple-logo.png" },
    { name: "Meta", logo: "/meta-logo.png" },
    { name: "Tesla", logo: "/tesla-logo.png" },
    { name: "Shopify", logo: "/shopify-logo.png" }
  ];

  const scrollRef = useRef(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    let animationId;

    const scroll = () => {
      if (scrollContainer) {
        scrollContainer.scrollLeft += 1;
        
        if (scrollContainer.scrollLeft >= (scrollContainer.scrollWidth - scrollContainer.clientWidth) / 2) {
          scrollContainer.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  // Duplicate companies for seamless loop
  const duplicatedCompanies = [...companies, ...companies];

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-blue-50 text-blue-700 px-6 py-3 rounded-full border border-blue-200 mb-6">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
            <span className="font-semibold text-sm">Trusted by Industry Leaders</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Partnered with Global Innovators
          </h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We're proud to collaborate with forward-thinking companies driving digital transformation worldwide
          </p>
        </div>

        {/* Animated Scrolling Container */}
        <div className="relative">
          <div 
            ref={scrollRef}
            className="flex space-x-12 overflow-hidden py-6"
            style={{ scrollBehavior: 'smooth' }}
          >
            {duplicatedCompanies.map((company, index) => (
              <div
                key={`${company.name}-${index}`}
                className="flex-shrink-0 group relative"
              >
                <div className="w-32 h-20 bg-white rounded-2xl shadow-sm border border-slate-200 flex items-center justify-center p-4 transition-all duration-500 hover:shadow-lg hover:scale-105 hover:border-blue-300">
                  {/* Logo Placeholder with Gradient */}
                  <div className="relative w-full h-full flex items-center justify-center">
                    <div className="text-slate-400 font-bold text-lg tracking-wide opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                      {company.name}
                    </div>
                    
                    {/* Hover Effect Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
                
                {/* Tooltip on Hover */}
                <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-10">
                  {company.name}
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-slate-900 rotate-45"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-50 to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-50 to-transparent z-10"></div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-slate-200">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">50+</div>
            <div className="text-slate-600 text-sm">Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">98%</div>
            <div className="text-slate-600 text-sm">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">24/7</div>
            <div className="text-slate-600 text-sm">Support Available</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">5+</div>
            <div className="text-slate-600 text-sm">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}
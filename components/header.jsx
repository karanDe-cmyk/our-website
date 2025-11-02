"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
// Note: In a real project, you'd replace 'MenuIcon' and 'XIcon' with actual icons
// from a library like 'lucide-react' or 'react-icons'.
const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
);
const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  // Effect to close the menu when a link is clicked (assuming this component handles the route change)
  // This is a common pattern for mobile navigation to ensure the menu closes after navigation.
  const closeMenu = () => setIsOpen(false);

  // Define navigation items
  const navItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Blog", href: "/blog" },
    { name: "About", href: "/about" },
    { name: "Tech", href: "/technologies" },
  ];

  return (
    // Sticky header with a subtle box-shadow for a "floating" effect
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo/Brand */}
        <Link href="/" className="text-2xl font-extrabold text-indigo-600 tracking-tight">
          DevForge
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href} 
              className="text-gray-600 hover:text-indigo-600 font-medium transition duration-300 relative group"
            >
              {item.name}
              {/* Modern underline effect on hover */}
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </Link>
          ))}
          
          {/* Contact Button */}
          <Link
            href="/contact"
            className="ml-4 bg-indigo-600 text-white px-5 py-2.5 text-sm font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition duration-300 ease-in-out transform hover:scale-105"
          >
            Contact Us
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-gray-700 p-2 rounded-md hover:bg-gray-100 transition"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <XIcon /> : <MenuIcon />}
        </button>

      </div>

      {/* Mobile Menu Overlay - More professional slide-down effect */}
      <div 
        className={`fixed top-16 left-0 right-0 h-full bg-white transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col p-4 space-y-4">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href} 
              onClick={closeMenu} // Close on click
              className="text-gray-700 hover:text-indigo-600 text-lg font-medium py-2 border-b border-gray-100 last:border-b-0"
            >
              {item.name}
            </Link>
          ))}
          
          {/* Contact Button in Mobile Menu */}
          <Link 
            href="/contact" 
            onClick={closeMenu}
            className="mt-4 bg-indigo-600 text-white text-center px-4 py-3 text-lg font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  )
}
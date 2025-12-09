'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-dark/90 backdrop-blur-lg border-b border-electric/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold gradient-text">
            ADCRAZE
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/#services" className="hover:text-electric transition-colors">
              Services
            </Link>
            <Link href="/case-studies" className="hover:text-electric transition-colors">
              Case Studies
            </Link>
            <Link href="/about" className="hover:text-electric transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-electric transition-colors">
              Contact
            </Link>
          </div>

          <Link
            href="/contact"
            className="hidden md:block px-6 py-2 bg-gradient-to-r from-electric to-electric-purple rounded-lg font-semibold hover:shadow-lg hover:shadow-electric/50 transition-all"
          >
            Book Strategy Call
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-dark border-t border-electric/20">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link href="/#services" className="block px-3 py-2 hover:bg-electric/10 rounded">
              Services
            </Link>
            <Link href="/case-studies" className="block px-3 py-2 hover:bg-electric/10 rounded">
              Case Studies
            </Link>
            <Link href="/about" className="block px-3 py-2 hover:bg-electric/10 rounded">
              About
            </Link>
            <Link href="/contact" className="block px-3 py-2 hover:bg-electric/10 rounded">
              Contact
            </Link>
            <Link
              href="/contact"
              className="block mx-3 mt-4 px-6 py-2 bg-gradient-to-r from-electric to-electric-purple rounded-lg font-semibold text-center"
            >
              Book Strategy Call
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

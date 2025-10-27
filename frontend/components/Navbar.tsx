'use client';

import Link from 'next/link';
import { Building2, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2 text-concrete-800 hover:text-steel-600 transition-colors">
            <Building2 className="w-8 h-8" />
            <span className="text-2xl font-bold">Architect Platform</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-concrete-700 hover:text-steel-600 font-medium transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-concrete-700 hover:text-steel-600 font-medium transition-colors">
              About
            </Link>
            <Link href="/projects" className="text-concrete-700 hover:text-steel-600 font-medium transition-colors">
              Projects
            </Link>
            <Link href="/contact" className="text-concrete-700 hover:text-steel-600 font-medium transition-colors">
              Contact
            </Link>
            <Link 
              href="/admin/login" 
              className="bg-steel-500 text-white px-6 py-2 rounded-md hover:bg-steel-600 font-medium transition-colors"
            >
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-concrete-800"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-concrete-200">
            <div className="flex flex-col gap-4">
              <Link href="/" className="text-concrete-700 hover:text-steel-600 font-medium" onClick={() => setIsOpen(false)}>
                Home
              </Link>
              <Link href="/about" className="text-concrete-700 hover:text-steel-600 font-medium" onClick={() => setIsOpen(false)}>
                About
              </Link>
              <Link href="/projects" className="text-concrete-700 hover:text-steel-600 font-medium" onClick={() => setIsOpen(false)}>
                Projects
              </Link>
              <Link href="/contact" className="text-concrete-700 hover:text-steel-600 font-medium" onClick={() => setIsOpen(false)}>
                Contact
              </Link>
              <Link 
                href="/admin/login" 
                className="bg-steel-500 text-white px-6 py-2 rounded-md hover:bg-steel-600 font-medium text-center"
                onClick={() => setIsOpen(false)}
              >
                Admin
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

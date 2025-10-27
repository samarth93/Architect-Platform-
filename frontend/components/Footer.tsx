'use client';

import Link from 'next/link';
import { Building2, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-concrete-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="w-8 h-8" />
              <span className="text-xl font-bold">Architect Platform</span>
            </div>
            <p className="text-concrete-300 text-sm">
              Building tomorrow's landmarks with precision and innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-concrete-300 hover:text-white transition-colors">Home</Link>
              <Link href="/about" className="text-concrete-300 hover:text-white transition-colors">About</Link>
              <Link href="/projects" className="text-concrete-300 hover:text-white transition-colors">Projects</Link>
              <Link href="/contact" className="text-concrete-300 hover:text-white transition-colors">Contact</Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <div className="flex flex-col gap-2 text-concrete-300">
              <p>Architectural Design</p>
              <p>Project Management</p>
              <p>Consultation</p>
              <p>3D Visualization</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <div className="flex flex-col gap-3 text-concrete-300">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span className="text-sm">info@architectplatform.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">123 Design St, City</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-concrete-700 mt-8 pt-8 text-center text-concrete-400 text-sm">
          <p>© 2025 Architect Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

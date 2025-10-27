'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Building2, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-concrete-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-concrete-700 to-steel-600 text-white">
        <div className="absolute inset-0 bg-black/30"></div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-5xl mx-auto"
        >
          <Building2 className="w-20 h-20 mx-auto mb-6" />
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            Architect Platform
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-concrete-100 max-w-3xl mx-auto">
            Building Tomorrow's Landmarks Today — Where Design Meets Precision
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/projects"
              className="bg-steel-500 hover:bg-steel-600 px-8 py-4 rounded-md font-semibold transition-colors flex items-center gap-2"
            >
              View Projects <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="/contact"
              className="border-2 border-white px-8 py-4 rounded-md font-semibold hover:bg-white hover:text-concrete-800 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-concrete-800 mb-4">Featured Projects</h2>
            <p className="text-concrete-600 text-lg mb-12">Explore our portfolio of innovative architectural solutions</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-lg overflow-hidden shadow-lg blueprint-border"
                >
                  <div className="h-64 bg-concrete-200"></div>
                  <div className="p-6">
                    <h3 className="text-2xl font-semibold text-concrete-800 mb-2">Project Title {item}</h3>
                    <p className="text-concrete-600 mb-4">Modern architectural design showcasing innovation and sustainability</p>
                    <Link href="/projects" className="text-steel-500 font-semibold hover:text-steel-600 flex items-center gap-2">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-beige-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-concrete-800 mb-12 text-center">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Architectural Design', desc: 'Innovative solutions for residential and commercial spaces' },
              { title: 'Project Management', desc: 'End-to-end construction oversight and coordination' },
              { title: 'Consultation', desc: 'Expert guidance for your development needs' }
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-semibold text-concrete-800 mb-4">{service.title}</h3>
                <p className="text-concrete-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

'use client';

import { motion } from 'framer-motion';
import { Building2, Users, Target, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-20 bg-concrete-50">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-steel-500 to-concrete-700 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Us</h1>
          <p className="text-xl text-concrete-100">
            Crafting Architectural Excellence Since Inception
          </p>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-concrete-800 mb-6">Our Mission</h2>
              <p className="text-lg text-concrete-600 mb-4">
                We are committed to delivering exceptional architectural solutions that blend innovation, 
                sustainability, and timeless design principles. Every project we undertake is a testament 
                to our dedication to quality and client satisfaction.
              </p>
              <p className="text-lg text-concrete-600">
                With years of experience in the industry, we transform visions into reality, creating 
                spaces that inspire and endure.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="h-96 bg-concrete-200 rounded-lg"
            >
              {/* Placeholder for image */}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-beige-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-concrete-800 mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Building2, title: 'Innovation', desc: 'Pushing boundaries with creative solutions' },
              { icon: Users, title: 'Collaboration', desc: 'Working closely with clients and partners' },
              { icon: Target, title: 'Precision', desc: 'Attention to detail in every project' },
              { icon: Award, title: 'Excellence', desc: 'Committed to the highest standards' }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-8 rounded-lg shadow-md text-center"
              >
                <value.icon className="w-16 h-16 mx-auto mb-4 text-steel-500" />
                <h3 className="text-xl font-semibold text-concrete-800 mb-2">{value.title}</h3>
                <p className="text-concrete-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-concrete-800 mb-12 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((member) => (
              <motion.div
                key={member}
                whileHover={{ y: -10 }}
                className="bg-white rounded-lg overflow-hidden shadow-lg"
              >
                <div className="h-80 bg-concrete-200"></div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-concrete-800 mb-1">Team Member {member}</h3>
                  <p className="text-steel-500 font-medium">Lead Architect</p>
                  <p className="text-concrete-600 mt-3">
                    Experienced professional dedicated to architectural excellence
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

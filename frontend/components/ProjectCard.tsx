'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  category?: string;
}

export default function ProjectCard({ id, title, description, imageUrl, category }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg overflow-hidden shadow-lg blueprint-border group"
    >
      <div className="relative h-64 bg-concrete-200 overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-concrete-400">
            No Image
          </div>
        )}
        {category && (
          <div className="absolute top-4 left-4 bg-steel-500 text-white px-3 py-1 rounded-md text-sm font-semibold">
            {category}
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-semibold text-concrete-800 mb-2">{title}</h3>
        <p className="text-concrete-600 mb-4 line-clamp-2">{description}</p>
        <Link 
          href={`/projects/${id}`} 
          className="text-steel-500 font-semibold hover:text-steel-600 flex items-center gap-2 transition-colors"
        >
          Learn More <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
}

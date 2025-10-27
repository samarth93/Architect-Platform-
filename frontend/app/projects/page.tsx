'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '@/components/ProjectCard';
import { projectAPI } from '@/lib/api';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await projectAPI.getAll();
      setProjects(response.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['all', 'residential', 'commercial', 'industrial', 'landscape'];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category?.toLowerCase() === filter);

  return (
    <div className="pt-20 bg-concrete-50 min-h-screen">
      {/* Header */}
      <section className="py-20 px-4 bg-gradient-to-br from-concrete-700 to-steel-600 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Projects</h1>
          <p className="text-xl text-concrete-100">
            Explore our portfolio of innovative architectural solutions
          </p>
        </motion.div>
      </section>

      {/* Filter Section */}
      <section className="py-8 px-4 bg-white shadow-md sticky top-20 z-40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-md font-semibold transition-colors ${
                  filter === cat
                    ? 'bg-steel-500 text-white'
                    : 'bg-concrete-100 text-concrete-700 hover:bg-concrete-200'
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-steel-500"></div>
              <p className="mt-4 text-concrete-600">Loading projects...</p>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-concrete-600">No projects found in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  id={project.id}
                  title={project.title}
                  description={project.description}
                  imageUrl={project.coverImageUrl}
                  category={project.category}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

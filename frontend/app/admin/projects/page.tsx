'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Building2, Edit, Eye, Plus, Trash2, Search } from 'lucide-react';
import { projectAPI } from '@/lib/api';

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  status: string;
  area: number;
  client: string;
}

export default function ManageProjectsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    fetchProjects();
  }, [router]);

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

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
      await projectAPI.delete(id);
      setProjects(projects.filter((p) => p.id !== id));
    } catch (error) {
      console.error('Error deleting project:', error);
      alert('Failed to delete project');
    }
  };

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || project.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-steel-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-concrete-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-concrete-800">Manage Projects</h1>
              <p className="text-concrete-600 mt-2">View and manage all your architecture projects</p>
            </div>
            <button
              onClick={() => router.push('/admin/projects/new')}
              className="flex items-center gap-2 px-6 py-3 bg-steel-500 text-white rounded-md hover:bg-steel-600 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Create New Project
            </button>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-concrete-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
              >
                <option value="all">All Categories</option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="industrial">Industrial</option>
                <option value="public">Public</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-lg shadow-md p-12 text-center"
          >
            <Building2 className="w-16 h-16 text-concrete-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-concrete-800 mb-2">No projects found</h3>
            <p className="text-concrete-600 mb-6">
              {searchTerm || selectedCategory !== 'all'
                ? 'Try adjusting your filters'
                : 'Get started by creating your first project'}
            </p>
            <button
              onClick={() => router.push('/admin/projects/new')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-steel-500 text-white rounded-md hover:bg-steel-600 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Create New Project
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="h-48 bg-concrete-200 flex items-center justify-center">
                  <Building2 className="w-16 h-16 text-concrete-400" />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-semibold text-concrete-800">{project.title}</h3>
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-steel-100 text-steel-700">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-concrete-600 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-concrete-500 mb-4">
                    <span>{project.location}</span>
                    <span>•</span>
                    <span>{project.status}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => router.push(`/projects/${project.id}`)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-concrete-300 rounded-md hover:bg-concrete-50 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                    <button
                      onClick={() => router.push(`/admin/projects/${project.id}/edit`)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-steel-500 text-white rounded-md hover:bg-steel-600 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

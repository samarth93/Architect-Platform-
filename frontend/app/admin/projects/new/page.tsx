'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Save } from 'lucide-react';
import { projectAPI } from '@/lib/api';

export default function NewProjectPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'residential',
    location: '',
    client: '',
    status: 'Planning',
    area: '',
    duration: '',
    features: '',
    context: '',
    designProcess: '',
    impact: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/admin/login');
        return;
      }

      const features = formData.features
        .split(',')
        .map((f) => f.trim())
        .filter((f) => f);

      await projectAPI.create({
        ...formData,
        area: parseFloat(formData.area) || 0,
        features,
      });

      alert('Project created successfully!');
      router.push('/admin/projects');
    } catch (error) {
      console.error('Error creating project:', error);
      alert('Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-concrete-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-concrete-600 hover:text-steel-600 mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <h1 className="text-3xl font-bold text-concrete-800 mb-2">Create New Project</h1>
          <p className="text-concrete-600 mb-8">Add a new architecture project to your portfolio</p>

          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
            <div className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-concrete-700 mb-2">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                  placeholder="Modern Office Complex"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-concrete-700 mb-2">
                  Description *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                  placeholder="A state-of-the-art office building..."
                />
              </div>

              {/* Category and Status */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-concrete-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                  >
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="industrial">Industrial</option>
                    <option value="public">Public</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-concrete-700 mb-2">
                    Status *
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                  >
                    <option value="Planning">Planning</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              {/* Location and Client */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-concrete-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                    placeholder="Downtown, City"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-concrete-700 mb-2">
                    Client
                  </label>
                  <input
                    type="text"
                    value={formData.client}
                    onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                    className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                    placeholder="Client Name"
                  />
                </div>
              </div>

              {/* Area and Duration */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-concrete-700 mb-2">
                    Area (sqm)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                    placeholder="5000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-concrete-700 mb-2">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                    placeholder="18 months"
                  />
                </div>
              </div>

              {/* Features */}
              <div>
                <label className="block text-sm font-medium text-concrete-700 mb-2">
                  Features (comma-separated)
                </label>
                <input
                  type="text"
                  value={formData.features}
                  onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                  className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                  placeholder="Green Building, Smart Systems, Open Spaces"
                />
              </div>

              {/* Context */}
              <div>
                <label className="block text-sm font-medium text-concrete-700 mb-2">
                  Context
                </label>
                <textarea
                  rows={3}
                  value={formData.context}
                  onChange={(e) => setFormData({ ...formData, context: e.target.value })}
                  className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                  placeholder="Client needed a modern workspace..."
                />
              </div>

              {/* Design Process */}
              <div>
                <label className="block text-sm font-medium text-concrete-700 mb-2">
                  Design Process
                </label>
                <textarea
                  rows={3}
                  value={formData.designProcess}
                  onChange={(e) => setFormData({ ...formData, designProcess: e.target.value })}
                  className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                  placeholder="Collaborative design with sustainability focus..."
                />
              </div>

              {/* Impact */}
              <div>
                <label className="block text-sm font-medium text-concrete-700 mb-2">
                  Impact
                </label>
                <textarea
                  rows={3}
                  value={formData.impact}
                  onChange={(e) => setFormData({ ...formData, impact: e.target.value })}
                  className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                  placeholder="Award-winning green building..."
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="flex-1 px-6 py-3 border border-concrete-300 text-concrete-700 rounded-md hover:bg-concrete-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-steel-500 text-white rounded-md hover:bg-steel-600 transition-colors disabled:opacity-50"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      Create Project
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

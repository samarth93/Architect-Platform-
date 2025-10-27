'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Loader } from 'lucide-react';
import { projectAPI } from '@/lib/api';

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  client: string;
  status: string;
  area: number;
  duration: string;
  features: string[];
  context: string;
  designProcess: string;
  impact: string;
  coverImageUrl: string;
}

export default function EditProjectPage() {
  const router = useRouter();
  const params = useParams();
  const projectId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    client: '',
    status: '',
    area: '',
    duration: '',
    features: '',
    context: '',
    designProcess: '',
    impact: '',
    coverImageUrl: '',
  });

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    fetchProject();
  }, [router, projectId]);

  const fetchProject = async () => {
    try {
      const response = await projectAPI.getById(projectId);
      const projectData = response.data;
      setProject(projectData);
      
      // Populate form with existing data
      setFormData({
        title: projectData.title || '',
        description: projectData.description || '',
        category: projectData.category || '',
        location: projectData.location || '',
        client: projectData.client || '',
        status: projectData.status || '',
        area: projectData.area?.toString() || '',
        duration: projectData.duration || '',
        features: projectData.features?.join(', ') || '',
        context: projectData.context || '',
        designProcess: projectData.designProcess || '',
        impact: projectData.impact || '',
        coverImageUrl: projectData.coverImageUrl || '',
      });
    } catch (error) {
      console.error('Error fetching project:', error);
      alert('Failed to load project');
      router.push('/admin/projects');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      // Convert features string to array
      const featuresArray = formData.features
        .split(',')
        .map((f) => f.trim())
        .filter((f) => f.length > 0);

      const projectData = {
        ...formData,
        area: formData.area ? parseFloat(formData.area) : null,
        features: featuresArray,
      };

      await projectAPI.update(projectId, projectData);

      alert('Project updated successfully!');
      router.push('/admin/projects');
    } catch (error: any) {
      console.error('Error updating project:', error);
      alert(error.response?.data?.message || 'Failed to update project');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-steel-500"></div>
          <p className="text-concrete-600">Loading project...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-concrete-800 mb-4">Project not found</h2>
          <button
            onClick={() => router.push('/admin/projects')}
            className="px-6 py-3 bg-steel-500 text-white rounded-md hover:bg-steel-600 transition-colors"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-concrete-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => router.push('/admin/projects')}
            className="flex items-center gap-2 text-concrete-600 hover:text-concrete-800 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Projects
          </button>
          <h1 className="text-3xl font-bold text-concrete-800">Edit Project</h1>
          <p className="text-concrete-600 mt-2">Update project details and information</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-lg shadow-md p-8"
        >
          <div className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-concrete-700 mb-2">
                Project Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                placeholder="Enter project title"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-concrete-700 mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                placeholder="Enter project description"
              />
            </div>

            {/* Category and Status */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-concrete-700 mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                >
                  <option value="">Select category</option>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="industrial">Industrial</option>
                  <option value="public">Public</option>
                  <option value="mixed-use">Mixed Use</option>
                  <option value="renovation">Renovation</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-concrete-700 mb-2">
                  Status *
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                >
                  <option value="">Select status</option>
                  <option value="Planning">Planning</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="On Hold">On Hold</option>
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
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                  placeholder="City, Country"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-concrete-700 mb-2">
                  Client
                </label>
                <input
                  type="text"
                  name="client"
                  value={formData.client}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                  placeholder="Client name"
                />
              </div>
            </div>

            {/* Area and Duration */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-concrete-700 mb-2">
                  Area (sq m)
                </label>
                <input
                  type="number"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  step="0.01"
                  className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                  placeholder="e.g., 2500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-concrete-700 mb-2">
                  Duration
                </label>
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                  placeholder="e.g., 18 months"
                />
              </div>
            </div>

            {/* Cover Image URL */}
            <div>
              <label className="block text-sm font-medium text-concrete-700 mb-2">
                Cover Image URL
              </label>
              <input
                type="text"
                name="coverImageUrl"
                value={formData.coverImageUrl}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            {/* Features */}
            <div>
              <label className="block text-sm font-medium text-concrete-700 mb-2">
                Features
              </label>
              <input
                type="text"
                name="features"
                value={formData.features}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                placeholder="Comma-separated: Sustainable Design, Natural Lighting, etc."
              />
              <p className="mt-1 text-sm text-concrete-500">
                Separate features with commas
              </p>
            </div>

            {/* Context */}
            <div>
              <label className="block text-sm font-medium text-concrete-700 mb-2">
                Context
              </label>
              <textarea
                name="context"
                value={formData.context}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                placeholder="Project background and context"
              />
            </div>

            {/* Design Process */}
            <div>
              <label className="block text-sm font-medium text-concrete-700 mb-2">
                Design Process
              </label>
              <textarea
                name="designProcess"
                value={formData.designProcess}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                placeholder="Description of the design process"
              />
            </div>

            {/* Impact */}
            <div>
              <label className="block text-sm font-medium text-concrete-700 mb-2">
                Impact
              </label>
              <textarea
                name="impact"
                value={formData.impact}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                placeholder="Project impact and outcomes"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="mt-8 flex gap-4">
            <button
              type="button"
              onClick={() => router.push('/admin/projects')}
              className="flex-1 px-6 py-3 border border-concrete-300 text-concrete-700 rounded-md hover:bg-concrete-50 transition-colors"
              disabled={saving}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-steel-500 text-white rounded-md hover:bg-steel-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Update Project
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Image as ImageIcon, Plus, Trash2, Search, Building2 } from 'lucide-react';
import { photoAPI, projectAPI } from '@/lib/api';

interface Photo {
  id: string;
  projectId: string;
  filename: string;
  url: string;
  description: string;
  type: string;
  fileSize: number;
  uploadedAt: string;
}

interface Project {
  id: string;
  title: string;
}

export default function ManagePhotosPage() {
  const router = useRouter();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState('all');
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadData, setUploadData] = useState({
    projectId: '',
    filename: '',
    url: '',
    description: '',
    type: 'exterior',
    fileSize: 0,
    width: 1920,
    height: 1080,
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    fetchData();
  }, [router]);

  const fetchData = async () => {
    try {
      const [photosRes, projectsRes] = await Promise.all([
        photoAPI.getAll(),
        projectAPI.getAll(),
      ]);
      setPhotos(photosRes.data);
      setProjects(projectsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await photoAPI.upload(uploadData);
      alert('Photo uploaded successfully!');
      setShowUploadForm(false);
      fetchData();
      setUploadData({
        projectId: '',
        filename: '',
        url: '',
        description: '',
        type: 'exterior',
        fileSize: 0,
        width: 1920,
        height: 1080,
      });
    } catch (error) {
      console.error('Error uploading photo:', error);
      alert('Failed to upload photo');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this photo?')) return;

    try {
      await photoAPI.delete(id);
      setPhotos(photos.filter((p) => p.id !== id));
    } catch (error) {
      console.error('Error deleting photo:', error);
      alert('Failed to delete photo');
    }
  };

  const getProjectTitle = (projectId: string) => {
    const project = projects.find((p) => p.id === projectId);
    return project?.title || 'Unknown Project';
  };

  const filteredPhotos = photos.filter((photo) => {
    const matchesSearch =
      photo.filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
      photo.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProject = selectedProject === 'all' || photo.projectId === selectedProject;
    return matchesSearch && matchesProject;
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
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-concrete-800">Manage Photos</h1>
              <p className="text-concrete-600 mt-2">Upload and manage project photos</p>
            </div>
            <button
              onClick={() => setShowUploadForm(!showUploadForm)}
              className="flex items-center gap-2 px-6 py-3 bg-steel-500 text-white rounded-md hover:bg-steel-600 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Upload Photo
            </button>
          </div>

          {/* Upload Form */}
          {showUploadForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-white rounded-lg shadow-md p-6 mb-6"
            >
              <h2 className="text-xl font-bold text-concrete-800 mb-4">Upload New Photo</h2>
              <form onSubmit={handleUpload} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-concrete-700 mb-2">
                      Project *
                    </label>
                    <select
                      required
                      value={uploadData.projectId}
                      onChange={(e) => setUploadData({ ...uploadData, projectId: e.target.value })}
                      className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                    >
                      <option value="">Select Project</option>
                      {projects.map((project) => (
                        <option key={project.id} value={project.id}>
                          {project.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-concrete-700 mb-2">
                      Filename *
                    </label>
                    <input
                      type="text"
                      required
                      value={uploadData.filename}
                      onChange={(e) => setUploadData({ ...uploadData, filename: e.target.value })}
                      className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                      placeholder="image.jpg"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-concrete-700 mb-2">
                    Image URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={uploadData.url}
                    onChange={(e) => setUploadData({ ...uploadData, url: e.target.value })}
                    className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-concrete-700 mb-2">
                    Description
                  </label>
                  <input
                    type="text"
                    value={uploadData.description}
                    onChange={(e) => setUploadData({ ...uploadData, description: e.target.value })}
                    className="w-full px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                    placeholder="Photo description"
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowUploadForm(false)}
                    className="flex-1 px-6 py-2 border border-concrete-300 text-concrete-700 rounded-md hover:bg-concrete-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-2 bg-steel-500 text-white rounded-md hover:bg-steel-600"
                  >
                    Upload
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* Filters */}
          <div className="bg-white rounded-lg shadow-md p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-concrete-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search photos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
                />
              </div>
              <select
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
                className="px-4 py-2 border border-concrete-300 rounded-md focus:outline-none focus:ring-2 focus:ring-steel-500"
              >
                <option value="all">All Projects</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Photos Grid */}
          {filteredPhotos.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <ImageIcon className="w-16 h-16 text-concrete-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-concrete-800 mb-2">No photos found</h3>
              <p className="text-concrete-600 mb-6">
                {searchTerm || selectedProject !== 'all'
                  ? 'Try adjusting your filters'
                  : 'Upload your first photo to get started'}
              </p>
              <button
                onClick={() => setShowUploadForm(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-steel-500 text-white rounded-md hover:bg-steel-600"
              >
                <Plus className="w-5 h-5" />
                Upload Photo
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredPhotos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="h-48 bg-concrete-200 flex items-center justify-center">
                    <ImageIcon className="w-12 h-12 text-concrete-400" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-concrete-800 text-sm mb-1 truncate">
                      {photo.filename}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-concrete-500 mb-2">
                      <Building2 className="w-3 h-3" />
                      <span className="truncate">{getProjectTitle(photo.projectId)}</span>
                    </div>
                    <p className="text-xs text-concrete-600 line-clamp-2 mb-3">
                      {photo.description || 'No description'}
                    </p>
                    <button
                      onClick={() => handleDelete(photo.id)}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-500 text-white text-sm rounded-md hover:bg-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

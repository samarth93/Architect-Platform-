'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, User, Calendar, Ruler, Image as ImageIcon } from 'lucide-react';
import { projectAPI, photoAPI } from '@/lib/api';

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
  coverImageUrl: string;
  context: string;
  designProcess: string;
  impact: string;
  createdAt: string;
}

interface Photo {
  id: string;
  filename: string;
  imageUrl: string;
  description: string;
  projectId: string;
}

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;

  const [project, setProject] = useState<Project | null>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProjectData();
  }, [projectId]);

  const fetchProjectData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch project details
      const projectResponse = await projectAPI.getById(projectId);
      setProject(projectResponse.data);

      // Fetch project photos
      try {
        const photosResponse = await photoAPI.getByProjectId(projectId);
        setPhotos(photosResponse.data);
      } catch (photoError) {
        console.log('No photos found for this project');
        setPhotos([]);
      }
    } catch (err: any) {
      console.error('Error fetching project:', err);
      setError(err.response?.status === 404 ? 'Project not found' : 'Failed to load project');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-concrete-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-steel-500 mx-auto mb-4"></div>
          <p className="text-concrete-600 text-lg">Loading project...</p>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-concrete-50">
        <div className="text-center max-w-md mx-auto px-4">
          <h2 className="text-3xl font-bold text-concrete-800 mb-4">
            {error || 'Project Not Found'}
          </h2>
          <p className="text-concrete-600 mb-8">
            The project you're looking for doesn't exist or has been removed.
          </p>
          <button
            onClick={() => router.push('/projects')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-steel-500 text-white rounded-md hover:bg-steel-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-concrete-50">
      {/* Hero Section with Cover Image */}
      <section className="relative h-[60vh] overflow-hidden">
        {project.coverImageUrl ? (
          <div className="absolute inset-0">
            <img
              src={project.coverImageUrl}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-concrete-50"></div>
          </div>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-concrete-700 to-steel-600"></div>
        )}

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-16">
          <button
            onClick={() => router.push('/projects')}
            className="absolute top-24 left-4 sm:left-8 flex items-center gap-2 text-white hover:text-concrete-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Projects
          </button>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 bg-steel-500 text-white text-sm font-semibold rounded-full mb-4">
              {project.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              {project.title}
            </h1>
            <p className="text-xl text-concrete-100 max-w-3xl">
              {project.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Project Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Project Info Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              <div className="bg-white rounded-lg shadow-md p-6">
                <MapPin className="w-8 h-8 text-steel-500 mb-2" />
                <p className="text-sm text-concrete-600 mb-1">Location</p>
                <p className="font-semibold text-concrete-800">{project.location}</p>
              </div>

              {project.client && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <User className="w-8 h-8 text-steel-500 mb-2" />
                  <p className="text-sm text-concrete-600 mb-1">Client</p>
                  <p className="font-semibold text-concrete-800">{project.client}</p>
                </div>
              )}

              {project.area && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <Ruler className="w-8 h-8 text-steel-500 mb-2" />
                  <p className="text-sm text-concrete-600 mb-1">Area</p>
                  <p className="font-semibold text-concrete-800">{project.area.toLocaleString()} m²</p>
                </div>
              )}

              {project.duration && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <Calendar className="w-8 h-8 text-steel-500 mb-2" />
                  <p className="text-sm text-concrete-600 mb-1">Duration</p>
                  <p className="font-semibold text-concrete-800">{project.duration}</p>
                </div>
              )}
            </motion.div>

            {/* Context Section */}
            {project.context && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-lg shadow-md p-8"
              >
                <h2 className="text-2xl font-bold text-concrete-800 mb-4">Context</h2>
                <p className="text-concrete-700 leading-relaxed whitespace-pre-line">
                  {project.context}
                </p>
              </motion.div>
            )}

            {/* Design Process */}
            {project.designProcess && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-lg shadow-md p-8"
              >
                <h2 className="text-2xl font-bold text-concrete-800 mb-4">Design Process</h2>
                <p className="text-concrete-700 leading-relaxed whitespace-pre-line">
                  {project.designProcess}
                </p>
              </motion.div>
            )}

            {/* Impact */}
            {project.impact && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-lg shadow-md p-8"
              >
                <h2 className="text-2xl font-bold text-concrete-800 mb-4">Impact</h2>
                <p className="text-concrete-700 leading-relaxed whitespace-pre-line">
                  {project.impact}
                </p>
              </motion.div>
            )}

            {/* Photo Gallery */}
            {photos.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <h2 className="text-2xl font-bold text-concrete-800 mb-6">Project Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {photos.map((photo, index) => (
                    <motion.div
                      key={photo.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 * index }}
                      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                    >
                      <div className="relative h-64 bg-concrete-200">
                        {photo.imageUrl ? (
                          <img
                            src={photo.imageUrl}
                            alt={photo.description || photo.filename}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ImageIcon className="w-16 h-16 text-concrete-400" />
                          </div>
                        )}
                      </div>
                      {photo.description && (
                        <div className="p-4">
                          <p className="text-sm text-concrete-600">{photo.description}</p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="sticky top-24 space-y-6"
            >
              {/* Status */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-concrete-800 mb-4">Status</h3>
                <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                  project.status === 'Completed' ? 'bg-green-100 text-green-800' :
                  project.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {project.status}
                </span>
              </div>

              {/* Features */}
              {project.features && project.features.length > 0 && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-semibold text-concrete-800 mb-4">Key Features</h3>
                  <ul className="space-y-2">
                    {project.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-steel-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-concrete-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Related Projects Button */}
              <button
                onClick={() => router.push(`/projects?category=${project.category}`)}
                className="w-full px-6 py-3 bg-steel-500 text-white rounded-md hover:bg-steel-600 transition-colors"
              >
                View Similar Projects
              </button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

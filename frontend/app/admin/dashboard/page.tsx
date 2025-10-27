'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Building2, FolderOpen, Image, LogOut, Plus, User } from 'lucide-react';
import { projectAPI, photoAPI } from '@/lib/api';

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalPhotos: 0,
  });

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/admin/login');
      return;
    }

    setUser(JSON.parse(userData));

    // Fetch stats
    fetchStats();
  }, [router]);

  const fetchStats = async () => {
    try {
      const [projectsRes, photosRes] = await Promise.all([
        projectAPI.getAll(),
        photoAPI.getAll(),
      ]);

      setStats({
        totalProjects: projectsRes.data.length,
        totalPhotos: photosRes.data.length,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/');
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-steel-500 mx-auto"></div>
          <p className="mt-4 text-concrete-600">Loading...</p>
        </div>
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
          className="bg-white rounded-lg shadow-md p-6 mb-8"
        >
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-concrete-800">
                Welcome, {user.username}!
              </h1>
              <p className="text-concrete-600 mt-2">
                Manage your architecture portfolio
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-lg shadow-md p-6"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-steel-100 rounded-lg">
                <Building2 className="w-8 h-8 text-steel-600" />
              </div>
              <div>
                <p className="text-concrete-600 text-sm">Total Projects</p>
                <p className="text-3xl font-bold text-concrete-800">
                  {stats.totalProjects}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-lg shadow-md p-6"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-beige-100 rounded-lg">
                <Image className="w-8 h-8 text-steel-600" />
              </div>
              <div>
                <p className="text-concrete-600 text-sm">Total Photos</p>
                <p className="text-3xl font-bold text-concrete-800">
                  {stats.totalPhotos}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-lg shadow-md p-6"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <User className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <p className="text-concrete-600 text-sm">Admin Role</p>
                <p className="text-xl font-bold text-concrete-800">
                  {user.role}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h2 className="text-2xl font-bold text-concrete-800 mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => router.push('/admin/projects/new')}
              className="flex items-center gap-3 p-4 border-2 border-concrete-200 rounded-lg hover:border-steel-500 hover:bg-steel-50 transition-all group"
            >
              <div className="p-2 bg-steel-100 rounded-lg group-hover:bg-steel-500 transition-colors">
                <Plus className="w-6 h-6 text-steel-600 group-hover:text-white" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-concrete-800">Create New Project</p>
                <p className="text-sm text-concrete-600">Add a new architecture project</p>
              </div>
            </button>

            <button
              onClick={() => router.push('/admin/projects')}
              className="flex items-center gap-3 p-4 border-2 border-concrete-200 rounded-lg hover:border-steel-500 hover:bg-steel-50 transition-all group"
            >
              <div className="p-2 bg-beige-100 rounded-lg group-hover:bg-steel-500 transition-colors">
                <FolderOpen className="w-6 h-6 text-steel-600 group-hover:text-white" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-concrete-800">Manage Projects</p>
                <p className="text-sm text-concrete-600">View and edit existing projects</p>
              </div>
            </button>

            <button
              onClick={() => router.push('/admin/photos')}
              className="flex items-center gap-3 p-4 border-2 border-concrete-200 rounded-lg hover:border-steel-500 hover:bg-steel-50 transition-all group"
            >
              <div className="p-2 bg-purple-100 rounded-lg group-hover:bg-steel-500 transition-colors">
                <Image className="w-6 h-6 text-steel-600 group-hover:text-white" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-concrete-800">Manage Photos</p>
                <p className="text-sm text-concrete-600">Upload and organize photos</p>
              </div>
            </button>

            <button
              onClick={() => router.push('/projects')}
              className="flex items-center gap-3 p-4 border-2 border-concrete-200 rounded-lg hover:border-steel-500 hover:bg-steel-50 transition-all group"
            >
              <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-steel-500 transition-colors">
                <Building2 className="w-6 h-6 text-steel-600 group-hover:text-white" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-concrete-800">View Public Site</p>
                <p className="text-sm text-concrete-600">See your portfolio as visitors do</p>
              </div>
            </button>
          </div>
        </motion.div>

        {/* User Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-lg shadow-md p-6 mt-8"
        >
          <h2 className="text-xl font-bold text-concrete-800 mb-4">
            Account Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-concrete-600">Username</p>
              <p className="font-semibold text-concrete-800">{user.username}</p>
            </div>
            <div>
              <p className="text-sm text-concrete-600">Email</p>
              <p className="font-semibold text-concrete-800">{user.email}</p>
            </div>
            <div>
              <p className="text-sm text-concrete-600">Role</p>
              <p className="font-semibold text-concrete-800">{user.role}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

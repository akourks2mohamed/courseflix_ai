import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase/config';

interface Ad {
  id?: string;
  title: string;
  code: string;
  position: 'header' | 'hero' | 'courses' | 'footer' | 'sidebar';
  isActive: boolean;
  createdAt?: any;
}

const AdManagement: React.FC = () => {
  const [ads, setAds] = useState<Ad[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAd, setEditingAd] = useState<Ad | null>(null);
  const [formData, setFormData] = useState<Ad>({
    title: '',
    code: '',
    position: 'header',
    isActive: true
  });

  useEffect(() => {
    fetchAds();
  }, []);

  const fetchAds = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'advertisements'));
      const adsData: Ad[] = [];
      querySnapshot.forEach((doc) => {
        adsData.push({ id: doc.id, ...doc.data() } as Ad);
      });
      setAds(adsData);
    } catch (error) {
      console.error('Error fetching ads:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingAd) {
        await updateDoc(doc(db, 'advertisements', editingAd.id!), formData);
      } else {
        await addDoc(collection(db, 'advertisements'), {
          ...formData,
          createdAt: new Date()
        });
      }
      
      setIsModalOpen(false);
      setEditingAd(null);
      setFormData({ title: '', code: '', position: 'header', isActive: true });
      fetchAds();
    } catch (error) {
      console.error('Error saving ad:', error);
    }
  };

  const handleEdit = (ad: Ad) => {
    setEditingAd(ad);
    setFormData(ad);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this ad?')) {
      try {
        await deleteDoc(doc(db, 'advertisements', id));
        fetchAds();
      } catch (error) {
        console.error('Error deleting ad:', error);
      }
    }
  };

  const toggleAdStatus = async (ad: Ad) => {
    try {
      await updateDoc(doc(db, 'advertisements', ad.id!), {
        isActive: !ad.isActive
      });
      fetchAds();
    } catch (error) {
      console.error('Error updating ad status:', error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-white">Advertisement Management</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-electric-blue-500 hover:bg-electric-blue-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add New Ad</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {ads.map((ad) => (
          <motion.div
            key={ad.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 rounded-xl p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">{ad.title}</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  ad.position === 'header' ? 'bg-blue-500/20 text-blue-400' :
                  ad.position === 'hero' ? 'bg-purple-500/20 text-purple-400' :
                  ad.position === 'courses' ? 'bg-green-500/20 text-green-400' :
                  ad.position === 'footer' ? 'bg-orange-500/20 text-orange-400' :
                  'bg-pink-500/20 text-pink-400'
                }`}>
                  {ad.position.charAt(0).toUpperCase() + ad.position.slice(1)}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleAdStatus(ad)}
                  className={`p-2 rounded-lg ${
                    ad.isActive ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                  }`}
                >
                  {ad.isActive ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                </button>
                <button
                  onClick={() => handleEdit(ad)}
                  className="p-2 bg-electric-blue-500/20 text-electric-blue-400 rounded-lg hover:bg-electric-blue-500/30"
                >
                  <Edit className="h-5 w-5" />
                </button>
                <button
                  onClick={() => handleDelete(ad.id!)}
                  className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="bg-gray-700 rounded-lg p-4">
              <pre className="text-gray-300 text-sm whitespace-pre-wrap overflow-x-auto">
                {ad.code}
              </pre>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gray-800 rounded-xl p-8 max-w-2xl w-full mx-4"
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              {editingAd ? 'Edit Advertisement' : 'Add New Advertisement'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-electric-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Position
                </label>
                <select
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value as Ad['position'] })}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-electric-blue-500"
                >
                  <option value="header">Header</option>
                  <option value="hero">Hero Section</option>
                  <option value="courses">Courses Section</option>
                  <option value="sidebar">Sidebar</option>
                  <option value="footer">Footer</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Ad Code
                </label>
                <textarea
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  required
                  rows={8}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-electric-blue-500"
                  placeholder="Paste your ad code here..."
                />
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="w-4 h-4 text-electric-blue-500 rounded focus:ring-electric-blue-500"
                />
                <label htmlFor="isActive" className="text-gray-300">
                  Active
                </label>
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    setEditingAd(null);
                    setFormData({ title: '', code: '', position: 'header', isActive: true });
                  }}
                  className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-electric-blue-500 text-white rounded-lg hover:bg-electric-blue-600"
                >
                  {editingAd ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdManagement;

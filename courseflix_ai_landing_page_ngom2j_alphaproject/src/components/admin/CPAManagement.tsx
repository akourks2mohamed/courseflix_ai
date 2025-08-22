import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, ExternalLink, Eye, EyeOff } from 'lucide-react';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase/config';

interface CPALink {
  id?: string;
  title: string;
  url: string;
  description: string;
  category: string;
  isActive: boolean;
  clicks: number;
  createdAt?: any;
}

const CPAManagement: React.FC = () => {
  const [cpaLinks, setCpaLinks] = useState<CPALink[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLink, setEditingLink] = useState<CPALink | null>(null);
  const [formData, setFormData] = useState<CPALink>({
    title: '',
    url: '',
    description: '',
    category: '',
    isActive: true,
    clicks: 0
  });

  useEffect(() => {
    fetchCPALinks();
  }, []);

  const fetchCPALinks = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'cpaLinks'));
      const linksData: CPALink[] = [];
      querySnapshot.forEach((doc) => {
        linksData.push({ id: doc.id, ...doc.data() } as CPALink);
      });
      setCpaLinks(linksData);
    } catch (error) {
      console.error('Error fetching CPA links:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingLink) {
        await updateDoc(doc(db, 'cpaLinks', editingLink.id!), formData);
      } else {
        await addDoc(collection(db, 'cpaLinks'), {
          ...formData,
          createdAt: new Date()
        });
      }
      
      setIsModalOpen(false);
      setEditingLink(null);
      setFormData({ title: '', url: '', description: '', category: '', isActive: true, clicks: 0 });
      fetchCPALinks();
    } catch (error) {
      console.error('Error saving CPA link:', error);
    }
  };

  const handleEdit = (link: CPALink) => {
    setEditingLink(link);
    setFormData(link);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this CPA link?')) {
      try {
        await deleteDoc(doc(db, 'cpaLinks', id));
        fetchCPALinks();
      } catch (error) {
        console.error('Error deleting CPA link:', error);
      }
    }
  };

  const toggleLinkStatus = async (link: CPALink) => {
    try {
      await updateDoc(doc(db, 'cpaLinks', link.id!), {
        isActive: !link.isActive
      });
      fetchCPALinks();
    } catch (error) {
      console.error('Error updating link status:', error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-white">CPA Link Management</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-electric-blue-500 hover:bg-electric-blue-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add New CPA Link</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cpaLinks.map((link) => (
          <motion.div
            key={link.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 rounded-xl p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-white">{link.title}</h3>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleLinkStatus(link)}
                  className={`p-2 rounded-lg ${
                    link.isActive ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                  }`}
                >
                  {link.isActive ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => handleEdit(link)}
                  className="p-2 bg-electric-blue-500/20 text-electric-blue-400 rounded-lg hover:bg-electric-blue-500/30"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(link.id!)}
                  className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <p className="text-gray-300 mb-4">{link.description}</p>
            
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 bg-electric-blue-500/20 text-electric-blue-400 rounded-full text-sm">
                {link.category}
              </span>
              <span className="text-gray-400 text-sm">
                {link.clicks} clicks
              </span>
            </div>
            
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-electric-blue-400 hover:text-electric-blue-300"
            >
              <ExternalLink className="h-4 w-4" />
              <span>View Link</span>
            </a>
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
              {editingLink ? 'Edit CPA Link' : 'Add New CPA Link'}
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
                  URL
                </label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-electric-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Category
                </label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-electric-blue-500"
                  placeholder="e.g., Education, Software, Tools"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-electric-blue-500"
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
                    setEditingLink(null);
                    setFormData({ title: '', url: '', description: '', category: '', isActive: true, clicks: 0 });
                  }}
                  className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-electric-blue-500 text-white rounded-lg hover:bg-electric-blue-600"
                >
                  {editingLink ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default CPAManagement;

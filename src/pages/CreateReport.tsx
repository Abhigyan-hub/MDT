import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Save, ArrowLeft, FileText, User, Calendar, MapPin } from 'lucide-react';

const CreateReport: React.FC = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().split(' ')[0].substring(0, 5),
    persons: '',
    vehicles: '',
    evidence: '',
    status: 'open' as 'open' | 'closed' | 'pending'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // In a real app, this would save to the backend
      console.log('Report data:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      alert('Report created successfully!');
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to create report. Please try again.');
      console.error('Report creation error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy">
      {/* Header */}
      <div className="bg-navy-dark border-b border-gray-700">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </button>
            <h1 className="text-xl font-bold text-white">Create Incident Report</h1>
          </div>
          <div className="text-sm text-gray-300">
            {user?.department} - {user?.rank} {user?.username}
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-navy-light rounded-lg border border-gray-700 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <FileText className="h-6 w-6 text-gold" />
              <h2 className="text-xl font-bold text-white">Incident Report Form</h2>
            </div>

            {error && (
              <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Report Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
                    placeholder="Brief description of incident"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => handleInputChange('status', e.target.value)}
                    className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    <option value="open">Open</option>
                    <option value="pending">Pending</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>

              {/* Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Calendar className="h-4 w-4 inline mr-2" />
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Time *
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => handleInputChange('time', e.target.value)}
                    className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <MapPin className="h-4 w-4 inline mr-2" />
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
                    placeholder="Incident location"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Incident Description *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="Detailed description of what happened..."
                />
              </div>

              {/* Persons and Vehicles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <User className="h-4 w-4 inline mr-2" />
                    Persons Involved
                  </label>
                  <textarea
                    rows={3}
                    value={formData.persons}
                    onChange={(e) => handleInputChange('persons', e.target.value)}
                    className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
                    placeholder="Names and details of persons involved..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Vehicles Involved
                  </label>
                  <textarea
                    rows={3}
                    value={formData.vehicles}
                    onChange={(e) => handleInputChange('vehicles', e.target.value)}
                    className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
                    placeholder="Vehicle details, license plates..."
                  />
                </div>
              </div>

              {/* Evidence */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Evidence & Additional Notes
                </label>
                <textarea
                  rows={3}
                  value={formData.evidence}
                  onChange={(e) => handleInputChange('evidence', e.target.value)}
                  className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="Evidence collected, witness statements, etc..."
                />
              </div>

              {/* Submit Button */}
              <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-700">
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center space-x-2 px-6 py-2 bg-gold text-navy rounded-lg hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="h-4 w-4" />
                  <span>{loading ? 'Creating...' : 'Create Report'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-navy-dark border-t border-gray-700 px-6 py-3 mt-8">
        <p className="text-center text-sm text-gray-400">Obey & Survive</p>
      </div>
    </div>
  );
};

export default CreateReport;


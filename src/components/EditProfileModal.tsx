import React, { useState, useEffect } from 'react';
import { X, Save, Plus, Trash2, AlertTriangle } from 'lucide-react';
import { Person, BOLO, CreateBOLORequest, UpdatePersonRequest } from '../types';
import { apiService } from '../services/api';

interface EditProfileModalProps {
  person: Person;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedPerson: Person) => void;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({
  person,
  isOpen,
  onClose,
  onSave
}) => {
  const [formData, setFormData] = useState({
    name: person.name,
    dateOfBirth: person.dateOfBirth,
    notes: person.notes,
    licenses: person.licenses,
    convictions: person.convictions
  });
  
  const [bolos, setBolos] = useState<BOLO[]>([]);
  const [newBolo, setNewBolo] = useState({
    description: '',
    reason: '',
    priority: 'medium' as 'low' | 'medium' | 'high' | 'critical',
    issuedBy: ''
  });
  const [showNewBoloForm, setShowNewBoloForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      loadBOLOs();
      setFormData({
        name: person.name,
        dateOfBirth: person.dateOfBirth,
        notes: person.notes,
        licenses: person.licenses,
        convictions: person.convictions
      });
      setImagePreview(person.profilePicture || null);
    }
  }, [isOpen, person.id, person.name, person.dateOfBirth, person.notes, person.licenses, person.convictions, person.profilePicture]);

  const loadBOLOs = async () => {
    try {
      const response = await apiService.getBOLOsForPerson(person.id);
      setBolos(response.data);
    } catch (err) {
      console.error('Failed to load BOLOs:', err);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayInputChange = (field: 'licenses' | 'convictions', value: string) => {
    const items = value.split(',').map(item => item.trim()).filter(item => item);
    setFormData(prev => ({
      ...prev,
      [field]: items
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    setError('');

    try {
      let profilePicture = person.profilePicture;
      
      // If a new image was uploaded, convert to base64
      if (imageFile) {
        const reader = new FileReader();
        reader.onload = (e) => {
          profilePicture = e.target?.result as string;
        };
        reader.readAsDataURL(imageFile);
        // Wait for the reader to complete
        await new Promise(resolve => {
          reader.onloadend = resolve;
        });
      }

      const updates: UpdatePersonRequest = {
        name: formData.name,
        dateOfBirth: formData.dateOfBirth,
        notes: formData.notes,
        licenses: formData.licenses,
        convictions: formData.convictions,
        profilePicture: profilePicture
      };

      const response = await apiService.updatePerson(person.id, updates);
      onSave(response.data);
      onClose();
    } catch (err) {
      setError('Failed to update profile. Please try again.');
      console.error('Update error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBOLO = async () => {
    if (!newBolo.description || !newBolo.reason || !newBolo.issuedBy) {
      setError('Please fill in all BOLO fields');
      return;
    }

    try {
      const boloData: CreateBOLORequest = {
        personId: person.id,
        description: newBolo.description,
        reason: newBolo.reason,
        priority: newBolo.priority,
        issuedBy: newBolo.issuedBy
      };

      await apiService.createBOLO(boloData);
      await loadBOLOs();
      setNewBolo({ description: '', reason: '', priority: 'medium', issuedBy: '' });
      setShowNewBoloForm(false);
      setError('');
    } catch (err) {
      setError('Failed to create BOLO. Please try again.');
      console.error('BOLO creation error:', err);
    }
  };

  const handleToggleBOLO = async (boloId: string) => {
    try {
      await apiService.toggleBOLOActive(boloId);
      await loadBOLOs();
    } catch (err) {
      setError('Failed to toggle BOLO status.');
      console.error('BOLO toggle error:', err);
    }
  };

  const handleDeleteBOLO = async (boloId: string) => {
    if (!window.confirm('Are you sure you want to delete this BOLO?')) return;

    try {
      await apiService.deleteBOLO(boloId);
      await loadBOLOs();
    } catch (err) {
      setError('Failed to delete BOLO.');
      console.error('BOLO deletion error:', err);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-400 bg-red-900/30';
      case 'high': return 'text-orange-400 bg-orange-900/30';
      case 'medium': return 'text-yellow-400 bg-yellow-900/30';
      case 'low': return 'text-green-400 bg-green-900/30';
      default: return 'text-gray-400 bg-gray-900/30';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-navy-light rounded-lg border border-gray-700 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-xl font-bold text-white">Edit Profile - {person.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {error && (
            <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Profile Picture Upload */}
          <div className="flex items-center space-x-6">
            <div className="flex-shrink-0">
              <img
                src={imagePreview || person.profilePicture || 'https://via.placeholder.com/100x100/FFD700/001233?text=IMG'}
                alt="Profile"
                className="w-24 h-24 rounded-lg object-cover border-2 border-gold"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Profile Picture
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-gold file:text-navy hover:file:bg-yellow-400"
              />
              <p className="text-xs text-gray-400 mt-1">Upload a new profile picture (JPG, PNG, GIF)</p>
            </div>
          </div>

          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Date of Birth
              </label>
              <input
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Licenses (comma-separated)
              </label>
              <input
                type="text"
                value={formData.licenses.join(', ')}
                onChange={(e) => handleArrayInputChange('licenses', e.target.value)}
                className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
                placeholder="Driver License, Concealed Carry Permit"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Convictions (comma-separated)
              </label>
              <input
                type="text"
                value={formData.convictions.join(', ')}
                onChange={(e) => handleArrayInputChange('convictions', e.target.value)}
                className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
                placeholder="Theft (2019), Assault (2021)"
              />
            </div>
          </div>

          {/* BOLO Management */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white flex items-center">
                <AlertTriangle className="h-5 w-5 text-red-400 mr-2" />
                BOLOs (Be On The Lookout)
              </h3>
              <button
                onClick={() => setShowNewBoloForm(!showNewBoloForm)}
                className="flex items-center space-x-1 px-3 py-2 bg-gold text-navy rounded-lg hover:bg-yellow-400 transition-colors text-sm font-medium"
              >
                <Plus className="h-4 w-4" />
                <span>Add BOLO</span>
              </button>
            </div>

            {/* New BOLO Form */}
            {showNewBoloForm && (
              <div className="bg-navy border border-gray-600 rounded-lg p-4 mb-4">
                <h4 className="text-white font-medium mb-3">Create New BOLO</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      Description
                    </label>
                    <input
                      type="text"
                      value={newBolo.description}
                      onChange={(e) => setNewBolo(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full px-3 py-2 bg-navy-light border border-gray-600 rounded text-white focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                      placeholder="Brief description of the alert"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      Reason
                    </label>
                    <input
                      type="text"
                      value={newBolo.reason}
                      onChange={(e) => setNewBolo(prev => ({ ...prev, reason: e.target.value }))}
                      className="w-full px-3 py-2 bg-navy-light border border-gray-600 rounded text-white focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                      placeholder="Reason for the BOLO"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      Priority
                    </label>
                    <select
                      value={newBolo.priority}
                      onChange={(e) => setNewBolo(prev => ({ ...prev, priority: e.target.value as any }))}
                      className="w-full px-3 py-2 bg-navy-light border border-gray-600 rounded text-white focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="critical">Critical</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      Issued By
                    </label>
                    <input
                      type="text"
                      value={newBolo.issuedBy}
                      onChange={(e) => setNewBolo(prev => ({ ...prev, issuedBy: e.target.value }))}
                      className="w-full px-3 py-2 bg-navy-light border border-gray-600 rounded text-white focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                      placeholder="Officer name"
                    />
                  </div>
                </div>
                <div className="flex space-x-2 mt-3">
                  <button
                    onClick={handleCreateBOLO}
                    className="px-4 py-2 bg-gold text-navy rounded hover:bg-yellow-400 transition-colors text-sm font-medium"
                  >
                    Create BOLO
                  </button>
                  <button
                    onClick={() => setShowNewBoloForm(false)}
                    className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-500 transition-colors text-sm font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Existing BOLOs */}
            <div className="space-y-3">
              {bolos.map((bolo) => (
                <div key={bolo.id} className="bg-navy border border-gray-600 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(bolo.priority)}`}>
                        {bolo.priority.toUpperCase()}
                      </span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${bolo.isActive ? 'bg-green-900/30 text-green-400' : 'bg-gray-900/30 text-gray-400'}`}>
                        {bolo.isActive ? 'ACTIVE' : 'INACTIVE'}
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleToggleBOLO(bolo.id)}
                        className={`px-2 py-1 rounded text-xs font-medium ${bolo.isActive ? 'bg-orange-900/30 text-orange-400' : 'bg-green-900/30 text-green-400'}`}
                      >
                        {bolo.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        onClick={() => handleDeleteBOLO(bolo.id)}
                        className="px-2 py-1 bg-red-900/30 text-red-400 rounded text-xs font-medium hover:bg-red-900/50"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <p className="text-white text-sm font-medium mb-1">{bolo.description}</p>
                  <p className="text-gray-300 text-xs mb-1">Reason: {bolo.reason}</p>
                  <p className="text-gray-300 text-xs">Issued by: {bolo.issuedBy} on {new Date(bolo.issuedDate).toLocaleDateString()}</p>
                </div>
              ))}
              {bolos.length === 0 && (
                <p className="text-gray-400 text-center py-4">No BOLOs found for this person.</p>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-700">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="flex items-center space-x-2 px-4 py-2 bg-gold text-navy rounded-lg hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="h-4 w-4" />
            <span>{loading ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;

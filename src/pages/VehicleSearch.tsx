import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Search, ArrowLeft, Car, Upload, Save, AlertTriangle, Shield } from 'lucide-react';

interface VehicleRecord {
  id: string;
  plate: string;
  make: string;
  model: string;
  year: number;
  color: string;
  owner: string;
  status: 'normal' | 'impounded' | 'seized';
  notes: string;
  image?: string;
  lastUpdated: string;
}

const VehicleSearch: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<VehicleRecord[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleRecord | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({
    notes: '',
    status: 'normal' as 'normal' | 'impounded' | 'seized',
    image: null as File | null
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  // Mock vehicle data
  const mockVehicles: VehicleRecord[] = [
    {
      id: '1',
      plate: 'ABC-123',
      make: 'Toyota',
      model: 'Camry',
      year: 2020,
      color: 'Silver',
      owner: 'Rahul Yadav',
      status: 'normal',
      notes: 'Clean record',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      plate: 'XYZ-789',
      make: 'Honda',
      model: 'Civic',
      year: 2019,
      color: 'Blue',
      owner: 'Bhawarsingh Shekhawat',
      status: 'impounded',
      notes: 'Impounded for traffic violations',
      lastUpdated: '2024-01-10'
    },
    {
      id: '3',
      plate: 'DEF-456',
      make: 'Ford',
      model: 'Mustang',
      year: 2021,
      color: 'Red',
      owner: 'Doll Pandey',
      status: 'seized',
      notes: 'Seized as evidence in criminal case',
      lastUpdated: '2024-01-05'
    }
  ];

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    
    // Simulate API call
    setTimeout(() => {
      const filtered = mockVehicles.filter(vehicle => 
        vehicle.plate.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vehicle.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vehicle.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vehicle.model.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
      setIsSearching(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleEditVehicle = (vehicle: VehicleRecord) => {
    setSelectedVehicle(vehicle);
    setEditForm({
      notes: vehicle.notes,
      status: vehicle.status,
      image: null
    });
    setImagePreview(vehicle.image || null);
    setShowEditModal(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setEditForm(prev => ({ ...prev, image: file }));
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveVehicle = () => {
    if (!selectedVehicle) return;

    // Update the vehicle record
    const updatedVehicle = {
      ...selectedVehicle,
      notes: editForm.notes,
      status: editForm.status,
      image: imagePreview || selectedVehicle.image,
      lastUpdated: new Date().toISOString().split('T')[0]
    };

    // Update search results
    setSearchResults(prev => 
      prev.map(v => v.id === selectedVehicle.id ? updatedVehicle : v)
    );

    setShowEditModal(false);
    setSelectedVehicle(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'impounded': return 'text-orange-400 bg-orange-900/30';
      case 'seized': return 'text-red-400 bg-red-900/30';
      default: return 'text-green-400 bg-green-900/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'impounded': return <AlertTriangle className="h-4 w-4" />;
      case 'seized': return <Shield className="h-4 w-4" />;
      default: return <Car className="h-4 w-4" />;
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
            <h1 className="text-xl font-bold text-white">Vehicle Search</h1>
          </div>
          <div className="text-sm text-gray-300">
            {user?.department} - {user?.rank} {user?.username}
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          {/* Search Section */}
          <div className="bg-navy-light p-6 rounded-lg border border-gray-700 mb-6">
            <h2 className="text-lg font-semibold text-white mb-4">Search Vehicles</h2>
            <div className="flex space-x-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Enter license plate, owner name, or vehicle details..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full px-4 py-3 bg-navy border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                />
              </div>
              <button
                onClick={handleSearch}
                disabled={isSearching || !searchQuery.trim()}
                className="px-6 py-3 bg-gold text-navy font-medium rounded-lg hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-gold disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
              >
                <Search className="h-4 w-4" />
                <span>{isSearching ? 'Searching...' : 'Search'}</span>
              </button>
            </div>
          </div>

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Search Results ({searchResults.length})</h3>
              {searchResults.map((vehicle) => (
                <div key={vehicle.id} className="bg-navy-light rounded-lg border border-gray-700 p-6">
                  <div className="flex items-start space-x-6">
                    {/* Vehicle Image */}
                    <div className="flex-shrink-0">
                      <img
                        src={vehicle.image || 'https://via.placeholder.com/150x100/FFD700/001233?text=VEHICLE'}
                        alt="Vehicle"
                        className="w-32 h-20 rounded-lg object-cover border-2 border-gold"
                      />
                    </div>

                    {/* Vehicle Details */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-xl font-bold text-white">{vehicle.plate}</h4>
                        <div className="flex items-center space-x-2">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(vehicle.status)}`}>
                            {getStatusIcon(vehicle.status)}
                            <span>{vehicle.status.toUpperCase()}</span>
                          </span>
                          <button
                            onClick={() => handleEditVehicle(vehicle)}
                            className="px-3 py-2 bg-gold text-navy rounded-lg hover:bg-yellow-400 transition-colors text-sm font-medium"
                          >
                            Edit Vehicle
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm font-medium text-gray-300 mb-1">Vehicle Details</div>
                          <p className="text-white">{vehicle.year} {vehicle.make} {vehicle.model}</p>
                          <p className="text-gray-300 text-sm">Color: {vehicle.color}</p>
                        </div>

                        <div>
                          <div className="text-sm font-medium text-gray-300 mb-1">Owner</div>
                          <p className="text-white">{vehicle.owner}</p>
                          <p className="text-gray-300 text-sm">Last Updated: {vehicle.lastUpdated}</p>
                        </div>
                      </div>

                      {vehicle.notes && (
                        <div className="mt-4">
                          <div className="text-sm font-medium text-gray-300 mb-1">Notes</div>
                          <p className="text-white text-sm">{vehicle.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* No Results */}
          {searchQuery && searchResults.length === 0 && !isSearching && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Car className="h-12 w-12 mx-auto mb-4" />
                <p className="text-lg">No vehicles found for "{searchQuery}"</p>
                <p className="text-sm">Try a different search term</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Edit Vehicle Modal */}
      {showEditModal && selectedVehicle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-navy-light rounded-lg border border-gray-700 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-700">
              <h2 className="text-xl font-bold text-white">Edit Vehicle - {selectedVehicle.plate}</h2>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Vehicle Image Upload */}
              <div className="flex items-center space-x-6">
                <div className="flex-shrink-0">
                  <img
                    src={imagePreview || selectedVehicle.image || 'https://via.placeholder.com/100x100/FFD700/001233?text=IMG'}
                    alt="Vehicle"
                    className="w-24 h-16 rounded-lg object-cover border-2 border-gold"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Vehicle Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-gold file:text-navy hover:file:bg-yellow-400"
                  />
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Vehicle Status
                </label>
                <select
                  value={editForm.status}
                  onChange={(e) => setEditForm(prev => ({ ...prev, status: e.target.value as any }))}
                  className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
                >
                  <option value="normal">Normal</option>
                  <option value="impounded">Impounded</option>
                  <option value="seized">Seized</option>
                </select>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Notes
                </label>
                <textarea
                  rows={4}
                  value={editForm.notes}
                  onChange={(e) => setEditForm(prev => ({ ...prev, notes: e.target.value }))}
                  className="w-full px-3 py-2 bg-navy border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="Add notes about this vehicle..."
                />
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-700">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveVehicle}
                className="flex items-center space-x-2 px-4 py-2 bg-gold text-navy rounded-lg hover:bg-yellow-400 transition-colors"
              >
                <Save className="h-4 w-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="bg-navy-dark border-t border-gray-700 px-6 py-3 mt-8">
        <p className="text-center text-sm text-gray-400">Obey & Survive</p>
      </div>
    </div>
  );
};

export default VehicleSearch;


import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Search, Edit, ArrowLeft, User, Calendar, Shield, AlertTriangle, AlertCircle } from 'lucide-react';
import { Person, BOLO } from '../types';
import { apiService } from '../services/api';
import EditProfileModal from '../components/EditProfileModal';

const SearchPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Person[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [bolos, setBolos] = useState<BOLO[]>([]);
  const [apiError, setApiError] = useState('');
  const [editingPerson, setEditingPerson] = useState<Person | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    setApiError('');
    
    try {
      const response = await apiService.searchPersons(searchQuery);
      setSearchResults(response.data);
    } catch (err) {
      setApiError('Failed to search persons. Please try again.');
      console.error('Search error:', err);
    } finally {
      setIsSearching(false);
    }
  };

  const loadBOLOs = async () => {
    try {
      const response = await apiService.getBOLOs();
      setBolos(response.data);
    } catch (err) {
      console.error('Failed to load BOLOs:', err);
    }
  };

  useEffect(() => {
    loadBOLOs();
  }, []);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getBOLOsForPerson = (personId: string) => {
    return bolos.filter(bolo => bolo.personId === personId && bolo.isActive);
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

  const handleEditProfile = (person: Person) => {
    setEditingPerson(person);
    setIsEditModalOpen(true);
  };

  const handleSaveProfile = (updatedPerson: Person) => {
    // Update the search results with the edited person
    setSearchResults(prev => 
      prev.map(p => p.id === updatedPerson.id ? updatedPerson : p)
    );
    // Reload BOLOs to get updated data
    loadBOLOs();
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setEditingPerson(null);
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
            <h1 className="text-xl font-bold text-white">Person Search</h1>
          </div>
          <div className="text-sm text-gray-300">
            {user?.department} - {user?.rank} {user?.username}
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Search Section */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-navy-light p-6 rounded-lg border border-gray-700 mb-6">
            <h2 className="text-lg font-semibold text-white mb-4">Search Records</h2>
            <div className="flex space-x-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Enter name or record number..."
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

          {/* Error Display */}
          {apiError && (
            <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg mb-6">
              {apiError}
            </div>
          )}

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Search Results ({searchResults.length})</h3>
              {searchResults.map((person) => {
                const personBOLOs = getBOLOsForPerson(person.id);
                return (
                <div key={person.id} className="bg-navy-light rounded-lg border border-gray-700 p-6">
                  <div className="flex items-start space-x-6">
                    {/* Profile Picture */}
                    <div className="flex-shrink-0">
                      <img
                        src={person.profilePicture}
                        alt={person.name}
                        className="w-20 h-20 rounded-lg object-cover border-2 border-gold"
                      />
                    </div>

                    {/* Person Details */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-xl font-bold text-white">{person.name}</h4>
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => handleEditProfile(person)}
                            className="flex items-center space-x-1 px-3 py-2 bg-gold text-navy rounded-lg hover:bg-yellow-400 transition-colors text-sm font-medium"
                          >
                            <Edit className="h-4 w-4" />
                            <span>Edit Profile</span>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <Calendar className="h-4 w-4 text-gold" />
                            <span className="text-sm font-medium text-gray-300">Date of Birth:</span>
                          </div>
                          <p className="text-white ml-6">{formatDate(person.dateOfBirth)}</p>
                        </div>

                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <Shield className="h-4 w-4 text-gold" />
                            <span className="text-sm font-medium text-gray-300">Licenses:</span>
                          </div>
                          <div className="ml-6">
                            {person.licenses.length > 0 ? (
                              <ul className="text-white text-sm space-y-1">
                                {person.licenses.map((license, index) => (
                                  <li key={index} className="flex items-center space-x-1">
                                    <span className="w-2 h-2 bg-gold rounded-full"></span>
                                    <span>{license}</span>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <span className="text-gray-400 text-sm">No licenses</span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="mt-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <AlertTriangle className="h-4 w-4 text-gold" />
                          <span className="text-sm font-medium text-gray-300">Convictions:</span>
                        </div>
                        <div className="ml-6">
                          {person.convictions.length > 0 ? (
                            <ul className="text-white text-sm space-y-1">
                              {person.convictions.map((conviction, index) => (
                                <li key={index} className="flex items-center space-x-1">
                                  <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                  <span>{conviction}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <span className="text-green-400 text-sm">No convictions</span>
                          )}
                        </div>
                      </div>

                      <div className="mt-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <User className="h-4 w-4 text-gold" />
                          <span className="text-sm font-medium text-gray-300">Notes:</span>
                        </div>
                        <p className="text-white ml-6 text-sm">{person.notes}</p>
                      </div>

                      {/* BOLO Information */}
                      {personBOLOs.length > 0 && (
                        <div className="mt-4">
                          <div className="flex items-center space-x-2 mb-2">
                            <AlertCircle className="h-4 w-4 text-red-400" />
                            <span className="text-sm font-medium text-red-400">Active BOLOs:</span>
                          </div>
                          <div className="ml-6 space-y-2">
                            {personBOLOs.map((bolo) => (
                              <div key={bolo.id} className="bg-red-900/20 border border-red-500/50 rounded-lg p-3">
                                <div className="flex items-center justify-between mb-2">
                                  <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(bolo.priority)}`}>
                                    {bolo.priority.toUpperCase()}
                                  </span>
                                  <span className="text-xs text-gray-400">
                                    Issued: {formatDate(bolo.issuedDate)}
                                  </span>
                                </div>
                                <p className="text-red-200 text-sm font-medium mb-1">{bolo.description}</p>
                                <p className="text-red-300 text-xs">Reason: {bolo.reason}</p>
                                <p className="text-red-300 text-xs">Issued by: {bolo.issuedBy}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          )}

          {/* No Results */}
          {searchQuery && searchResults.length === 0 && !isSearching && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-12 w-12 mx-auto mb-4" />
                <p className="text-lg">No results found for "{searchQuery}"</p>
                <p className="text-sm">Try a different search term or check the spelling</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-navy-dark border-t border-gray-700 px-6 py-3 mt-8">
        <p className="text-center text-sm text-gray-400">Obey & Survive</p>
      </div>

      {/* Edit Profile Modal */}
      {editingPerson && (
        <EditProfileModal
          person={editingPerson}
          isOpen={isEditModalOpen}
          onClose={handleCloseEditModal}
          onSave={handleSaveProfile}
        />
      )}
    </div>
  );
};

export default SearchPage;

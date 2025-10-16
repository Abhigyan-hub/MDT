import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Home, 
  Search, 
  Car, 
  FileText, 
  AlertTriangle, 
  FileSearch,
  LogOut,
  User,
  Plus,
  Users,
  Shield,
  CheckCircle
} from 'lucide-react';
import { BOLO } from '../types';
import { apiService } from '../services/api';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [activeBolos, setActiveBolos] = useState<BOLO[]>([]);
  const [statistics, setStatistics] = useState({
    staffCount: 12,
    activeBolos: 0,
    casesSolved: 221
  });
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const loadActiveBolos = async () => {
    try {
      const response = await apiService.getBOLOs();
      const active = response.data.filter(bolo => bolo.isActive);
      setActiveBolos(active);
      setStatistics(prev => ({ ...prev, activeBolos: active.length }));
    } catch (err) {
      console.error('Failed to load BOLOs:', err);
    }
  };

  useEffect(() => {
    if (activeTab === 'home') {
      loadActiveBolos();
    }
  }, [activeTab]);

  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search-persons', label: 'Search Persons', icon: Search },
    { id: 'search-vehicles', label: 'Search Vehicles', icon: Car },
    { id: 'create-report', label: 'Create Report', icon: FileText },
    { id: 'warrants', label: 'Warrants', icon: AlertTriangle },
    { id: 'search-reports', label: 'Search Reports', icon: FileSearch },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-white mb-6">Welcome to MDT</h1>
            
            {/* Quick Actions */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button 
                  onClick={() => setActiveTab('create-report')}
                  className="flex items-center space-x-3 p-4 bg-navy-light rounded-lg border border-gray-700 hover:bg-navy hover:border-gold transition-colors"
                >
                  <FileText className="h-6 w-6 text-gold" />
                  <div className="text-left">
                    <div className="text-white font-medium">New Report</div>
                    <div className="text-gray-400 text-sm">Create incident report</div>
                  </div>
                </button>
                <button 
                  onClick={() => navigate('/search')}
                  className="flex items-center space-x-3 p-4 bg-navy-light rounded-lg border border-gray-700 hover:bg-navy hover:border-gold transition-colors"
                >
                  <Plus className="h-6 w-6 text-gold" />
                  <div className="text-left">
                    <div className="text-white font-medium">Add Citizen</div>
                    <div className="text-gray-400 text-sm">Add new person to database</div>
                  </div>
                </button>
                <button 
                  onClick={() => setActiveTab('warrants')}
                  className="flex items-center space-x-3 p-4 bg-navy-light rounded-lg border border-gray-700 hover:bg-navy hover:border-gold transition-colors"
                >
                  <AlertTriangle className="h-6 w-6 text-gold" />
                  <div className="text-left">
                    <div className="text-white font-medium">Create BOLO</div>
                    <div className="text-gray-400 text-sm">Issue Be On The Lookout</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Statistics */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-white mb-4">Statistics</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-navy-light p-6 rounded-lg border border-gray-700">
                  <div className="flex items-center space-x-3">
                    <Users className="h-8 w-8 text-blue-400" />
                    <div>
                      <div className="text-2xl font-bold text-white">{statistics.staffCount}</div>
                      <div className="text-gray-400 text-sm">Active Staff</div>
                    </div>
                  </div>
                </div>
                <div className="bg-navy-light p-6 rounded-lg border border-gray-700">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="h-8 w-8 text-red-400" />
                    <div>
                      <div className="text-2xl font-bold text-white">{statistics.activeBolos}</div>
                      <div className="text-gray-400 text-sm">Active BOLOs</div>
                    </div>
                  </div>
                </div>
                <div className="bg-navy-light p-6 rounded-lg border border-gray-700">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-8 w-8 text-green-400" />
                    <div>
                      <div className="text-2xl font-bold text-white">{statistics.casesSolved}</div>
                      <div className="text-gray-400 text-sm">Cases Solved</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity - Active BOLOs */}
            <div>
              <h2 className="text-lg font-semibold text-white mb-4">Recent Activity - Active BOLOs</h2>
              <div className="bg-navy-light rounded-lg border border-gray-700">
                {activeBolos.length > 0 ? (
                  <div className="divide-y divide-gray-700">
                    {activeBolos.slice(0, 5).map((bolo) => (
                      <div key={bolo.id} className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <AlertTriangle className="h-5 w-5 text-red-400" />
                            <div>
                              <div className="text-white font-medium">{bolo.personName}</div>
                              <div className="text-gray-400 text-sm">{bolo.description}</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              bolo.priority === 'critical' ? 'text-red-400 bg-red-900/30' :
                              bolo.priority === 'high' ? 'text-orange-400 bg-orange-900/30' :
                              bolo.priority === 'medium' ? 'text-yellow-400 bg-yellow-900/30' :
                              'text-green-400 bg-green-900/30'
                            }`}>
                              {bolo.priority.toUpperCase()}
                            </span>
                            <span className="text-gray-400 text-xs">
                              {new Date(bolo.issuedDate).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center text-gray-400">
                    <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-gray-600" />
                    <p>No active BOLOs at this time</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      case 'search-persons':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-white mb-6">Search Persons</h1>
            <div className="bg-navy-light p-6 rounded-lg border border-gray-700">
              <p className="text-gray-300">Person search functionality will be implemented here.</p>
              <button 
                onClick={() => navigate('/search')}
                className="mt-4 bg-gold text-navy px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors"
              >
                Go to Search Page
              </button>
            </div>
          </div>
        );
      case 'search-vehicles':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-white mb-6">Search Vehicles</h1>
            <div className="bg-navy-light p-6 rounded-lg border border-gray-700">
              <p className="text-gray-300 mb-4">Vehicle search functionality with image upload and impound/seize capabilities.</p>
              <button 
                onClick={() => navigate('/vehicle-search')}
                className="bg-gold text-navy px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors"
              >
                Go to Vehicle Search
              </button>
            </div>
          </div>
        );
      case 'create-report':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-white mb-6">Create Report</h1>
            <div className="bg-navy-light p-6 rounded-lg border border-gray-700">
              <p className="text-gray-300 mb-4">Create detailed incident reports with all necessary information.</p>
              <button 
                onClick={() => navigate('/create-report')}
                className="bg-gold text-navy px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors"
              >
                Go to Create Report
              </button>
            </div>
          </div>
        );
      case 'warrants':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-white mb-6">Warrants</h1>
            <div className="bg-navy-light p-6 rounded-lg border border-gray-700">
              <p className="text-gray-300">Warrant management functionality will be implemented here.</p>
            </div>
          </div>
        );
      case 'search-reports':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-white mb-6">Search Reports</h1>
            <div className="bg-navy-light p-6 rounded-lg border border-gray-700">
              <p className="text-gray-300">Report search functionality will be implemented here.</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-navy">
      {/* Header */}
      <div className="bg-navy-dark border-b border-gray-700">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold text-white">Mobile Data Terminal</h1>
            <div className="text-sm text-gray-300">
              {user?.department} - {user?.rank} {user?.username}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <User className="h-4 w-4" />
              <span>Badge: {user?.badge}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-sm text-gray-300 hover:text-white transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-navy-light border-b border-gray-700">
        <div className="flex space-x-1 px-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium rounded-t-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-navy text-gold border-b-2 border-gold'
                    : 'text-gray-300 hover:text-white hover:bg-navy'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        {renderContent()}
      </div>

      {/* Footer */}
      <div className="bg-navy-dark border-t border-gray-700 px-6 py-3">
        <p className="text-center text-sm text-gray-400">Obey & Survive</p>
      </div>
    </div>
  );
};

export default Dashboard;

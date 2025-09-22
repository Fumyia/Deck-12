import React, { useState } from 'react';
import { User, Mail, Shield, Edit, Save, X, Package, ShoppingCart, BarChart3 } from 'lucide-react';
import { useUser, UserRole } from '../UserContext';

interface ProfilePageProps {
  onNavigate: (page: string) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  const { user, logout, switchRole } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 flex items-center justify-center">
        <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600 text-center">
          <h2 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-wide">
            Please Login
          </h2>
          <p className="text-gray-600 mb-6">You need to be logged in to view your profile.</p>
          <button
            onClick={() => onNavigate('login')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    // In a real app, this would update the user profile via API
    setIsEditing(false);
  };

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'customer':
        return 'bg-blue-100 text-blue-800';
      case 'salesperson':
        return 'bg-green-100 text-green-800';
      case 'administrator':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRolePermissions = (role: UserRole) => {
    switch (role) {
      case 'customer':
        return [
          'Browse and purchase products',
          'View order history',
          'Manage favorites',
          'Update profile information'
        ];
      case 'salesperson':
        return [
          'All customer permissions',
          'Manage inventory and stock',
          'Process and view orders',
          'Access sales analytics',
          'Customer support tools'
        ];
      case 'administrator':
        return [
          'All salesperson permissions',
          'Full system administration',
          'User management',
          'Global analytics and reports',
          'System configuration'
        ];
      default:
        return [];
    }
  };

  const getQuickActions = (role: UserRole) => {
    const actions = [
      { icon: ShoppingCart, label: 'My Orders', page: 'orders', color: 'bg-blue-500' }
    ];

    if (role === 'salesperson' || role === 'administrator') {
      actions.push(
        { icon: Package, label: 'Inventory', page: 'admin', color: 'bg-green-500' },
        { icon: BarChart3, label: 'Analytics', page: 'analytics', color: 'bg-purple-500' }
      );
    }

    if (role === 'administrator') {
      actions.push(
        { icon: Shield, label: 'Admin Panel', page: 'admin', color: 'bg-red-500' }
      );
    }

    return actions;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white uppercase tracking-wider mb-2">
            User Profile
          </h1>
          <p className="text-gray-300">Manage your account and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black text-gray-900 uppercase tracking-wide">
                  Profile Information
                </h2>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="p-2 text-purple-600 hover:text-purple-700 transition-colors"
                >
                  {isEditing ? <X className="h-5 w-5" /> : <Edit className="h-5 w-5" />}
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <User className="h-10 w-10 text-white" />
                  </div>
                  <div className="flex-1">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="text-2xl font-black text-gray-900 bg-gray-50 border border-gray-300 rounded px-3 py-2 w-full"
                      />
                    ) : (
                      <h3 className="text-2xl font-black text-gray-900">{user.name}</h3>
                    )}
                    <div className="flex items-center mt-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${getRoleColor(user.role)}`}>
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                    Email Address
                  </label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors font-medium"
                    />
                  ) : (
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-700 font-medium">{user.email}</span>
                    </div>
                  )}
                </div>

                {isEditing && (
                  <div className="flex space-x-4">
                    <button
                      onClick={handleSave}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-none font-black uppercase tracking-wide hover:from-purple-700 hover:to-pink-700 transition-colors flex items-center"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="bg-gray-600 text-white px-6 py-3 rounded-none font-black uppercase tracking-wide hover:bg-gray-700 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Role Permissions */}
            <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
              <h3 className="text-xl font-black text-gray-900 mb-6 uppercase tracking-wide">
                Role Permissions
              </h3>
              <div className="space-y-3">
                {getRolePermissions(user.role).map((permission, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                    <span className="text-gray-700 font-medium">{permission}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions & Settings */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <div className="bg-white rounded-none shadow-2xl p-6 border-2 border-purple-600">
              <h3 className="text-xl font-black text-gray-900 mb-6 uppercase tracking-wide">
                Quick Actions
              </h3>
              <div className="space-y-3">
                {getQuickActions(user.role).map((action, index) => (
                  <button
                    key={index}
                    onClick={() => onNavigate(action.page)}
                    className="w-full flex items-center p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center mr-3`}>
                      <action.icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-bold text-gray-900">{action.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Demo Role Switcher */}
            <div className="bg-white rounded-none shadow-2xl p-6 border-2 border-purple-600">
              <h3 className="text-xl font-black text-gray-900 mb-4 uppercase tracking-wide">
                Demo Mode
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Switch between user roles to test different permissions:
              </p>
              <div className="space-y-2">
                {(['customer', 'salesperson', 'administrator'] as UserRole[]).map((role) => (
                  <button
                    key={role}
                    onClick={() => switchRole(role)}
                    className={`w-full text-left px-3 py-2 rounded-lg font-medium transition-colors ${
                      user.role === role
                        ? 'bg-purple-100 text-purple-800 border border-purple-300'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {role.charAt(0).toUpperCase() + role.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Account Actions */}
            <div className="bg-white rounded-none shadow-2xl p-6 border-2 border-purple-600">
              <h3 className="text-xl font-black text-gray-900 mb-4 uppercase tracking-wide">
                Account
              </h3>
              <div className="space-y-3">
                <button
                  onClick={() => onNavigate('settings')}
                  className="w-full bg-gray-900 text-white py-3 px-4 rounded-none font-black uppercase tracking-wide hover:bg-gray-800 transition-colors"
                >
                  Settings
                </button>
                <button
                  onClick={() => {
                    logout();
                    onNavigate('home');
                  }}
                  className="w-full bg-red-600 text-white py-3 px-4 rounded-none font-black uppercase tracking-wide hover:bg-red-700 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
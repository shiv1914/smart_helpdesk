import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Shield, ChevronDown, Settings, Users, BarChart, Headphones } from 'lucide-react'; 

export default function HomePage() {
  const navigate = useNavigate();
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showAdminDropdown, setShowAdminDropdown] = useState(false);
  const [showAgentDropdown, setShowAgentDropdown] = useState(false);

  const userOptions = [
    { label: 'Login', path: '/login', icon: User },
    { label: 'Register', path: '/register', icon: User }
  ];

  const adminOptions = [
    { label: 'Admin Login', path: '/admin/login', icon: Shield },
    { label: 'Admin Register', path: '/admin/register', icon: Settings, restricted: true }
  ];

  const agentOptions = [
    { label: 'Agent Login', path: '/agent/login', icon: Headphones },
    { label: 'Agent Register', path: '/agent/register', icon: Settings, restricted: true }
  ];

  const features = [
    { icon: Users, title: 'User Management', desc: 'Manage users and their permissions' },
    { icon: BarChart, title: 'Analytics', desc: 'View detailed reports and statistics' },
    { icon: Settings, title: 'System Settings', desc: 'Configure application settings' }
  ];

  const handleNavigation = (path) => {
    console.log('Navigating to:', path);
    navigate(path);
    setShowUserDropdown(false);
    setShowAdminDropdown(false);
    setShowAgentDropdown(false);
  };

  const closeAllDropdowns = () => {
    setShowUserDropdown(false);
    setShowAdminDropdown(false);
    setShowAgentDropdown(false);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-between bg-gray-100">

      {/* Header */}
      <header className="bg-white shadow-lg w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            {/* Logo */}
            <div className="flex items-center cursor-pointer" onClick={() => handleNavigation('/')}>
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">W</span>
              </div>
              <h1 className="ml-3 text-2xl font-bold text-gray-900">Wexa AI's Smart Help Desk</h1>
            </div>

            {/* Navigation */}
            <div className="flex items-center space-x-4">
              {/* User Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowUserDropdown(!showUserDropdown);
                    setShowAdminDropdown(false);
                    setShowAgentDropdown(false);
                  }}
                  className="flex items-center px-4 py-2 text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all"
                >
                  <User className="w-5 h-5 mr-2" />
                  <span>User</span>
                  <ChevronDown className="w-4 h-4 ml-2" />
                </button>

                {showUserDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-50">
                    <div className="py-2">
                      {userOptions.map((option) => (
                        <button
                          key={option.label}
                          onClick={() => handleNavigation(option.path)}
                          className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center text-gray-700"
                        >
                          <option.icon className="w-4 h-4 mr-3" />
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Agent Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowAgentDropdown(!showAgentDropdown);
                    setShowUserDropdown(false);
                    setShowAdminDropdown(false);
                  }}
                  className="flex items-center px-4 py-2 text-white bg-gradient-to-r from-green-500 to-teal-600 rounded-lg hover:from-green-600 hover:to-teal-700 transition-all"
                >
                  <Headphones className="w-5 h-5 mr-2" />
                  <span>Agent</span>
                  <ChevronDown className="w-4 h-4 ml-2" />
                </button>

                {showAgentDropdown && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-lg shadow-lg border z-50">
                    <div className="py-2">
                      {agentOptions.map((option) => (
                        <button
                          key={option.label}
                          onClick={() => handleNavigation(option.path)}
                          className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center text-gray-700 group"
                        >
                          <option.icon className="w-4 h-4 mr-3" />
                          <span>{option.label}</span>
                          {option.restricted && (
                            <span className="ml-auto text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                              Restricted
                            </span>
                          )}
                        </button>
                      ))}
                      <div className="border-t mt-2 pt-2 px-4">
                        <p className="text-xs text-gray-500">
                          Agent registration requires admin approval
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Admin Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowAdminDropdown(!showAdminDropdown);
                    setShowUserDropdown(false);
                    setShowAgentDropdown(false);
                  }}
                  className="flex items-center px-4 py-2 text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all"
                >
                  <Shield className="w-5 h-5 mr-2" />
                  <span>Admin</span>
                  <ChevronDown className="w-4 h-4 ml-2" />
                </button>

                {showAdminDropdown && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-lg shadow-lg border z-50">
                    <div className="py-2">
                      {adminOptions.map((option) => (
                        <button
                          key={option.label}
                          onClick={() => handleNavigation(option.path)}
                          className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center text-gray-700 group"
                        >
                          <option.icon className="w-4 h-4 mr-3" />
                          <span>{option.label}</span>
                          {option.restricted && (
                            <span className="ml-auto text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                              Restricted
                            </span>
                          )}
                        </button>
                      ))}
                      <div className="border-t mt-2 pt-2 px-4">
                        <p className="text-xs text-gray-500">
                          Admin registration requires super admin privileges
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600">Wexa AI's Smart Help Desk</span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            A powerful platform for managing users, tickets, and administrative tasks. 
            Choose your access level to get started.
          </p>

          {/* Quick Access Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {/* User Access Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow border-2 border-blue-200">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">User Access</h3>
              <p className="text-gray-600 mb-6">
                Access your account, manage tickets, and view your dashboard
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => handleNavigation('/login')}
                  className="w-full bg-gradient-to-r from-blue-600 to-pink-600 text-white py-3 rounded-lg hover:from-pink-700 hover:to-indigo-700 transition-all"
                >
                  User Login
                </button>
                <button
                  onClick={() => handleNavigation('/register')}
                  className="w-full border border-blue-600 text-blue-600 py-3 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  Create Account
                </button>
              </div>
            </div>

            {/* Agent Access Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow border-2 border-green-200">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Headphones className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Agent Access</h3>
              <p className="text-gray-600 mb-6">
                Handle support tickets, assist customers, and manage cases
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => handleNavigation('/agent/login')}
                  className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-lg hover:from-green-700 hover:to-teal-700 transition-all"
                >
                  Agent Login
                </button>
                <button
                  onClick={() => handleNavigation('/agent/register')}
                  className="w-full border border-green-600 text-green-600 py-3 rounded-lg hover:bg-green-50 transition-colors"
                >
                  Agent Register
                  <span className="ml-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                    Restricted
                  </span>
                </button>
              </div>
            </div>

            {/* Admin Access Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow border-2 border-purple-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Admin Access</h3>
              <p className="text-gray-600 mb-6">
                Administrative dashboard with full system control and analytics
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => handleNavigation('/admin/login')}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all"
                >
                  Admin Login
                </button>
                <button
                  onClick={() => handleNavigation('/admin/register')}
                  className="w-full border border-purple-600 text-purple-600 py-3 rounded-lg hover:bg-purple-50 transition-colors"
                >
                  Admin Register
                  <span className="ml-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                    Restricted
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold mb-8">Platform Features</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">W</span>
              </div>
              <span className="ml-2 text-gray-600">© 2024 Wexa AI. All rights reserved.</span>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-gray-700">Privacy</a>
              <a href="#" className="text-gray-500 hover:text-gray-700">Terms</a>
              <a href="#" className="text-gray-500 hover:text-gray-700">Support</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Click outside to close dropdowns */}
      {(showUserDropdown || showAdminDropdown || showAgentDropdown) && (
        <div
          className="fixed inset-0 z-40"
          onClick={closeAllDropdowns}
        />
      )}
    </div>
  );
}
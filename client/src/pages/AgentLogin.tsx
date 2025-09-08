import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Headphones, Eye, EyeOff, Mail, Lock, ArrowLeft } from 'lucide-react';

export default function AgentLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      console.log('🚀 Sending request to:', '/api/agent/login');
      console.log('📋 Request data:', formData);

      const response = await fetch('/api/agent/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      console.log('📡 Response status:', response.status);
      console.log('📡 Response status text:', response.statusText);

      // Get the raw response text first
      const responseText = await response.text();
      console.log('📄 Raw response:', responseText);

      // Check if response is empty
      if (!responseText.trim()) {
        console.error('❌ Empty response received');
        setError('Server returned empty response. Check if the endpoint exists.');
        return;
      }

      // Try to parse JSON
      let data;
      try {
        data = JSON.parse(responseText);
        console.log('✅ Parsed JSON:', data);
      } catch (jsonError) {
        console.error('❌ JSON parse error:', jsonError);
        console.error('📄 Response that failed to parse:', responseText);
        setError(`Server returned invalid JSON. Response: ${responseText.substring(0, 100)}...`);
        return;
      }

      if (response.ok) {
        console.log('✅ Login successful:', data);
        
        // Check if the response contains the JWT token and agent data
        if (data.token && data.agent) {
          // Save the token and role in localStorage
          localStorage.setItem('agentToken', data.token);
          localStorage.setItem('agentRole', data.agent.role);
          localStorage.setItem('agentId', data.agent.id);
          localStorage.setItem('agentName', data.agent.name);
          
          console.log('✅ Redirecting to agent dashboard');
          // Redirect to Agent Dashboard after successful login
          navigate('/agent/dashboard');
        } else {
          console.error('❌ Invalid response structure:', data);
          setError("Invalid login response structure.");
        }
      } else {
        console.error('❌ Login failed:', data);
        setError(data.message || data.error || 'Invalid agent credentials');
      }
    } catch (error) {
      console.error('❌ Network error details:', error);
      setError(`Network error: ${error.message}. Please check your connection and server.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Back to Home */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-green-600 hover:text-green-800 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </button>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Headphones className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Agent Login</h2>
            <p className="text-gray-600 mt-2">Access your support agent dashboard</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Agent Email
              </label>
              <div className="relative">
                <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  placeholder="agent@example.com"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-lg hover:from-green-700 hover:to-teal-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              {loading ? 'Signing In...' : 'Sign In as Agent'}
            </button>
          </form>

          {/* Footer Links */}
          <div className="mt-6 text-center space-y-2">
            <p className="text-sm text-gray-600">
              Need agent access?{' '}
              <Link 
                to="/agent/register" 
                className="text-green-600 hover:text-green-800 font-medium"
              >
                Request Access
              </Link>
            </p>
            <p className="text-sm text-gray-600">
              <Link 
                to="/login" 
                className="text-blue-600 hover:text-blue-800"
              >
                Login as Regular User
              </Link>
              {' | '}
              <Link 
                to="/admin/login" 
                className="text-purple-600 hover:text-purple-800"
              >
                Admin Login
              </Link>
            </p>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800 text-center">
            <Headphones className="w-4 h-4 inline mr-1" />
            Agent access is monitored for quality assurance and security.
          </p>
        </div>
      </div>
    </div>
  );
}
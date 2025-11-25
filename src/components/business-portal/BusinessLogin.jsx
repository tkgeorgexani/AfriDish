import React, { useState } from 'react';
import { Eye, EyeOff, Building2, Mail, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const BusinessLogin = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      onLogin(formData);
    }, 1500);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 min-h-screen flex items-center justify-center relative"
    >
      <div className="w-full max-w-sm space-y-6 glass-container p-8 shadow-2xl">
        <div className="text-center">
          <img
            src="/logos/tab0.png"
            alt="AfriDish"
            className="mx-auto h-16 w-auto"
          />
          <h2 className="mt-6 text-3xl font-bold text-gray-800">
            Business Portal
          </h2>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="glass-input text-cartaai-white w-full px-4 py-3 rounded-lg border border-white/20 bg-white/10 backdrop-blur-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cartaai-red focus:border-transparent"
                placeholder="Email address"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                className="glass-input text-cartaai-white w-full px-4 py-3 pr-12 rounded-lg border border-white/20 bg-white/10 backdrop-blur-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cartaai-red focus:border-transparent"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-cartaai-white hover:text-white transition-colors text-sm font-medium"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input 
                id="remember-me" 
                type="checkbox" 
                className="h-4 w-4 text-cartaai-red focus:ring-cartaai-red rounded border-white/30 bg-white/10" 
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-cartaai-white">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-cartaai-red hover:text-cartaai-red/80 transition-colors">
                Forgot your password?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-cartaai-red hover:bg-red-700 disabled:bg-red-400 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:transform-none disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Signing in...
                </div>
              ) : (
                'Sign in'
              )}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default BusinessLogin;

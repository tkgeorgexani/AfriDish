import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { motion } from "framer-motion";
import WelcomeModal from '@/components/WelcomeModal';
import BusinessSelectorModal from '@/components/BusinessSelectorModal';
import LoadingSpinner from '@/components/LoadingSpinner';
import { useAuth } from '@/hooks/useAuth';
import { ChevronLeft } from "lucide-react";
import GoogleIcon from '@/components/icons/GoogleIcon';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const {
    isLoading,
    showWelcomeModal,
    setShowWelcomeModal,
    showBusinessSelector,
    setShowBusinessSelector,
    userBusinesses,
    handleLogin,
    handleBusinessSelect,
    handleNavigateToRestaurant
  } = useAuth();

  const onSubmit = (e) => {
    e.preventDefault();
    handleLogin(email, password);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center relative"
    >
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-10 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full w-10 h-10 flex items-center justify-center"
        onClick={() => navigate('/')}
      >
        <ChevronLeft className="h-6 w-6 text-gray-100" />
      </Button>
      <div className="w-full max-w-sm space-y-6 glass-container p-8 shadow-2xl">
        {isLoading ? (
          <div className="space-y-6 text-center">
            <div className="text-center">
              <img
                src="/logos/tab0.png"
                alt="AfriDish"
                className="mx-auto h-16 w-auto animate-bounce"
              />
              <h2 className="mt-6 text-2xl font-semibold text-cartaai-white">
                Signing in
              </h2>
              <p className="mt-2 text-sm text-cartaai-white/80">
                Please wait while we verify your credentials...
              </p>
            </div>
            <LoadingSpinner />
          </div>
        ) : (
          <>
            <div className="text-center">
              <img
                src="/logos/tab0.png"
                alt="AfriDish"
                className="mx-auto h-16 w-auto"
              />
              <h2 className="mt-6 text-3xl font-bold text-gray-800">
                Sign In
              </h2>
            </div>
            <form className="mt-8 space-y-6" onSubmit={onSubmit}>
              <div className="space-y-4">
                <div>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="glass-input text-cartaai-white"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    className="glass-input text-cartaai-white pr-10"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-cartaai-white"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Checkbox id="remember-me" className="h-4 w-4 text-cartaai-red focus:ring-cartaai-red" />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-cartaai-white">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="font-medium text-cartaai-red hover:text-cartaai-red/80">
                    Forgot your password?
                  </a>
                </div>
              </div>

              <div>
                <Button
                  type="submit"
                  className="w-full bg-red-600 dark:hover:bg-red-800 hover:bg-red-500 text-white backdrop-blur-sm transition-all duration-300"
                >
                  Sign in
                </Button>
              </div>

              <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-cartaai-white/60">
                <span className="flex-1 h-px bg-white/20"></span>
                or
                <span className="flex-1 h-px bg-white/20"></span>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full border-gray-400/30 text-cartaai-white hover:bg-white/10 backdrop-blur-sm transition-all duration-300 flex items-center justify-center gap-2"
              >
                <GoogleIcon className="h-5 w-5" />
                Continue with Google
              </Button>

              <p className="text-center text-sm text-cartaai-white/80 mt-4">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/registro')}
                  className="text-cartaai-red hover:underline font-medium"
                >
                  Sign up
                </button>
              </p>
            </form>
          </>
        )}
      </div>

      <WelcomeModal
        isOpen={showWelcomeModal}
        onClose={() => setShowWelcomeModal(false)}
        onNavigate={handleNavigateToRestaurant}
      />

      <BusinessSelectorModal
        isOpen={showBusinessSelector}
        onClose={() => setShowBusinessSelector(false)}
        businesses={userBusinesses}
        onSelect={handleBusinessSelect}
      />
    </motion.div>
  );
};

export default LoginPage;
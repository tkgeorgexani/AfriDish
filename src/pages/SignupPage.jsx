import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from "sonner";
import SignupForm from '@/components/signup/SignupForm';
import { motion } from "framer-motion";
import { ChartBar, Clock, Users, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getApiUrls } from '@/config/api';
import GoogleIcon from '@/components/icons/GoogleIcon';

const SignupPage = () => {
  const API_URLS = getApiUrls();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data) => {
    try {
      setIsLoading(true);

      // eslint-disable-next-line no-unused-vars
      const { confirmPassword, ...signupData } = data;

      const response = await fetch(`${API_URLS.SERVICIOS_GENERALES_URL}/api/v1/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(signupData)
      });

      const result = await response.json();

      if (result.type === "1") {
        toast.success('Registration successful');
        navigate('/login');
      } else {
        toast.error(result.message || 'Registration error');
      }
    } catch (error) {
      toast.error('Error registering user');
      console.error('Registration error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: <ChartBar className="w-6 h-6" />,
      title: "Real-time analytics",
      description: "Visualize your restaurant's performance with detailed metrics"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Efficient management",
      description: "Optimize your operations and save time on administration"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Staff management",
      description: "Easily manage your team's shifts and roles"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col md:flex-row relative"
    >
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-10 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full w-10 h-10 flex items-center justify-center"
        onClick={() => navigate('/login')}
      >
        <ChevronLeft className="h-6 w-6 text-gray-100" />
      </Button>

      {/* Form section */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-4 md:p-8 order-2 md:order-1">
        <div className="w-full max-w-md space-y-6 glass-container p-6 md:p-8">
          <div className="text-center">
            <img src="/logos/tab0.png" alt="Carta AI Logo" className="mx-auto h-16 w-auto" />
            <h1 className="text-2xl md:text-3xl font-bold mb-2 text-gray-700">Create Account</h1>
            <p className="text-muted-foreground text-sm md:text-base">
              Enter your details to register
            </p>
          </div>

          <SignupForm onSubmit={handleSubmit} isLoading={isLoading} />

          <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-muted-foreground/80">
            <span className="flex-1 h-px bg-border"></span>
            or
            <span className="flex-1 h-px bg-border"></span>
          </div>

          <Button
            type="button"
            variant="outline"
            className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <GoogleIcon className="h-5 w-5" />
            Continue with Google
          </Button>

          <div className="text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <button
              onClick={() => navigate('/login')}
              className="text-cartaai-red hover:underline font-medium"
            >
              Sign in
            </button>
          </div>
        </div>
      </div>

      {/* Informational sidebar */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-cartaai-red/90 to-cartaai-red p-6 md:p-8 text-white flex-col justify-center order-1 md:order-2 flex">
        <div className="max-w-lg mx-auto">
          <motion.h2
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-4xl font-bold mb-4 md:mb-6"
          >
            Transform your restaurant with intelligent technology
          </motion.h2>

          <motion.p
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-base md:text-lg mb-8 md:mb-12 opacity-90"
          >
            Join hundreds of restaurants that have already optimized their management with our comprehensive platform.
          </motion.p>

          <div className="space-y-6 md:space-y-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="flex items-start space-x-4"
              >
                <div className="bg-white/10 p-2 rounded-lg">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg md:text-xl mb-1">{feature.title}</h3>
                  <p className="opacity-80 text-sm md:text-base">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SignupPage;
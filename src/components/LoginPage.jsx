import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronLeft } from "lucide-react";

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simply navigate to dashboard without verifying credentials
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cartaai-black relative">
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-10 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full w-10 h-10 flex items-center justify-center"
        onClick={() => navigate('/')}
      >
        <ChevronLeft className="h-6 w-6 text-gray-100" />
      </Button>
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <img src="/logos/tab0.png" alt="AfriDish" className="mx-auto h-20 w-auto" />
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="bg-cartaai-white/10 text-cartaai-white border-cartaai-white/20"
                placeholder="Email address"
              />
            </div>
            <div>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="bg-cartaai-white/10 text-cartaai-white border-cartaai-white/20 mt-2"
                placeholder="Password"
              />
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
              className="w-full bg-cartaai-red hover:bg-cartaai-red/80 text-white"
            >
              Sign in
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Search, User, MapPin } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CustomerNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const navigate = useNavigate();

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/60 via-black/40 to-transparent pt-4">
      <div className="w-full px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Left Side - Logo */}
          <div className="flex items-center flex-shrink-0 mr-8">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <img
                src="/logos/white10.png"
                alt="FoodReserve"
                className="h-8 md:h-10 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Center - Search Bar (Centered) */}
          <div className="hidden lg:flex max-w-xl xl:max-w-2xl w-full mx-auto">
            <div className="flex w-full bg-white rounded-lg shadow-lg h-10 xl:h-12 items-center overflow-hidden">
              <div className="flex-1 h-full relative">
                <Input
                  placeholder="restaurants, delivery, takeout..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-gray-900 h-full rounded-none text-sm xl:text-base px-4 placeholder:text-gray-400 py-0"
                />
              </div>
              <div className="w-[1px] h-6 bg-gray-300"></div>
              <div className="flex-1 h-full relative">
                <Input
                  placeholder="Location"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-gray-900 h-full rounded-none text-sm xl:text-base px-4 placeholder:text-gray-400 py-0"
                />
              </div>
              <Button className="bg-cartaai-red hover:bg-cartaai-red/90 h-full px-4 xl:px-6 rounded-none flex items-center justify-center">
                <Search className="h-4 w-4 xl:h-5 xl:w-5" />
              </Button>
            </div>
          </div>

          {/* Right Side - Navigation Links and Buttons */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-4 xl:space-x-6 justify-end">
            <Link to="/restaurants" className="text-white hover:bg-gray-100/20 hover:text-white px-2 lg:px-3 py-2 rounded-md transition-all duration-200 text-sm whitespace-nowrap">
              Restaurants
            </Link>
            <Link to="/favorites" className="hidden xl:block text-white hover:bg-gray-100/20 hover:text-white px-3 py-2 rounded-md transition-all duration-200 text-sm whitespace-nowrap">
              Favorites
            </Link>
            <Link to="/reservations" className="hidden xl:block text-white hover:bg-gray-100/20 hover:text-white px-3 py-2 rounded-md transition-all duration-200 text-sm whitespace-nowrap">
              My Reservations
            </Link>

            {/* For Business Dropdown */}
            <div className="relative group">
              <button className="text-white hover:bg-gray-100/20 hover:text-white px-2 lg:px-3 py-2 rounded-md transition-all duration-200 text-sm flex items-center whitespace-nowrap">
                For Business
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-1">
                  <Link
                    to="/business/portal"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    Business Login
                  </Link>
                  <Link
                    to="/business/register"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    Register Your Business
                  </Link>
                  <Link
                    to="/business/info"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              className="text-white bg-gray-100/20 hover:bg-gray-100/30 text-sm px-3 lg:px-4 py-2"
              onClick={() => navigate('/login')}
            >
              Log In
            </Button>
            <Button
              className="bg-cartaai-red hover:bg-cartaai-red/90 text-white text-sm px-3 lg:px-4 py-2"
              onClick={() => navigate('/registro')}
            >
              Sign Up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/20 py-4 space-y-4 bg-black/80 backdrop-blur-sm">
            {/* Mobile Search */}
            <div className="px-4 pb-4 border-b border-white/20">
              <div className="space-y-2">
                <Input
                  placeholder="restaurants, delivery, takeout..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-white text-gray-900 h-10"
                />
                <Input
                  placeholder="Location"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="bg-white text-gray-900 h-10"
                />
                <Button className="w-full bg-cartaai-red hover:bg-cartaai-red/90 h-10">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>
            </div>

            <Link
              to="/"
              className="block px-4 py-2 text-white hover:text-cartaai-red transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Restaurants
            </Link>
            <Link
              to="/favorites"
              className="block px-4 py-2 text-white hover:text-cartaai-red transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Favorites
            </Link>
            <Link
              to="/reservations"
              className="block px-4 py-2 text-white hover:text-cartaai-red transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              My Reservations
            </Link>
            <Link
              to="/business/info"
              className="block px-4 py-2 text-white hover:text-cartaai-red transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              For Business
            </Link>
            <div className="px-4 pt-4 border-t border-white/20 space-y-2">
              <Button
                variant="outline"
                className="w-full text-white border-white/30"
                onClick={() => {
                  navigate('/login');
                  setIsMenuOpen(false);
                }}
              >
                Log In
              </Button>
              <Button
                className="w-full bg-cartaai-red hover:bg-cartaai-red/90"
                onClick={() => {
                  navigate('/registro');
                  setIsMenuOpen(false);
                }}
              >
                Sign Up
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default CustomerNav;
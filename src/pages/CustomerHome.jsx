import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, MapPin, Star, Clock, DollarSign, Utensils, ShoppingBag, Calendar, Car, Home, MoreHorizontal } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import RestaurantCard from '@/components/customer/RestaurantCard';
import RestaurantFilters from '@/components/customer/RestaurantFilters';
import CustomerNav from '@/components/customer/CustomerNav';
import CustomerFooter from '@/components/customer/CustomerFooter';

const CustomerHome = () => {
  const navigate = useNavigate();
  const [selectedCuisine, setSelectedCuisine] = useState('');
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [showFilters, setShowFilters] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Categories data for restaurant app
  const categories = [
    {
      id: 1,
      name: "Restaurants",
      icon: Utensils
    },
    {
      id: 2,
      name: "Delivery",
      icon: Car
    },
    {
      id: 3,
      name: "Reservations",
      icon: Calendar
    },
    {
      id: 4,
      name: "Takeout",
      icon: ShoppingBag
    },
    {
      id: 5,
      name: "Catering",
      icon: Home
    },
    {
      id: 6,
      name: "More",
      icon: MoreHorizontal
    }
  ];

  // Hero slider data
  const heroSlides = [
    {
      id: 1,
      heading: "Discover Amazing Local Restaurants",
      description: "Find the best dining experiences in your neighborhood with authentic flavors and exceptional service.",
      backgroundImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=500&fit=crop&crop=center"
    },
    {
      id: 2,
      heading: "Fresh Ingredients, Unforgettable Taste",
      description: "Experience culinary excellence with restaurants that use only the finest, locally-sourced ingredients.",
      backgroundImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=500&fit=crop&crop=center"
    },
    {
      id: 3,
      heading: "Book Your Perfect Dining Experience",
      description: "Reserve tables at top-rated restaurants and enjoy seamless dining with our easy booking system.",
      backgroundImage: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&h=500&fit=crop&crop=center"
    },
    {
      id: 4,
      heading: "Delivery & Takeout Made Simple",
      description: "Get your favorite meals delivered fast or ready for pickup from the best restaurants in town.",
      backgroundImage: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&h=500&fit=crop&crop=center"
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [heroSlides.length]);

  // Mock data - in real app this would come from your backend
  const [restaurants, setRestaurants] = useState([
    {
      id: 1,
      name: "Sushi Zen",
      cuisine: "Japanese",
      rating: 4.8,
      reviewCount: 324,
      priceRange: "$$$",
      deliveryTime: "25-40 min",
      location: "Downtown",
      isOpen: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 2,
      name: "Bella Vista",
      cuisine: "Italian",
      rating: 4.6,
      reviewCount: 189,
      priceRange: "$$",
      deliveryTime: "30-45 min",
      location: "Little Italy",
      isOpen: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 3,
      name: "Taco Libre",
      cuisine: "Mexican",
      rating: 4.4,
      reviewCount: 267,
      priceRange: "$",
      deliveryTime: "20-35 min",
      location: "Midtown",
      isOpen: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 4,
      name: "Dragon Palace",
      cuisine: "Chinese",
      rating: 4.7,
      reviewCount: 412,
      priceRange: "$$",
      deliveryTime: "25-40 min",
      location: "Downtown",
      isOpen: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 5,
      name: "Spice Garden",
      cuisine: "Indian",
      rating: 4.5,
      reviewCount: 298,
      priceRange: "$$",
      deliveryTime: "30-45 min",
      location: "West End",
      isOpen: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 6,
      name: "Thai Basil",
      cuisine: "Thai",
      rating: 4.3,
      reviewCount: 156,
      priceRange: "$",
      deliveryTime: "25-35 min",
      location: "East Side",
      isOpen: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 7,
      name: "Ocean Breeze",
      cuisine: "American",
      rating: 4.9,
      reviewCount: 445,
      priceRange: "$$$",
      deliveryTime: "35-50 min",
      location: "Downtown",
      isOpen: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 8,
      name: "Le Petit Bistro",
      cuisine: "French",
      rating: 4.7,
      reviewCount: 289,
      priceRange: "$$$",
      deliveryTime: "40-55 min",
      location: "Midtown",
      isOpen: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 9,
      name: "Mediterranean Delight",
      cuisine: "Mediterranean",
      rating: 4.6,
      reviewCount: 367,
      priceRange: "$$",
      deliveryTime: "30-45 min",
      location: "West End",
      isOpen: true,
      featured: true,
      image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=400&h=300&fit=crop&crop=center"
    },
    {
      id: 10,
      name: "Burger Junction",
      cuisine: "American",
      rating: 4.2,
      reviewCount: 198,
      priceRange: "$",
      deliveryTime: "15-25 min",
      location: "East Side",
      isOpen: true,
      featured: false,
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop&crop=center"
    }
  ]);

  const cuisineTypes = ["All", "Japanese", "American", "Italian", "Mexican", "Chinese", "Indian", "Thai"];
  const locations = ["All Areas", "Downtown", "Midtown", "Little Italy", "East Side", "West End"];

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesCuisine = selectedCuisine === 'All' || selectedCuisine === '' || restaurant.cuisine === selectedCuisine;

    return matchesCuisine;
  });

  const featuredRestaurants = filteredRestaurants.filter(r => r.featured);

  return (
    <div className="min-h-screen bg-background">
      <CustomerNav />

      {/* Hero Section - Slider */}
      <div className="relative h-[600px] overflow-hidden">
        {/* Slider Container */}
        <div
          className="flex transition-transform duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className="min-w-full h-full bg-cover bg-center bg-no-repeat relative"
              style={{ backgroundImage: `url('${slide.backgroundImage}')` }}
            >
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative h-full flex flex-col justify-center items-start max-w-7xl mx-auto px-4">
                <div className="max-w-xl">
                  <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                    {slide.heading}
                  </h1>
                  <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                    {slide.description}
                  </p>

                  {/* Mobile Search Bar - Only visible on mobile since navbar has search on desktop */}
                  <div className="md:hidden bg-white rounded-lg shadow-xl p-2">
                    <div className="flex flex-col gap-2">
                      <Input
                        placeholder="restaurants, delivery, takeout..."
                        className="border-0 focus:ring-0 text-gray-900 h-12 text-base"
                      />
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <Input
                          placeholder="Location"
                          className="pl-10 border-0 focus:ring-0 text-gray-900 h-12 text-base"
                        />
                      </div>
                      <Button className="bg-cartaai-red hover:bg-cartaai-red/90 h-12 text-base font-semibold">
                        <Search className="h-5 w-5 mr-2" />
                        Search
                      </Button>
                    </div>
                  </div>

                  {/* Quick Categories */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button variant="outline" className="bg-white/90 hover:bg-white text-gray-800 border-0">
                      Restaurants
                    </Button>
                    <Button variant="outline" className="bg-white/90 hover:bg-white text-gray-800 border-0">
                      Delivery
                    </Button>
                    <Button variant="outline" className="bg-white/90 hover:bg-white text-gray-800 border-0">
                      Takeout
                    </Button>
                    <Button variant="outline" className="bg-white/90 hover:bg-white text-gray-800 border-0">
                      Reservations
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-8 h-1 transition-all duration-300 ${currentSlide === index
                ? 'bg-white'
                : 'bg-white/50 hover:bg-white/70'
                }`}
              style={{
                borderRadius: '2px'
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters */}
        {showFilters && (
          <RestaurantFilters
            selectedCuisine={selectedCuisine}
            setSelectedCuisine={setSelectedCuisine}
            selectedLocation={selectedLocation}
            setSelectedLocation={setSelectedLocation}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            cuisineTypes={cuisineTypes}
            locations={locations}
          />
        )}

        {/* Featured Restaurants */}
        {featuredRestaurants.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">
              Featured Restaurants
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredRestaurants.map(restaurant => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>

            {/* View More Button */}
            <div className="flex justify-center mt-8">
              <Button
                className="bg-cartaai-red hover:bg-cartaai-red/90 text-white px-8 py-3 text-base font-medium transition-all duration-200"
                onClick={() => navigate('/restaurants')}
              >
                View More Restaurants
              </Button>
            </div>
          </section>
        )}

        {/* Categories Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-8 text-center">
            Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Card
                  key={category.id}
                  className="border border-gray-200 hover:shadow-lg transition-all duration-200 cursor-pointer group"
                >
                  <CardContent className="flex flex-col items-center justify-center p-8 text-center min-h-[120px]">
                    <div className="text-gray-600 mb-4 group-hover:scale-110 transition-transform duration-200">
                      <IconComponent className="h-8 w-8" />
                    </div>
                    <h3 className="font-medium text-gray-800 text-base">
                      {category.name}
                    </h3>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

      </div>

      <CustomerFooter />
    </div>
  );
};

export default CustomerHome;
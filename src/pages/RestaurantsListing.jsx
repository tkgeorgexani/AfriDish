import { useState, useEffect, useRef } from 'react';
import { Search, Filter, MapPin, Star, Clock, DollarSign, ChevronDown } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CustomerNav from '@/components/customer/CustomerNav';
import CustomerFooter from '@/components/customer/CustomerFooter';

// Add custom scrollbar hiding styles
const scrollbarHideStyles = `
  .scrollbar-hide {
    -ms-overflow-style: none;  /* Internet Explorer 10+ */
    scrollbar-width: none;  /* Firefox */
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;  /* Safari and Chrome */
  }
`;

const RestaurantsListing = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [sortBy, setSortBy] = useState('recommended');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  // Scroll control state
  const [isRestaurantScrollComplete, setIsRestaurantScrollComplete] = useState(false);
  const restaurantListRef = useRef(null);
  const containerRef = useRef(null);

  // Mock restaurant data
  const restaurants = [
    {
      id: 1,
      name: "Sears Fine Food",
      cuisine: "American",
      rating: 4.2,
      reviewCount: 1847,
      priceRange: "$$",
      deliveryTime: "25-40 min",
      location: "City Centre",
      address: "439 Independence Ave, Lilongwe, Malawi",
      isOpen: true,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300&h=200&fit=crop&crop=center",
      description: "Suppers by ground Wine drink with a few friends and kids for dinner. Food was amazing, favorable, as someone mentioned..."
    },
    {
      id: 2,
      name: "The Garden Club",
      cuisine: "American",
      rating: 3.7,
      reviewCount: 822,
      priceRange: "$$$",
      deliveryTime: "30-45 min",
      location: "Area 47",
      address: "2570 Kamuzu Procession Rd, Lilongwe, Malawi",
      isOpen: true,
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=200&fit=crop&crop=center",
      description: "We been meaning to try this place since I saw its new reviews on yelp. Finally came by on a Saturday night at 8:00 and was seated for two right..."
    },
    {
      id: 3,
      name: "China Live",
      cuisine: "Chinese",
      rating: 3.8,
      reviewCount: 4125,
      priceRange: "$$",
      deliveryTime: "20-35 min",
      location: "Old Town",
      address: "644 Glyn Jones Rd, Lilongwe, Malawi",
      isOpen: false,
      image: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=300&h=200&fit=crop&crop=center",
      description: "Authentic Chinese cuisine in the heart of Chinatown with traditional flavors and modern presentation."
    },
    {
      id: 4,
      name: "Bella Vista Italian",
      cuisine: "Italian",
      rating: 4.6,
      reviewCount: 567,
      priceRange: "$$$",
      deliveryTime: "35-50 min",
      location: "Area 3",
      address: "1234 Mzimba St, Lilongwe, Malawi",
      isOpen: true,
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&h=200&fit=crop&crop=center",
      description: "Authentic Italian dining experience with fresh pasta and traditional recipes from the old country."
    },
    {
      id: 5,
      name: "Spice Garden",
      cuisine: "Indian",
      rating: 4.5,
      reviewCount: 298,
      priceRange: "$$",
      deliveryTime: "30-45 min",
      location: "Area 18",
      address: "567 Chilambula Rd, Lilongwe, Malawi",
      isOpen: true,
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop&crop=center",
      description: "Aromatic Indian spices and traditional curries made with authentic recipes and fresh ingredients."
    },
    {
      id: 6,
      name: "Tokyo Sushi Bar",
      cuisine: "Japanese",
      rating: 4.7,
      reviewCount: 1234,
      priceRange: "$$$$",
      deliveryTime: "40-55 min",
      location: "Area 10",
      address: "890 Convention Dr, Lilongwe, Malawi",
      isOpen: true,
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=200&fit=crop&crop=center",
      description: "Fresh sushi and sashimi prepared by expert chefs with the finest ingredients imported from Japan."
    },
    {
      id: 7,
      name: "La Fiesta Mexicana",
      cuisine: "Mexican",
      rating: 4.3,
      reviewCount: 678,
      priceRange: "$$",
      deliveryTime: "25-40 min",
      location: "Area 12",
      address: "345 Kenyatta Dr, Lilongwe, Malawi",
      isOpen: true,
      image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300&h=200&fit=crop&crop=center",
      description: "Vibrant Mexican flavors with authentic tacos, burritos, and margaritas in a festive atmosphere."
    },
    {
      id: 8,
      name: "Thai Orchid",
      cuisine: "Thai",
      rating: 4.4,
      reviewCount: 445,
      priceRange: "$$$",
      deliveryTime: "30-45 min",
      location: "Area 9",
      address: "123 Mandala Rd, Lilongwe, Malawi",
      isOpen: true,
      image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=300&h=200&fit=crop&crop=center",
      description: "Traditional Thai cuisine with aromatic curries, pad thai, and exotic flavors from Bangkok."
    },
    {
      id: 9,
      name: "Mediterranean Breeze",
      cuisine: "Italian",
      rating: 4.1,
      reviewCount: 356,
      priceRange: "$$",
      deliveryTime: "35-50 min",
      location: "Area 43",
      address: "678 Lilongwe Rd, Lilongwe, Malawi",
      isOpen: false,
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=300&h=200&fit=crop&crop=center",
      description: "Mediterranean-inspired dishes with fresh seafood, olive oil, and herbs from the coast."
    },
    {
      id: 10,
      name: "Dragon Palace",
      cuisine: "Chinese",
      rating: 4.0,
      reviewCount: 892,
      priceRange: "$$",
      deliveryTime: "25-40 min",
      location: "City Centre",
      address: "234 Presidential Way, Lilongwe, Malawi",
      isOpen: true,
      image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=300&h=200&fit=crop&crop=center",
      description: "Classic Chinese dishes including dim sum, noodles, and Peking duck in an elegant setting."
    },
    {
      id: 11,
      name: "Steakhouse Prime",
      cuisine: "American",
      rating: 4.8,
      reviewCount: 1567,
      priceRange: "$$$$",
      deliveryTime: "45-60 min",
      location: "Area 2",
      address: "456 Capital Hill, Lilongwe, Malawi",
      isOpen: true,
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop&crop=center",
      description: "Premium cuts of beef, aged to perfection and grilled to your preference in an upscale atmosphere."
    },
    {
      id: 12,
      name: "Curry House",
      cuisine: "Indian",
      rating: 4.2,
      reviewCount: 534,
      priceRange: "$$$",
      deliveryTime: "30-45 min",
      location: "Area 11",
      address: "789 Kaunda Rd, Lilongwe, Malawi",
      isOpen: true,
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop&crop=center",
      description: "North and South Indian specialties with tandoori dishes, biryanis, and rich curry sauces."
    }
  ];

  const cuisineTypes = ["All", "Malawian", "American", "Chinese", "Italian", "Indian", "Mexican", "Japanese", "Thai"];
  const priceRanges = ["All", "Below 10K MWK", "10K - 30K MWK", "30K - 60K MWK", "60K - 100K MWK", "Above 100K MWK"];
  const sortOptions = [
    { value: "recommended", label: "Recommended" },
    { value: "rating", label: "Highest Rated" },
    { value: "review_count", label: "Most Reviewed" },
    { value: "distance", label: "Distance" }
  ];

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCuisine = selectedCuisine === 'All' || selectedCuisine === '' || restaurant.cuisine === selectedCuisine;
    const matchesPrice = priceRange === 'All' || priceRange === '' || restaurant.priceRange === priceRange;

    return matchesSearch && matchesCuisine && matchesPrice;
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredRestaurants.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentRestaurants = filteredRestaurants.slice(startIndex, endIndex);

  // Handle scroll behavior
  useEffect(() => {
    const handleWheel = (e) => {
      if (!restaurantListRef.current || !containerRef.current) return;

      const container = restaurantListRef.current;
      const containerRect = containerRef.current.getBoundingClientRect();
      const mouseY = e.clientY;

      // Check if mouse is over the restaurant listing area
      if (mouseY >= containerRect.top && mouseY <= containerRect.bottom) {
        const scrollTop = container.scrollTop;
        const scrollHeight = container.scrollHeight;
        const clientHeight = container.clientHeight;
        const isAtBottom = scrollTop + clientHeight >= scrollHeight - 5;
        const isAtTop = scrollTop <= 5;

        // If scrolling down and not at bottom of restaurant list, prevent page scroll
        if (e.deltaY > 0 && !isAtBottom) {
          e.preventDefault();
          container.scrollTop += e.deltaY;
          setIsRestaurantScrollComplete(false);
        }
        // If scrolling up and not at top of restaurant list, prevent page scroll
        else if (e.deltaY < 0 && !isAtTop) {
          e.preventDefault();
          container.scrollTop += e.deltaY;
          setIsRestaurantScrollComplete(false);
        }
        // If at bottom and scrolling down, allow page scroll
        else if (e.deltaY > 0 && isAtBottom) {
          setIsRestaurantScrollComplete(true);
        }
        // If at top and scrolling up, allow page scroll
        else if (e.deltaY < 0 && isAtTop) {
          setIsRestaurantScrollComplete(true);
        }
      }
    };

    // Add event listener
    document.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      document.removeEventListener('wheel', handleWheel);
    };
  }, []);

  // Reset scroll state when filters change
  useEffect(() => {
    setIsRestaurantScrollComplete(false);
    setCurrentPage(1);
    if (restaurantListRef.current) {
      restaurantListRef.current.scrollTop = 0;
    }
  }, [searchTerm, selectedCuisine, priceRange]);

  return (
    <>
      <style>{scrollbarHideStyles}</style>
      <div className="min-h-screen bg-background flex flex-col">
        <CustomerNav />

        {/* Header with search */}
        <div className="bg-white border-b border-gray-200 pt-24 pb-4 flex-shrink-0">
          <div className="w-full px-4 md:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-3">
              <h1 className="text-xl md:text-2xl font-bold text-gray-900">
                Best Restaurants Near Lilongwe, Malawi
              </h1>
              <div className="flex items-center space-x-4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm w-full md:w-auto"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <p className="text-gray-600 text-sm">
              Showing {filteredRestaurants.length} results
            </p>
          </div>
        </div>

        <div className="w-full px-4 md:px-8 py-6 flex-1 overflow-hidden" ref={containerRef}>
          <div className="flex flex-col md:flex-row gap-4 w-full md:h-[calc(100vh-12rem)]">
            {/* Left Sidebar - Filters (Top on mobile, left on desktop) */}
            <div className="w-full md:w-[200px] flex-shrink-0 md:overflow-y-auto scrollbar-hide">
              {/* Mobile Filters - Compact horizontal layout */}
              <div className="md:hidden bg-white rounded-lg p-3 shadow-sm mb-4">
                <div className="flex gap-2 overflow-x-auto">
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm flex-shrink-0"
                  >
                    <option value="">All Prices</option>
                    {priceRanges.filter(p => p !== 'All').map(price => (
                      <option key={price} value={price}>{price}</option>
                    ))}
                  </select>

                  <select
                    value={selectedCuisine}
                    onChange={(e) => setSelectedCuisine(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm flex-shrink-0"
                  >
                    <option value="">All Categories</option>
                    {cuisineTypes.filter(c => c !== 'All').map(cuisine => (
                      <option key={cuisine} value={cuisine}>{cuisine}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Desktop Filters - Vertical layout */}
              <div className="hidden md:block bg-white rounded-lg p-4 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-4">Filters</h3>

                {/* Price Filter */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-700 mb-2 text-sm">Price</h4>
                  <div className="space-y-2">
                    {priceRanges.map(price => (
                      <label key={price} className="flex items-center">
                        <input
                          type="radio"
                          name="price"
                          value={price}
                          checked={priceRange === price}
                          onChange={(e) => setPriceRange(e.target.value)}
                          className="mr-2"
                        />
                        <span className="text-sm text-gray-600">{price === 'All' ? 'All' : price}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Cuisine Filter */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-700 mb-2 text-sm">Category</h4>
                  <div className="space-y-2">
                    {cuisineTypes.map(cuisine => (
                      <label key={cuisine} className="flex items-center">
                        <input
                          type="radio"
                          name="cuisine"
                          value={cuisine}
                          checked={selectedCuisine === cuisine}
                          onChange={(e) => setSelectedCuisine(e.target.value)}
                          className="mr-2"
                        />
                        <span className="text-sm text-gray-600">{cuisine}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Center - Restaurant List */}
            <div className="flex-1 min-w-0 flex flex-col md:h-full" ref={restaurantListRef}>
              <div className="flex-1 md:overflow-y-auto scrollbar-hide space-y-4 md:pr-2 pb-4">
                {currentRestaurants.map(restaurant => (
                  <Card key={restaurant.id} className="hover:shadow-md transition-shadow overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col sm:flex-row h-auto sm:h-32">
                        {/* Restaurant Image */}
                        <div className="w-full sm:w-32 h-48 sm:h-32 flex-shrink-0">
                          <img
                            src={restaurant.image}
                            alt={restaurant.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Restaurant Info */}
                        <div className="flex-1 p-3 flex flex-col justify-between min-w-0">
                          <div>
                            <div className="flex flex-col sm:flex-row justify-between items-start mb-2 gap-2">
                              <h3 className="text-base md:text-lg font-semibold text-gray-900 hover:text-cartaai-red cursor-pointer line-clamp-1">
                                {restaurant.name}
                              </h3>
                              <Button variant="outline" size="sm" className="text-xs px-3 py-1.5 text-cartaai-red border-cartaai-red flex-shrink-0 w-full sm:w-auto">
                                View Menu
                              </Button>
                            </div>

                            <div className="flex items-center space-x-2 mb-1">
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-3 w-3 ${i < Math.floor(restaurant.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                                  />
                                ))}
                                <span className="ml-1 text-xs text-gray-600">{restaurant.rating}</span>
                              </div>
                              <span className="text-xs text-gray-500">{restaurant.priceRange}</span>
                              <span className="text-xs text-gray-500">{restaurant.cuisine}</span>
                            </div>

                            <p className="text-xs text-gray-600 mb-2 line-clamp-1">
                              {restaurant.description}
                            </p>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3 text-xs text-gray-500">
                              <div className="flex items-center">
                                <MapPin className="h-3 w-3 mr-1" />
                                <span className="truncate">{restaurant.location}</span>
                              </div>
                              <div className="flex items-center">
                                <Clock className="h-3 w-3 mr-1" />
                                {restaurant.deliveryTime}
                              </div>
                            </div>
                            <div className="flex items-center flex-shrink-0">
                              <div className={`w-2 h-2 rounded-full mr-1 ${restaurant.isOpen ? 'bg-green-500' : 'bg-red-500'}`}></div>
                              <span className={`text-xs ${restaurant.isOpen ? 'text-green-600' : 'text-red-600'}`}>
                                {restaurant.isOpen ? 'Open' : 'Closed'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="border-t border-gray-200 pt-4 mt-4 bg-white">
                    <div className="flex justify-center items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="text-xs"
                      >
                        Previous
                      </Button>

                      <div className="flex space-x-1">
                        {[...Array(totalPages)].map((_, index) => {
                          const pageNumber = index + 1;
                          const isCurrentPage = pageNumber === currentPage;

                          // Show first page, last page, current page, and pages around current
                          if (
                            pageNumber === 1 ||
                            pageNumber === totalPages ||
                            (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                          ) {
                            return (
                              <Button
                                key={pageNumber}
                                variant={isCurrentPage ? "default" : "outline"}
                                size="sm"
                                className={`w-8 h-8 p-0 text-xs ${isCurrentPage ? 'bg-cartaai-red text-white hover:bg-cartaai-red/90' : ''}`}
                                onClick={() => setCurrentPage(pageNumber)}
                              >
                                {pageNumber}
                              </Button>
                            );
                          } else if (
                            pageNumber === currentPage - 2 ||
                            pageNumber === currentPage + 2
                          ) {
                            return <span key={pageNumber} className="px-1 text-gray-400">...</span>;
                          }
                          return null;
                        })}
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="text-xs"
                      >
                        Next
                      </Button>
                    </div>

                    <div className="text-center mt-4 text-sm text-gray-600">
                      Showing page {currentPage} of {totalPages} ({filteredRestaurants.length} total restaurants)
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Sidebar - Map (Bottom on mobile, right on desktop) */}
            <div className="w-full lg:w-[45%] flex-shrink-0 min-w-0 h-[400px] md:h-full order-last md:order-none">
              <div className="h-full flex flex-col">
                {/* Map Controls */}
                <div className="flex items-center justify-between bg-white px-3 py-2 rounded-t-lg border border-b-0 border-gray-200 flex-shrink-0">
                  <Button variant="outline" size="sm" className="text-xs">
                    <Search className="h-3 w-3 mr-1" />
                    Search this area
                  </Button>
                  <div className="flex space-x-1">
                    <Button variant="outline" size="sm" className="w-7 h-7 p-0 text-sm">+</Button>
                    <Button variant="outline" size="sm" className="w-7 h-7 p-0 text-sm">-</Button>
                    <Button variant="outline" size="sm" className="w-7 h-7 p-0 text-sm">⛶</Button>
                  </div>
                </div>

                <div className="flex-1 bg-gray-100 relative overflow-hidden rounded-b-lg border border-gray-200">
                  <img
                    src="/map.png"
                    alt="Map View"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>



        <CustomerFooter />
      </div>
    </>
  );
};

export default RestaurantsListing;

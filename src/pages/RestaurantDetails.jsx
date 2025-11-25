import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Clock, MapPin, Phone, Share2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MenuSection from '@/components/customer/MenuSection';
import ReservationForm from '@/components/customer/ReservationForm';
import ReviewsSection from '@/components/customer/ReviewsSection';
import CustomerNav from '@/components/customer/CustomerNav';
import CustomerFooter from '@/components/customer/CustomerFooter';
import { menuItems } from '@/data/menuItems';

const RestaurantDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('menu');
  const [cart, setCart] = useState([]);
  const [gallerySearch, setGallerySearch] = useState('');
  const [galleryFilter, setGalleryFilter] = useState('All');

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem(`cart_${id}`);
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart:', error);
      }
    }
  }, [id]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem(`cart_${id}`, JSON.stringify(cart));
    } else {
      localStorage.removeItem(`cart_${id}`);
    }
  }, [cart, id]);

  // Mock restaurant data - in real app this would be fetched from backend
  const restaurant = {
    id: parseInt(id),
    name: "Sushi Zen",
    cuisine: "Japanese",
    rating: 4.8,
    reviewCount: 324,
    priceRange: "$$$",
    deliveryTime: "25-40 min",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=400&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=600&fit=crop",
    location: "123 Downtown Ave",
    phone: "+1 (555) 123-4567",
    isOpen: true,
    openingHours: {
      monday: "11:00 AM - 10:00 PM",
      tuesday: "11:00 AM - 10:00 PM",
      wednesday: "11:00 AM - 10:00 PM",
      thursday: "11:00 AM - 10:00 PM",
      friday: "11:00 AM - 11:00 PM",
      saturday: "12:00 PM - 11:00 PM",
      sunday: "12:00 PM - 9:00 PM"
    },
    description: "Experience authentic Japanese cuisine in an elegant setting. Our master chefs craft each dish with the finest ingredients and traditional techniques."
  };

  const addToCart = (item, customizations = {}) => {
    const cartItem = {
      ...item,
      customizations,
      id: Date.now(), // Unique ID for cart item
      quantity: 1
    };
    setCart([...cart, cartItem]);
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const updateQuantity = (itemId, change) => {
    setCart(cart.map(item => {
      if (item.id === itemId) {
        const newQuantity = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Group menu items by category
  const groupedMenuItems = menuItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-background">
      <CustomerNav />

      {/* Restaurant Cover Image */}
      <div className="relative h-80 md:h-[520px]">
        <img
          src={restaurant.coverImage}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Restaurant Info */}
      <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-10">
        <Card className="glass-container mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="w-32 h-32 rounded-lg object-cover"
              />

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-cartaai-white mb-2">{restaurant.name}</h1>
                    <p className="text-gray-600 mb-2">{restaurant.cuisine} • {restaurant.priceRange}</p>

                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-500 mr-1" />
                        <span className="font-medium">{restaurant.rating}</span>
                        <span className="ml-1 text-gray-500">({restaurant.reviewCount} reviews)</span>
                      </div>

                      <div className="flex items-center text-gray-500">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{restaurant.deliveryTime}</span>
                      </div>

                      <Badge className={restaurant.isOpen ? 'bg-green-500' : 'bg-red-500'}>
                        {restaurant.isOpen ? 'Open' : 'Closed'}
                      </Badge>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 mb-4">{restaurant.description}</p>

                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{restaurant.location}</span>
                  </div>

                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-1" />
                    <span>{restaurant.phone}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <Button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 bg-cartaai-red text-white hover:bg-cartaai-red/90"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Restaurants
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid w-full grid-cols-5 glass-container">
            <TabsTrigger value="menu">Menu</TabsTrigger>
            <TabsTrigger value="promotions" className="relative">
              Promotions
              <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-cartaai-red text-white text-xs">
                3
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="gallery">Gallery</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="menu" className="space-y-6">
            <MenuSection
              groupedMenuItems={groupedMenuItems}
              addToCart={addToCart}
              cart={cart}
              removeFromCart={removeFromCart}
              getTotalPrice={getTotalPrice}
              restaurant={restaurant}
              updateQuantity={updateQuantity}
              clearCart={clearCart}
            />
          </TabsContent>

          <TabsContent value="gallery">
            <Card className="glass-container">
              <CardHeader>
                <CardTitle className="text-cartaai-white">Restaurant Gallery</CardTitle>
                <p className="text-gray-600 text-sm">Explore our restaurant's ambiance and dishes</p>

                {/* Search and Filter */}
                <div className="mt-4 space-y-4">
                  {/* Search Bar */}
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search images..."
                      value={gallerySearch}
                      onChange={(e) => setGallerySearch(e.target.value)}
                      className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cartaai-red"
                    />
                    <svg
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>

                  {/* Category Filter Buttons */}
                  <div className="flex flex-wrap gap-2">
                    {['All', 'Ambiance', 'Food'].map((category) => (
                      <Button
                        key={category}
                        onClick={() => setGalleryFilter(category)}
                        variant={galleryFilter === category ? 'default' : 'outline'}
                        size="sm"
                        className={galleryFilter === category ? 'bg-cartaai-red hover:bg-cartaai-red/90' : ''}
                      >
                        {category}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Gallery Images */}
                  {[
                    {
                      url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop",
                      title: "Restaurant Interior",
                      category: "Ambiance"
                    },
                    {
                      url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
                      title: "Dining Area",
                      category: "Ambiance"
                    },
                    {
                      url: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&h=400&fit=crop",
                      title: "Signature Sushi Platter",
                      category: "Food"
                    },
                    {
                      url: "https://images.unsplash.com/photo-1563612116625-3012372fccce?w=600&h=400&fit=crop",
                      title: "Fresh Sashimi",
                      category: "Food"
                    },
                    {
                      url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop",
                      title: "Ramen Bowl",
                      category: "Food"
                    },
                    {
                      url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&h=400&fit=crop",
                      title: "Bar Area",
                      category: "Ambiance"
                    },
                    {
                      url: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&h=400&fit=crop",
                      title: "Chef's Special",
                      category: "Food"
                    },
                    {
                      url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
                      title: "Outdoor Seating",
                      category: "Ambiance"
                    },
                    {
                      url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
                      title: "Dessert Selection",
                      category: "Food"
                    }
                  ]
                    .filter((image) => {
                      // Filter by category
                      const matchesCategory = galleryFilter === 'All' || image.category === galleryFilter;
                      // Filter by search term
                      const matchesSearch = image.title.toLowerCase().includes(gallerySearch.toLowerCase());
                      return matchesCategory && matchesSearch;
                    })
                    .map((image, index) => (
                      <div
                        key={index}
                        className="group relative overflow-hidden rounded-lg cursor-pointer aspect-video"
                      >
                        <img
                          src={image.url}
                          alt={image.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="absolute bottom-0 left-0 right-0 p-4">
                            <Badge className="mb-2 bg-cartaai-red">{image.category}</Badge>
                            <h3 className="text-white font-semibold">{image.title}</h3>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>

                {/* No Results Message */}
                {[
                  {
                    url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop",
                    title: "Restaurant Interior",
                    category: "Ambiance"
                  },
                  {
                    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
                    title: "Dining Area",
                    category: "Ambiance"
                  },
                  {
                    url: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&h=400&fit=crop",
                    title: "Signature Sushi Platter",
                    category: "Food"
                  },
                  {
                    url: "https://images.unsplash.com/photo-1563612116625-3012372fccce?w=600&h=400&fit=crop",
                    title: "Fresh Sashimi",
                    category: "Food"
                  },
                  {
                    url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop",
                    title: "Ramen Bowl",
                    category: "Food"
                  },
                  {
                    url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&h=400&fit=crop",
                    title: "Bar Area",
                    category: "Ambiance"
                  },
                  {
                    url: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&h=400&fit=crop",
                    title: "Chef's Special",
                    category: "Food"
                  },
                  {
                    url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
                    title: "Outdoor Seating",
                    category: "Ambiance"
                  },
                  {
                    url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
                    title: "Dessert Selection",
                    category: "Food"
                  }
                ].filter((image) => {
                  const matchesCategory = galleryFilter === 'All' || image.category === galleryFilter;
                  const matchesSearch = image.title.toLowerCase().includes(gallerySearch.toLowerCase());
                  return matchesCategory && matchesSearch;
                }).length === 0 && (
                    <div className="col-span-full text-center py-12">
                      <p className="text-gray-500 text-lg">No images found matching your search.</p>
                      <Button
                        onClick={() => {
                          setGallerySearch('');
                          setGalleryFilter('All');
                        }}
                        variant="outline"
                        className="mt-4"
                      >
                        Clear Filters
                      </Button>
                    </div>
                  )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="promotions">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  id: 1,
                  title: "Lunch Special",
                  description: "Get 20% off on all lunch items between 11 AM and 2 PM.",
                  code: "LUNCH20",
                  validUntil: "2024-12-31",
                  image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=300&fit=crop"
                },
                {
                  id: 2,
                  title: "Family Feast Bundle",
                  description: "Order a family bundle and get a free dessert of your choice.",
                  code: "FAMILYFUN",
                  validUntil: "2024-11-30",
                  image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&h=300&fit=crop"
                },
                {
                  id: 3,
                  title: "Happy Hour Drinks",
                  description: "Buy 1 Get 1 Free on all beverages during Happy Hour (5 PM - 7 PM).",
                  code: "HAPPYHOUR",
                  validUntil: "2024-12-15",
                  image: "https://images.unsplash.com/photo-1514362545857-3bc16549766b?w=500&h=300&fit=crop"
                }
              ].map((promo) => (
                <Card key={promo.id} className="glass-container overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={promo.image}
                      alt={promo.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-cartaai-red text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
                      Promo
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl text-cartaai-white">{promo.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{promo.description}</p>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">Code</p>
                        <p className="font-mono font-bold text-cartaai-red text-lg">{promo.code}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500 uppercase font-semibold">Valid Until</p>
                        <p className="text-sm font-medium text-gray-700">{promo.validUntil}</p>
                      </div>
                    </div>
                    <Button className="w-full mt-4 bg-cartaai-red hover:bg-cartaai-red/90">
                      Apply Promo
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="contact">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Contact Information */}
              <Card className="glass-container">
                <CardHeader>
                  <CardTitle className="text-cartaai-white">Contact Information</CardTitle>
                  <p className="text-gray-600 text-sm">Get in touch with us</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Restaurant Details */}
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-cartaai-red mt-1" />
                      <div>
                        <h3 className="font-semibold text-gray-900">Address</h3>
                        <p className="text-gray-600">{restaurant.location}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-cartaai-red mt-1" />
                      <div>
                        <h3 className="font-semibold text-gray-900">Phone</h3>
                        <p className="text-gray-600">{restaurant.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-cartaai-red mt-1" />
                      <div>
                        <h3 className="font-semibold text-gray-900">Opening Hours</h3>
                        <div className="text-gray-600 text-sm space-y-1">
                          {Object.entries(restaurant.openingHours).map(([day, hours]) => (
                            <div key={day} className="flex justify-between">
                              <span className="capitalize font-medium">{day}:</span>
                              <span>{hours}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Map */}
                  <div className="rounded-lg overflow-hidden h-64">
                    <img
                      src="/map.png"
                      alt="Restaurant Location Map"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Contact Form */}
              <Card className="glass-container">
                <CardHeader>
                  <CardTitle className="text-cartaai-white">Send us a Message</CardTitle>
                  <p className="text-gray-600 text-sm">Have a question? We'd love to hear from you</p>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4" onSubmit={(e) => {
                    e.preventDefault();
                    alert('Thank you for your inquiry! We will get back to you soon.');
                    e.target.reset();
                  }}>
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cartaai-red"
                        placeholder="Your name"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cartaai-red"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-900 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cartaai-red"
                        placeholder="+265 XXX XXX XXX"
                      />
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-900 mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cartaai-red"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="reservation">Reservation Question</option>
                        <option value="menu">Menu Question</option>
                        <option value="catering">Catering Services</option>
                        <option value="feedback">Feedback</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-900 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cartaai-red resize-none"
                        placeholder="Tell us how we can help you..."
                      />
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      className="w-full bg-cartaai-red hover:bg-cartaai-red/90"
                    >
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="reviews">
            <ReviewsSection restaurantId={restaurant.id} />
          </TabsContent>
        </Tabs>
      </div>

      <CustomerFooter />
    </div>
  );
};

export default RestaurantDetails;
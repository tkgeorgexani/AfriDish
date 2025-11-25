import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Minus, ShoppingCart, Calendar, Clock, Truck, Store, Loader2, Search, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import FoodModal from '../FoodModal';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const MenuSection = ({ groupedMenuItems, addToCart, cart, removeFromCart, getTotalPrice, restaurant, updateQuantity, clearCart }) => {
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [orderType, setOrderType] = useState('walkin'); // 'delivery' or 'walkin'
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [menuSearch, setMenuSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleItemClick = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleAddToCart = (item) => {
    addToCart(item);
    setIsModalOpen(false);
  };

  // Generate time slots (every 30 minutes from 11:00 AM to 9:00 PM)
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 11; hour <= 21; hour++) {
      for (let minute of [0, 30]) {
        if (hour === 21 && minute === 30) break;
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const period = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour > 12 ? hour - 12 : hour;
        slots.push({
          value: time,
          label: `${displayHour}:${minute.toString().padStart(2, '0')} ${period}`
        });
      }
    }
    return slots;
  };

  const ReservationSummary = () => (
    <div className="space-y-4">
      {cart.length === 0 ? (
        <p className="text-gray-500 text-center py-8">Your reservation is empty</p>
      ) : (
        <>
          {/* Order Type Selection */}
          <div className="space-y-3 pb-4 border-b">
            <Label className="text-sm font-semibold text-gray-900">Order Type</Label>
            <RadioGroup value={orderType} onValueChange={setOrderType} className="space-y-2">
              <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value="walkin" id="walkin" />
                <Label htmlFor="walkin" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Store className="h-4 w-4 text-cartaai-red" />
                  <div>
                    <p className="font-medium">Walk-in / Dine-in</p>
                    <p className="text-xs text-gray-500">Reserve and dine at restaurant</p>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value="delivery" id="delivery" />
                <Label htmlFor="delivery" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Truck className="h-4 w-4 text-cartaai-red" />
                  <div>
                    <p className="font-medium">Delivery</p>
                    <p className="text-xs text-gray-500">Pre-order for delivery</p>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Date Selection */}
          <div className="space-y-2">
            <Label htmlFor="date" className="text-sm font-semibold text-gray-900 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-cartaai-red" />
              Select Date
            </Label>
            <input
              type="date"
              id="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-cartaai-red"
            />
          </div>

          {/* Time Selection */}
          <div className="space-y-2">
            <Label htmlFor="time" className="text-sm font-semibold text-gray-900 flex items-center gap-2">
              <Clock className="h-4 w-4 text-cartaai-red" />
              Select Time
            </Label>
            <select
              id="time"
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-cartaai-red"
            >
              <option value="">Choose a time</option>
              {generateTimeSlots().map((slot) => (
                <option key={slot.value} value={slot.value}>
                  {slot.label}
                </option>
              ))}
            </select>
          </div>

          {/* Cart Items */}
          <div className="space-y-3 pt-4 border-t">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-semibold text-gray-900">Your Items</Label>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-red-500 hover:text-red-600 hover:bg-red-50 h-auto py-1 px-2"
                onClick={clearCart}
              >
                Clear All
              </Button>
            </div>
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{item.name}</h4>
                  <p className="text-sm text-gray-600">MWK {(item.price * 1000).toFixed(0)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => {
                      if (item.quantity > 1) {
                        updateQuantity(item.id, -1);
                      } else {
                        removeFromCart(item.id);
                      }
                    }}
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => updateQuantity(item.id, 1)}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between items-center font-bold text-lg">
              <span>Total:</span>
              <span>MWK {(getTotalPrice() * 1000).toFixed(0)}</span>
            </div>

            <Button
              className="w-full mt-4 bg-cartaai-red hover:bg-cartaai-red/90"
              disabled={!selectedDate || !selectedTime || isLoading}
              onClick={async () => {
                if (selectedDate && selectedTime && !isLoading) {
                  setIsLoading(true);
                  // Simulate a brief loading state for better UX
                  setTimeout(() => {
                    navigate('/reservation/checkout', {
                      state: {
                        cart,
                        orderType,
                        selectedDate,
                        selectedTime,
                        restaurant
                      }
                    });
                  }, 500);
                }
              }}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                !selectedDate || !selectedTime ? 'Select Date & Time' : 'Complete Reservation'
              )}
            </Button>

            {(!selectedDate || !selectedTime) && (
              <p className="text-xs text-gray-500 text-center mt-2">
                Please select date and time to continue
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Menu Items */}
      <div className="lg:col-span-2 space-y-6">
        {/* Search and Filter Section */}
        <Card className="glass-container">
          <CardContent className="p-4 space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search menu items..."
                value={menuSearch}
                onChange={(e) => setMenuSearch(e.target.value)}
                className="pl-10 pr-10"
              />
              {menuSearch && (
                <button
                  onClick={() => setMenuSearch('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Category Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {['All', ...Object.keys(groupedMenuItems)].map((category) => (
                <Button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  className={selectedCategory === category ? 'bg-cartaai-red hover:bg-cartaai-red/90' : ''}
                >
                  {category}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Menu Items by Category */}
        {Object.entries(groupedMenuItems)
          .filter(([category]) => selectedCategory === 'All' || category === selectedCategory)
          .map(([category, items]) => {
            const filteredItems = items.filter((item) =>
              item.name.toLowerCase().includes(menuSearch.toLowerCase()) ||
              item.description.toLowerCase().includes(menuSearch.toLowerCase())
            );

            if (filteredItems.length === 0) return null;

            return (
              <div key={category}>
                <h2 className="text-2xl font-bold text-cartaai-white mb-4">{category}</h2>
                <div className="grid gap-4">
                  {filteredItems.map((item) => (
                    <Card
                      key={item.id}
                      className="cursor-pointer hover:shadow-md transition-shadow glass-container"
                      onClick={() => handleItemClick(item)}
                    >
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                            <img
                              src={restaurant?.image || "/placeholder.svg"}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="font-semibold text-cartaai-white">{item.name}</h3>
                              {item.popular && (
                                <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                                  Popular
                                </Badge>
                              )}
                            </div>

                            <p className="text-gray-600 text-sm mb-3">{item.description}</p>

                            <div className="flex items-center justify-between">
                              <span className="font-bold text-lg text-cartaai-white">
                                MWK {(item.price * 1000).toFixed(0)}
                              </span>

                              <Button
                                size="sm"
                                className="bg-cartaai-red hover:bg-cartaai-red/90"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  addToCart(item);
                                }}
                              >
                                <Plus className="h-4 w-4 mr-1" />
                                Add
                              </Button>
                            </div>

                            {item.allergens && item.allergens.length > 0 && (
                              <div className="mt-2">
                                <p className="text-xs text-gray-500">
                                  Contains: {item.allergens.join(', ')}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}

        {/* No Results Message */}
        {Object.entries(groupedMenuItems)
          .filter(([category]) => selectedCategory === 'All' || category === selectedCategory)
          .every(([, items]) =>
            items.filter((item) =>
              item.name.toLowerCase().includes(menuSearch.toLowerCase()) ||
              item.description.toLowerCase().includes(menuSearch.toLowerCase())
            ).length === 0
          ) && (
            <Card className="glass-container">
              <CardContent className="p-12 text-center">
                <p className="text-gray-500 text-lg mb-4">No menu items found matching your search.</p>
                <Button
                  onClick={() => {
                    setMenuSearch('');
                    setSelectedCategory('All');
                  }}
                  variant="outline"
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          )}
      </div>

      {/* Reservation Sidebar */}
      <div className="lg:block hidden">
        <Card className="sticky top-24 glass-container">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-cartaai-white">
              <ShoppingCart className="h-5 w-5" />
              Your Reservation ({cart.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ReservationSummary />
          </CardContent>
        </Card>
      </div>

      {/* Mobile Reservation Sheet */}
      <div className="lg:hidden fixed bottom-4 right-4 z-50">
        <Sheet>
          <SheetTrigger asChild>
            <Button className="rounded-full w-14 h-14 bg-cartaai-red hover:bg-cartaai-red/90 shadow-lg">
              <ShoppingCart className="h-6 w-6" />
              {cart.length > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-white text-cartaai-red min-w-[1.5rem] h-6">
                  {cart.length}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Your Reservation ({cart.length})</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <ReservationSummary />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Food Detail Modal */}
      <FoodModal
        product={selectedItem}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        addToCart={handleAddToCart}
        restaurant={restaurant}
      />
    </div>
  );
};

export default MenuSection;
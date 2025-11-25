import { useNavigate } from 'react-router-dom';
import { Clock, Star, MapPin } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const RestaurantCard = ({ restaurant }) => {
  const navigate = useNavigate();

  const handleViewMenu = () => {
    navigate(`/restaurant/${restaurant.id}`);
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer glass-container">
      <div className="relative">
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          className="w-full h-48 object-cover"
        />
        {restaurant.featured && (
          <Badge className="absolute top-2 left-2 bg-cartaai-red text-white">
            Featured
          </Badge>
        )}
        <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${
          restaurant.isOpen 
            ? 'bg-green-500 text-white' 
            : 'bg-red-500 text-white'
        }`}>
          {restaurant.isOpen ? 'Open' : 'Closed'}
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-cartaai-white">{restaurant.name}</h3>
          <span className="text-sm font-medium text-gray-500">{restaurant.priceRange}</span>
        </div>
        
        <p className="text-gray-600 text-sm mb-3">{restaurant.cuisine}</p>
        
        <div className="flex items-center gap-4 mb-3 text-sm text-gray-500">
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-500 mr-1" />
            <span className="font-medium">{restaurant.rating}</span>
            <span className="ml-1">({restaurant.reviewCount})</span>
          </div>
          
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            <span>{restaurant.deliveryTime}</span>
          </div>
        </div>
        
        <div className="flex items-center mb-4 text-sm text-gray-500">
          <MapPin className="h-4 w-4 mr-1" />
          <span>{restaurant.location}</span>
        </div>
        
        <Button 
          onClick={handleViewMenu}
          className="w-full bg-cartaai-red hover:bg-cartaai-red/90 text-white"
          disabled={!restaurant.isOpen}
        >
          {restaurant.isOpen ? 'View Menu & Reserve' : 'Currently Closed'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default RestaurantCard;
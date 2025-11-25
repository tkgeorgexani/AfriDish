import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MapPin, Store, Truck, CreditCard, Smartphone, Building2, CheckCircle2, Tag, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import CustomerNav from '@/components/customer/CustomerNav';
import CustomerFooter from '@/components/customer/CustomerFooter';

const ReservationCheckout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { cart, orderType, selectedDate, selectedTime, restaurant } = location.state || {};

    const [paymentMethod, setPaymentMethod] = useState('card');
    const [cardNumber, setCardNumber] = useState('');
    const [cardName, setCardName] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [cvv, setCvv] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [selectedPromotion, setSelectedPromotion] = useState(null);
    const [promoCode, setPromoCode] = useState('');
    const [showPromotions, setShowPromotions] = useState(false);

    // Mock promotions data - in real app this would come from backend/restaurant data
    const availablePromotions = [
        {
            id: 1,
            title: "Lunch Special",
            description: "Get 20% off on all lunch items between 11 AM and 2 PM.",
            code: "LUNCH20",
            discount: 20,
            type: "percentage",
            validUntil: "2024-12-31",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=300&fit=crop"
        },
        {
            id: 2,
            title: "Family Feast Bundle",
            description: "Get MWK 5,000 off on orders above MWK 30,000.",
            code: "FAMILYFUN",
            discount: 5,
            type: "fixed",
            validUntil: "2024-11-30",
            image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&h=300&fit=crop"
        },
        {
            id: 3,
            title: "Happy Hour Drinks",
            description: "Buy 1 Get 1 Free on all beverages during Happy Hour (5 PM - 7 PM).",
            code: "HAPPYHOUR",
            discount: 15,
            type: "percentage",
            validUntil: "2024-12-15",
            image: "https://images.unsplash.com/photo-1514362545857-3bc16549766b?w=500&h=300&fit=crop"
        }
    ];

    if (!cart || !restaurant) {
        navigate('/restaurants');
        return null;
    }

    const getTotalPrice = () => {
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    const getDiscount = () => {
        if (!selectedPromotion) return 0;

        const subtotal = getTotalPrice();
        if (selectedPromotion.type === 'percentage') {
            return (subtotal * selectedPromotion.discount) / 100;
        } else {
            return selectedPromotion.discount;
        }
    };

    const getFinalTotal = () => {
        const subtotal = getTotalPrice();
        const serviceFee = subtotal * 0.05;
        const deliveryFee = orderType === 'delivery' ? 2 : 0;
        const discount = getDiscount();
        return subtotal + serviceFee + deliveryFee - discount;
    };

    const applyPromotion = (promo) => {
        setSelectedPromotion(promo);
        setPromoCode(promo.code);
        setShowPromotions(false);
    };

    const removePromotion = () => {
        setSelectedPromotion(null);
        setPromoCode('');
    };

    const applyPromoCode = () => {
        const promo = availablePromotions.find(p => p.code.toUpperCase() === promoCode.toUpperCase());
        if (promo) {
            setSelectedPromotion(promo);
            alert(`Promotion "${promo.title}" applied successfully!`);
        } else {
            alert('Invalid promo code. Please try again.');
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    };

    const formatTime = (timeString) => {
        const [hours, minutes] = timeString.split(':');
        const hour = parseInt(hours);
        const period = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour > 12 ? hour - 12 : hour;
        return `${displayHour}:${minutes} ${period}`;
    };

    const handleCompletePayment = () => {
        // Here you would integrate with payment gateway
        // For now, we'll just show a success message and navigate
        alert('Reservation confirmed! You will receive a confirmation email shortly.');
        navigate('/reservations');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <CustomerNav />

            <div className="pt-24 pb-12">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    {/* Header */}
                    <div className="mb-8">
                        <Button
                            onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                            variant="ghost"
                            className="mb-4 flex items-center gap-2"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Menu
                        </Button>
                        <h1 className="text-3xl font-bold text-gray-900">Complete Your Reservation</h1>
                        <p className="text-gray-600 mt-2">Review your order and complete payment</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Side - Booking Summary */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Restaurant Info */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <MapPin className="h-5 w-5 text-cartaai-red" />
                                        Restaurant Details
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex gap-4">
                                        <img
                                            src={restaurant.image}
                                            alt={restaurant.name}
                                            className="w-20 h-20 rounded-lg object-cover"
                                        />
                                        <div>
                                            <h3 className="font-semibold text-lg">{restaurant.name}</h3>
                                            <p className="text-gray-600 text-sm">{restaurant.location}</p>
                                            <p className="text-gray-600 text-sm">{restaurant.phone}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Reservation Details */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Calendar className="h-5 w-5 text-cartaai-red" />
                                        Reservation Details
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                        {orderType === 'walkin' ? (
                                            <Store className="h-5 w-5 text-cartaai-red" />
                                        ) : (
                                            <Truck className="h-5 w-5 text-cartaai-red" />
                                        )}
                                        <div>
                                            <p className="font-medium">
                                                {orderType === 'walkin' ? 'Dine-in Reservation' : 'Delivery Order'}
                                            </p>
                                            <p className="text-sm text-gray-600">
                                                {orderType === 'walkin' ? 'Table reservation at restaurant' : 'Pre-order for delivery'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                            <Calendar className="h-5 w-5 text-cartaai-red" />
                                            <div>
                                                <p className="text-xs text-gray-500">Date</p>
                                                <p className="font-medium">{formatDate(selectedDate)}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                                            <Clock className="h-5 w-5 text-cartaai-red" />
                                            <div>
                                                <p className="text-xs text-gray-500">Time</p>
                                                <p className="font-medium">{formatTime(selectedTime)}</p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Order Items */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Your Order</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {cart.map((item, index) => (
                                            <div key={index} className="flex justify-between items-center py-3 border-b last:border-0">
                                                <div>
                                                    <h4 className="font-medium">{item.name}</h4>
                                                    <p className="text-sm text-gray-600">{item.description}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-semibold">MWK {(item.price * 1000).toFixed(0)}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Promotions Section */}
                                    <div className="mt-6 pt-4 border-t">
                                        <div className="flex items-center justify-between mb-3">
                                            <h3 className="font-semibold flex items-center gap-2">
                                                <Tag className="h-4 w-4 text-cartaai-red" />
                                                Promotions
                                            </h3>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setShowPromotions(!showPromotions)}
                                                className="text-cartaai-red border-cartaai-red hover:bg-cartaai-red/10"
                                            >
                                                {showPromotions ? 'Hide' : 'View Available'}
                                            </Button>
                                        </div>

                                        {/* Promo Code Input */}
                                        <div className="flex gap-2 mb-3">
                                            <Input
                                                placeholder="Enter promo code"
                                                value={promoCode}
                                                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                                                className="flex-1"
                                            />
                                            <Button
                                                onClick={applyPromoCode}
                                                className="bg-cartaai-red hover:bg-cartaai-red/90"
                                            >
                                                Apply
                                            </Button>
                                        </div>

                                        {/* Selected Promotion Display */}
                                        {selectedPromotion && (
                                            <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                                                <div className="flex items-center gap-2">
                                                    <Tag className="h-4 w-4 text-green-600" />
                                                    <div>
                                                        <p className="text-sm font-medium text-green-900">{selectedPromotion.title}</p>
                                                        <p className="text-xs text-green-700">{selectedPromotion.code}</p>
                                                    </div>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={removePromotion}
                                                    className="h-8 w-8 p-0 hover:bg-green-100"
                                                >
                                                    <X className="h-4 w-4 text-green-600" />
                                                </Button>
                                            </div>
                                        )}

                                        {/* Available Promotions Modal */}
                                        {showPromotions && (
                                            <div className="mt-3 space-y-2 max-h-96 overflow-y-auto">
                                                {availablePromotions.map((promo) => (
                                                    <div
                                                        key={promo.id}
                                                        className="p-3 border rounded-lg hover:border-cartaai-red cursor-pointer transition-all"
                                                        onClick={() => applyPromotion(promo)}
                                                    >
                                                        <div className="flex items-start gap-3">
                                                            <img
                                                                src={promo.image}
                                                                alt={promo.title}
                                                                className="w-16 h-16 rounded object-cover"
                                                            />
                                                            <div className="flex-1">
                                                                <h4 className="font-semibold text-sm">{promo.title}</h4>
                                                                <p className="text-xs text-gray-600 mt-1">{promo.description}</p>
                                                                <div className="flex items-center justify-between mt-2">
                                                                    <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded">
                                                                        {promo.code}
                                                                    </span>
                                                                    <span className="text-xs text-gray-500">
                                                                        Valid until {promo.validUntil}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-6 pt-4 border-t space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Subtotal</span>
                                            <span>MWK {(getTotalPrice() * 1000).toFixed(0)}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Service Fee</span>
                                            <span>MWK {(getTotalPrice() * 0.05 * 1000).toFixed(0)}</span>
                                        </div>
                                        {orderType === 'delivery' && (
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-600">Delivery Fee</span>
                                                <span>MWK 2,000</span>
                                            </div>
                                        )}
                                        {selectedPromotion && (
                                            <div className="flex justify-between text-sm text-green-600">
                                                <span className="font-medium">Discount ({selectedPromotion.code})</span>
                                                <span className="font-medium">- MWK {(getDiscount() * 1000).toFixed(0)}</span>
                                            </div>
                                        )}
                                        <div className="flex justify-between text-lg font-bold pt-2 border-t">
                                            <span>Total</span>
                                            <span className="text-cartaai-red">
                                                MWK {(getFinalTotal() * 1000).toFixed(0)}
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right Side - Payment Options */}
                        <div className="lg:col-span-1">
                            <Card className="sticky top-24">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <CreditCard className="h-5 w-5 text-cartaai-red" />
                                        Payment Method
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    {/* Payment Method Selection */}
                                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                                        <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                                            <RadioGroupItem value="card" id="card" />
                                            <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                                                <CreditCard className="h-4 w-4 text-cartaai-red" />
                                                <span>Credit/Debit Card</span>
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                                            <RadioGroupItem value="mobile" id="mobile" />
                                            <Label htmlFor="mobile" className="flex items-center gap-2 cursor-pointer flex-1">
                                                <Smartphone className="h-4 w-4 text-cartaai-red" />
                                                <span>Mobile Money</span>
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                                            <RadioGroupItem value="cash" id="cash" />
                                            <Label htmlFor="cash" className="flex items-center gap-2 cursor-pointer flex-1">
                                                <Building2 className="h-4 w-4 text-cartaai-red" />
                                                <span>Pay at Restaurant</span>
                                            </Label>
                                        </div>
                                    </RadioGroup>

                                    {/* Card Payment Form */}
                                    {paymentMethod === 'card' && (
                                        <div className="space-y-4 pt-4 border-t">
                                            <div>
                                                <Label htmlFor="cardNumber">Card Number</Label>
                                                <Input
                                                    id="cardNumber"
                                                    placeholder="1234 5678 9012 3456"
                                                    value={cardNumber}
                                                    onChange={(e) => setCardNumber(e.target.value)}
                                                    maxLength={19}
                                                />
                                            </div>
                                            <div>
                                                <Label htmlFor="cardName">Cardholder Name</Label>
                                                <Input
                                                    id="cardName"
                                                    placeholder="John Doe"
                                                    value={cardName}
                                                    onChange={(e) => setCardName(e.target.value)}
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <Label htmlFor="expiry">Expiry Date</Label>
                                                    <Input
                                                        id="expiry"
                                                        placeholder="MM/YY"
                                                        value={expiryDate}
                                                        onChange={(e) => setExpiryDate(e.target.value)}
                                                        maxLength={5}
                                                    />
                                                </div>
                                                <div>
                                                    <Label htmlFor="cvv">CVV</Label>
                                                    <Input
                                                        id="cvv"
                                                        placeholder="123"
                                                        value={cvv}
                                                        onChange={(e) => setCvv(e.target.value)}
                                                        maxLength={3}
                                                        type="password"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Mobile Money Form */}
                                    {paymentMethod === 'mobile' && (
                                        <div className="space-y-4 pt-4 border-t">
                                            <div>
                                                <Label htmlFor="mobileNumber">Mobile Number</Label>
                                                <Input
                                                    id="mobileNumber"
                                                    placeholder="+265 XXX XXX XXX"
                                                    value={mobileNumber}
                                                    onChange={(e) => setMobileNumber(e.target.value)}
                                                />
                                            </div>
                                            <p className="text-xs text-gray-600">
                                                You will receive a prompt on your phone to complete the payment
                                            </p>
                                        </div>
                                    )}

                                    {/* Pay at Restaurant */}
                                    {paymentMethod === 'cash' && (
                                        <div className="pt-4 border-t">
                                            <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
                                                <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5" />
                                                <div>
                                                    <p className="text-sm font-medium text-blue-900">Pay when you arrive</p>
                                                    <p className="text-xs text-blue-700 mt-1">
                                                        You can pay with cash or card at the restaurant
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Complete Payment Button */}
                                    <Button
                                        className="w-full bg-cartaai-red hover:bg-cartaai-red/90 text-white"
                                        size="lg"
                                        onClick={handleCompletePayment}
                                    >
                                        {paymentMethod === 'cash' ? 'Confirm Reservation' : 'Complete Payment'}
                                    </Button>

                                    <p className="text-xs text-gray-500 text-center">
                                        By completing this reservation, you agree to our terms and conditions
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>

            <CustomerFooter />
        </div>
    );
};

export default ReservationCheckout;

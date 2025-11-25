import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Calendar, Clock, Users, CreditCard, CheckCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { createReservation, getAvailableTimeSlots, checkAvailability } from '@/services/reservationService';

const ReservationForm = ({ restaurant }) => {
  const [reservationData, setReservationData] = useState({
    date: '',
    time: '',
    guests: '2',
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
    paymentMethod: 'pay-at-restaurant'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [availabilityStatus, setAvailabilityStatus] = useState(null);

  const accessToken = useSelector(state => state.auth.accessToken);
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);


  const timeSlots = [
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
    '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
    '9:00 PM', '9:30 PM'
  ];

  const guestOptions = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'];

  // Fetch available time slots when date or guests change
  useEffect(() => {
    if (reservationData.date && reservationData.guests && restaurant.id) {
      fetchAvailableSlots();
    }
  }, [reservationData.date, reservationData.guests, restaurant.id]);

  // Check availability when time is selected
  useEffect(() => {
    if (reservationData.date && reservationData.time && reservationData.guests && restaurant.id) {
      checkTimeAvailability();
    }
  }, [reservationData.time]);

  const fetchAvailableSlots = async () => {
    try {
      setLoadingSlots(true);
      const response = await getAvailableTimeSlots(
        restaurant.id,
        reservationData.date,
        parseInt(reservationData.guests)
      );
      setAvailableSlots(response.data || timeSlots);
    } catch (error) {
      console.error('Error fetching available slots:', error);
      // Fallback to default time slots if API fails
      setAvailableSlots(timeSlots);
    } finally {
      setLoadingSlots(false);
    }
  };

  const checkTimeAvailability = async () => {
    try {
      const response = await checkAvailability(
        restaurant.id,
        reservationData.date,
        reservationData.time,
        parseInt(reservationData.guests)
      );
      setAvailabilityStatus(response.data);
    } catch (error) {
      console.error('Error checking availability:', error);
      setAvailabilityStatus(null);
    }
  };


  const handleInputChange = (field, value) => {
    setReservationData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validation
    if (!reservationData.date || !reservationData.time || !reservationData.name || !reservationData.email || !reservationData.phone) {
      toast.error('Please fill in all required fields');
      setIsSubmitting(false);
      return;
    }

    // Check if time is still available
    if (availabilityStatus && !availabilityStatus.available) {
      toast.error('This time slot is no longer available. Please select another time.');
      setIsSubmitting(false);
      return;
    }

    try {
      const reservationPayload = {
        restaurantId: restaurant.id,
        date: reservationData.date,
        time: reservationData.time,
        guests: parseInt(reservationData.guests),
        customerName: reservationData.name,
        customerEmail: reservationData.email,
        customerPhone: reservationData.phone,
        specialRequests: reservationData.specialRequests,
        paymentMethod: reservationData.paymentMethod,
        status: 'pending'
      };

      // If user is authenticated, include access token
      const response = await createReservation(
        reservationPayload,
        isAuthenticated ? accessToken : null
      );

      toast.success('Reservation confirmed! You will receive a confirmation email shortly.', {
        duration: 5000,
        icon: '✅'
      });

      // Reset form
      setReservationData({
        date: '',
        time: '',
        guests: '2',
        name: '',
        email: '',
        phone: '',
        specialRequests: '',
        paymentMethod: 'pay-at-restaurant'
      });
      setAvailabilityStatus(null);

    } catch (error) {
      console.error('Error creating reservation:', error);
      toast.error(error.message || 'Failed to make reservation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Reservation Form */}
      <Card className="glass-container">
        <CardHeader>
          <CardTitle className="text-cartaai-white">Make a Reservation</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-cartaai-white">Date *</Label>
                <Input
                  type="date"
                  min={today}
                  value={reservationData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  className="glass-input"
                  required
                />
              </div>

              <div>
                <Label className="text-cartaai-white">Time *</Label>
                <Select value={reservationData.time} onValueChange={(value) => handleInputChange('time', value)}>
                  <SelectTrigger className="glass-input">
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map(time => (
                      <SelectItem key={time} value={time}>{time}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Availability Status Indicator */}
            {availabilityStatus && reservationData.time && (
              <div className={`p-3 rounded-lg flex items-center gap-2 ${availabilityStatus.available
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
                }`}>
                {availabilityStatus.available ? (
                  <>
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-green-700 font-medium">
                      This time slot is available!
                    </span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-5 w-5 text-red-600" />
                    <span className="text-red-700 font-medium">
                      This time slot is fully booked. Please select another time.
                    </span>
                  </>
                )}
              </div>
            )}

            {/* Number of Guests */}
            <div>
              <Label className="text-cartaai-white">Number of Guests *</Label>
              <Select value={reservationData.guests} onValueChange={(value) => handleInputChange('guests', value)}>
                <SelectTrigger className="glass-input">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {guestOptions.map(num => (
                    <SelectItem key={num} value={num}>{num} {num === '1' ? 'guest' : 'guests'}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="font-semibold text-cartaai-white">Contact Information</h3>

              <div>
                <Label className="text-cartaai-white">Full Name *</Label>
                <Input
                  value={reservationData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="glass-input"
                  placeholder="Your full name"
                  required
                />
              </div>

              <div>
                <Label className="text-cartaai-white">Email *</Label>
                <Input
                  type="email"
                  value={reservationData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="glass-input"
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div>
                <Label className="text-cartaai-white">Phone Number *</Label>
                <Input
                  type="tel"
                  value={reservationData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="glass-input"
                  placeholder="+1 (555) 123-4567"
                  required
                />
              </div>
            </div>

            {/* Special Requests */}
            <div>
              <Label className="text-cartaai-white">Special Requests</Label>
              <Textarea
                value={reservationData.specialRequests}
                onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                className="glass-input"
                placeholder="Any dietary restrictions, allergies, or special occasions..."
                rows={3}
              />
            </div>

            {/* Payment Options */}
            <div>
              <Label className="text-cartaai-white mb-3 block">Payment Option</Label>
              <RadioGroup
                value={reservationData.paymentMethod}
                onValueChange={(value) => handleInputChange('paymentMethod', value)}
                className="space-y-3"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="pay-at-restaurant" id="pay-at-restaurant" />
                  <Label htmlFor="pay-at-restaurant" className="text-cartaai-white">
                    Pay at Restaurant
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="pay-now" id="pay-now" />
                  <Label htmlFor="pay-now" className="text-cartaai-white">
                    Pay Now (Credit Card)
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <Button
              type="submit"
              className="w-full bg-cartaai-red hover:bg-cartaai-red/90"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Making Reservation...' : 'Confirm Reservation'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Reservation Summary */}
      <Card className="glass-container">
        <CardHeader>
          <CardTitle className="text-cartaai-white">Reservation Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-gray-500" />
            <div>
              <p className="font-medium text-cartaai-white">
                {reservationData.date ? new Date(reservationData.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                }) : 'Select a date'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-gray-500" />
            <div>
              <p className="font-medium text-cartaai-white">
                {reservationData.time || 'Select a time'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 text-gray-500" />
            <div>
              <p className="font-medium text-cartaai-white">
                {reservationData.guests} {reservationData.guests === '1' ? 'guest' : 'guests'}
              </p>
            </div>
          </div>

          <div className="border-t pt-4 mt-4">
            <h4 className="font-semibold text-cartaai-white mb-2">Restaurant Details</h4>
            <p className="text-sm text-gray-600">{restaurant.name}</p>
            <p className="text-sm text-gray-600">{restaurant.location}</p>
            <p className="text-sm text-gray-600">{restaurant.phone}</p>
          </div>

          <div className="border-t pt-4 mt-4">
            <h4 className="font-semibold text-cartaai-white mb-2">Cancellation Policy</h4>
            <p className="text-sm text-gray-600">
              Free cancellation up to 2 hours before your reservation time.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReservationForm;
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";

const BusinessRegister = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    mode: "onChange",
    defaultValues: {
      scheduleType: 'daily',
      dailyOpen: '08:00 AM',
      dailyClose: '10:00 PM',
      weekdayOpen: '08:00 AM',
      weekdayClose: '10:00 PM',
      weekendOpen: '09:00 AM',
      weekendClose: '11:00 PM'
    }
  });

  const totalSteps = 6;

  const steps = [
    { number: 1, title: "Business Information" },
    { number: 2, title: "Contact & Location" },
    { number: 3, title: "Operations" },
    { number: 4, title: "Business Branding" },
    { number: 5, title: "Payment Details" },
    { number: 6, title: "Account Setup" }
  ];

  const businessCategories = [
    'Restaurant', 'Café', 'Fast Food', 'Fine Dining', 'Bar & Grill', 'Lodge', 'Catering', 'Bakery'
  ];

  const serviceOptions = [
    { id: 'dineIn', label: 'Dine-in' },
    { id: 'takeaway', label: 'Takeaway' },
    { id: 'delivery', label: 'Delivery' },
    { id: 'reservations', label: 'Reservations' }
  ];

  const malawiDistricts = [
    "Balaka", "Blantyre", "Chikwawa", "Chiradzulu", "Chitipa", "Dedza", "Dowa", "Karonga",
    "Kasungu", "Likoma", "Lilongwe", "Machinga", "Mangochi", "Mchinji", "Mulanje", "Mwanza",
    "Mzimba", "Neno", "Ntcheu", "Ntchisi", "Nkhatabay", "Nkhotakota", "Nsanje", "Phalombe",
    "Rumphi", "Salima", "Thyolo", "Zomba"
  ];

  const timeSlots = [
    "06:00 AM", "06:30 AM", "07:00 AM", "07:30 AM", "08:00 AM", "08:30 AM", "09:00 AM", "09:30 AM",
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM",
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM",
    "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM", "08:30 PM", "09:00 PM", "09:30 PM",
    "10:00 PM", "10:30 PM", "11:00 PM", "11:30 PM", "12:00 AM", "24 Hours", "Closed"
  ];

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const onSubmit = async (data) => {
    if (currentStep === totalSteps) {
      try {
        setIsLoading(true);
        console.log('Business registration data:', data);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        setIsLoading(false);
        setIsSuccess(true);

        // Start countdown
        const timer = setInterval(() => {
          setCountdown((prev) => {
            if (prev <= 1) {
              clearInterval(timer);
              navigate('/');
              return 0;
            }
            return prev - 1;
          });
        }, 1000);

      } catch (error) {
        setIsLoading(false);
        toast.error('Registration failed. Please try again.');
      }
    } else {
      nextStep();
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Business Name *</Label>
              <Input
                {...register('businessName', { required: 'Business name is required' })}
                className="h-11"
                placeholder="e.g., Mama's Kitchen"
              />
              {errors.businessName && (
                <p className="text-sm text-red-500">{errors.businessName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">Business Category *</Label>
              <select
                {...register('businessCategory', { required: 'Please select a category' })}
                className="w-full h-11 px-3 py-2 border border-gray-300 rounded-md bg-white"
              >
                <option value="">Select category</option>
                {businessCategories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              {errors.businessCategory && (
                <p className="text-sm text-red-500">{errors.businessCategory.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-600">Business Registration Number</Label>
                <Input
                  {...register('registrationNumber')}
                  className="h-11"
                  placeholder="Optional"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-600">TIN Number</Label>
                <Input
                  {...register('tinNumber')}
                  className="h-11"
                  placeholder="Optional"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Owner/Manager Full Name *</Label>
              <Input
                {...register('ownerName', { required: 'Owner name is required' })}
                className="h-11"
                placeholder="Full name"
              />
              {errors.ownerName && (
                <p className="text-sm text-red-500">{errors.ownerName.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Phone Number *</Label>
                <Input
                  {...register('phone', { required: 'Phone number is required' })}
                  className="h-11"
                  placeholder="+265 991 234 567"
                />
                {errors.phone && (
                  <p className="text-sm text-red-500">{errors.phone.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium">Email Address *</Label>
                <Input
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address"
                    }
                  })}
                  type="email"
                  className="h-11"
                  placeholder="business@example.com"
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium">District *</Label>
                <select
                  {...register('district', { required: 'Please select a district' })}
                  className="w-full h-11 px-3 py-2 border border-gray-300 rounded-md bg-white"
                >
                  <option value="">Select District</option>
                  {malawiDistricts.map(district => (
                    <option key={district} value={district}>{district}</option>
                  ))}
                </select>
                {errors.district && (
                  <p className="text-sm text-red-500">{errors.district.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-600">Google Maps Link</Label>
                <Input
                  {...register('googleMapsLink')}
                  className="h-11"
                  placeholder="https://maps.google.com/..."
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">Physical Address / Area *</Label>
              <Textarea
                {...register('address', { required: 'Address is required' })}
                placeholder="Street name, Area, Landmark"
                rows={3}
              />
              {errors.address && (
                <p className="text-sm text-red-500">{errors.address.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-600">Website / Social Media</Label>
              <Input
                {...register('website')}
                className="h-11"
                placeholder="https://yourwebsite.com or Facebook page"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <Label className="text-sm font-medium">Opening Schedule *</Label>

              {/* Schedule Type Selection */}
              <div className="grid grid-cols-3 gap-3">
                {['daily', 'weekdays', 'custom'].map((type) => (
                  <label key={type} className={`
                    flex items-center justify-center px-3 py-2 border rounded-md cursor-pointer text-sm transition-all
                    ${watch('scheduleType') === type ? 'border-cartaai-red bg-red-50 text-cartaai-red font-medium' : 'border-gray-200 hover:border-gray-300'}
                  `}>
                    <input
                      type="radio"
                      {...register('scheduleType')}
                      value={type}
                      className="hidden"
                    />
                    {type === 'daily' && 'Every Day'}
                    {type === 'weekdays' && 'Mon-Fri / Sat-Sun'}
                    {type === 'custom' && 'Custom'}
                  </label>
                ))}
              </div>

              {/* Daily View */}
              {watch('scheduleType') === 'daily' && (
                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <Label className="text-xs text-gray-500 mb-1 block">Open</Label>
                    <select {...register('dailyOpen')} className="w-full h-11 border border-gray-300 rounded-md px-2 text-sm bg-white">
                      {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <span className="mt-6 text-gray-400">-</span>
                  <div className="flex-1">
                    <Label className="text-xs text-gray-500 mb-1 block">Close</Label>
                    <select {...register('dailyClose')} className="w-full h-11 border border-gray-300 rounded-md px-2 text-sm bg-white">
                      {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
              )}

              {/* Weekdays View */}
              {watch('scheduleType') === 'weekdays' && (
                <div className="space-y-4">
                  {/* Mon-Fri */}
                  <div className="space-y-1">
                    <Label className="text-xs font-medium text-gray-700">Weekdays (Mon-Fri)</Label>
                    <div className="flex items-center gap-2">
                      <select {...register('weekdayOpen')} className="flex-1 h-11 border border-gray-300 rounded-md px-2 text-sm bg-white">
                        {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      <span className="text-gray-400">-</span>
                      <select {...register('weekdayClose')} className="flex-1 h-11 border border-gray-300 rounded-md px-2 text-sm bg-white">
                        {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  {/* Sat-Sun */}
                  <div className="space-y-1">
                    <Label className="text-xs font-medium text-gray-700">Weekends (Sat-Sun)</Label>
                    <div className="flex items-center gap-2">
                      <select {...register('weekendOpen')} className="flex-1 h-11 border border-gray-300 rounded-md px-2 text-sm bg-white">
                        {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      <span className="text-gray-400">-</span>
                      <select {...register('weekendClose')} className="flex-1 h-11 border border-gray-300 rounded-md px-2 text-sm bg-white">
                        {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Custom View */}
              {watch('scheduleType') === 'custom' && (
                <Textarea
                  {...register('customHours')}
                  placeholder="e.g., Mon: 8am-5pm, Tue: Closed, Wed-Sun: 8am-10pm"
                  className="h-24"
                />
              )}
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium">Services Offered *</Label>
              <div className="grid grid-cols-2 gap-3">
                {serviceOptions.map(service => (
                  <div key={service.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={service.id}
                      {...register('services')}
                      value={service.id}
                    />
                    <Label htmlFor={service.id} className="text-sm font-normal cursor-pointer">
                      {service.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-600">Delivery Areas Covered</Label>
              <Textarea
                {...register('deliveryAreas')}
                placeholder="List areas where you deliver (if applicable)"
                rows={2}
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label className="text-sm font-medium">Business Logo</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors bg-gray-50">
                <div className="flex flex-col items-center justify-center">
                  <p className="text-sm text-gray-600 mb-3">Upload your business logo</p>
                  <Input
                    type="file"
                    {...register('logoFile')}
                    accept=".jpg,.jpeg,.png"
                    className="hidden"
                    id="logoFile"
                  />
                  <Label htmlFor="logoFile" className="cursor-pointer">
                    <Button type="button" variant="outline" className="h-9 text-sm">
                      Choose Image
                    </Button>
                  </Label>
                  <p className="text-xs text-gray-500 mt-2">JPG or PNG (Max 5MB)</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">Business Description *</Label>
              <Textarea
                {...register('description', {
                  required: 'Description is required',
                  minLength: { value: 20, message: 'Description must be at least 20 characters' }
                })}
                placeholder="Tell customers about your business, your cuisine, and what makes you special..."
                rows={5}
                className="resize-none"
              />
              {errors.description && (
                <p className="text-sm text-red-500">{errors.description.message}</p>
              )}
              <p className="text-xs text-gray-500 text-right">
                {watch('description')?.length || 0} characters
              </p>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label className="text-sm font-medium">Preferred Payout Method *</Label>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    {...register('payoutMethod', { required: 'Please select a payout method' })}
                    value="mobileMoney"
                  />
                  <span className="text-sm">Mobile Money (Airtel Money, TNM Mpamba)</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    {...register('payoutMethod', { required: 'Please select a payout method' })}
                    value="bankTransfer"
                  />
                  <span className="text-sm">Bank Transfer</span>
                </label>
              </div>
              {errors.payoutMethod && (
                <p className="text-sm text-red-500">{errors.payoutMethod.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">Payment Details *</Label>
              <Input
                {...register('paymentDetails', { required: 'Payment details are required' })}
                className="h-11"
                placeholder="Mobile money number or bank account details"
              />
              {errors.paymentDetails && (
                <p className="text-sm text-red-500">{errors.paymentDetails.message}</p>
              )}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Username *</Label>
              <Input
                {...register('username', { required: 'Username is required' })}
                className="h-11"
                placeholder="Choose a username"
              />
              {errors.username && (
                <p className="text-sm text-red-500">{errors.username.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Password *</Label>
                <Input
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 8,
                      message: 'Password must be at least 8 characters'
                    }
                  })}
                  type="password"
                  className="h-11"
                  placeholder="••••••••"
                />
                {errors.password && (
                  <p className="text-sm text-red-500">{errors.password.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium">Confirm Password *</Label>
                <Input
                  {...register('confirmPassword', {
                    required: 'Please confirm password',
                    validate: value =>
                      value === watch('password') || 'Passwords do not match'
                  })}
                  type="password"
                  className="h-11"
                  placeholder="••••••••"
                />
                {errors.confirmPassword && (
                  <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
                )}
              </div>
            </div>

            <div className="flex items-start space-x-2 pt-4">
              <Checkbox
                id="terms"
                {...register('agreeToTerms', { required: 'You must agree to continue' })}
                className="mt-1"
              />
              <Label htmlFor="terms" className="text-sm leading-relaxed cursor-pointer">
                I agree to the <a href="#" className="text-cartaai-red hover:underline">Terms & Conditions</a> and <a href="#" className="text-cartaai-red hover:underline">Privacy Policy</a>
              </Label>
            </div>
            {errors.agreeToTerms && (
              <p className="text-sm text-red-500">{errors.agreeToTerms.message}</p>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        <div className="w-16 h-16 border-4 border-cartaai-red border-t-transparent rounded-full animate-spin mb-4"></div>
        <h2 className="text-xl font-semibold text-gray-900">Processing Registration...</h2>
        <p className="text-gray-500 mt-2">Please wait while we set up your account</p>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6"
        >
          <Check className="w-12 h-12 text-cartaai-red" strokeWidth={3} />
        </motion.div>

        <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Registration Successful!</h2>

        <div className="max-w-md text-center space-y-4">
          <p className="text-lg text-gray-600">
            Thank you for registering with us. Your application has been received.
          </p>

          <div className="bg-red-50 p-4 rounded-lg border border-red-100">
            <p className="text-red-800 font-medium">
              The verification process can take up to 24 hours.
            </p>
            <p className="text-sm text-red-600 mt-1">
              We will notify you via email once your account is approved.
            </p>
          </div>

          <p className="text-sm text-gray-500 mt-8">
            Redirecting to home page in {countdown} seconds...
          </p>

          <Button
            onClick={() => navigate('/')}
            variant="outline"
            className="mt-4"
          >
            Go to Home Now
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Logo Section */}
      <div className="bg-white pt-6 pb-2 flex justify-center">
        <img src="/logos/tab0.png" alt="AfriDish" className="h-12 w-auto" />
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round((currentStep / totalSteps) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-cartaai-red h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {/* Step Header */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {steps[currentStep - 1].title}
              </h1>
              <p className="text-gray-600">
                Please fill in the required information below
              </p>
            </div>

            {/* Form Card */}
            <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {renderStepContent()}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between pt-6 border-t border-gray-200">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={prevStep}
                      disabled={currentStep === 1}
                      className="flex items-center gap-2"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous
                    </Button>

                    <Button
                      type="submit"
                      className="flex items-center gap-2 bg-cartaai-red hover:bg-cartaai-red/90 text-white"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        "Processing..."
                      ) : currentStep === totalSteps ? (
                        <>
                          <Check className="w-4 h-4" />
                          Complete Registration
                        </>
                      ) : (
                        <>
                          Next
                          <ChevronRight className="w-4 h-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Step Indicators */}
            <div className="flex justify-center mt-6 gap-2">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className={`h-2 rounded-full transition-all duration-300 ${step.number === currentStep
                    ? 'w-8 bg-cartaai-red'
                    : step.number < currentStep
                      ? 'w-2 bg-green-500'
                      : 'w-2 bg-gray-300'
                    }`}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">
            Need help? Contact us at <a href="mailto:support@afridish.com" className="text-cartaai-red hover:underline">support@afridish.com</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default BusinessRegister;

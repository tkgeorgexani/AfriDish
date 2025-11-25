import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CustomerNav from '@/components/customer/CustomerNav';
import CustomerFooter from '@/components/customer/CustomerFooter';
import { Check, ArrowRight } from 'lucide-react';

const BusinessRegisterLanding = () => {
    const navigate = useNavigate();

    const benefits = [
        "Reach thousands of customers online",
        "Manage orders and reservations easily",
        "Accept online payments securely",
        "Track your business performance",
        "Get listed on our platform",
        "24/7 customer support"
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <CustomerNav />

            {/* Hero Section */}
            <div
                className="relative pt-32 pb-20 bg-cover bg-center"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=800&fit=crop')",
                }}
            >
                <div className="absolute inset-0 bg-black/60"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                        Grow Your Restaurant Business
                    </h1>
                    <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
                        Join our platform and connect with customers looking for great dining experiences
                    </p>
                    <Button
                        onClick={() => navigate('/business/register/form')}
                        className="bg-cartaai-red hover:bg-cartaai-red/90 text-white px-6 py-2 h-10"
                    >
                        Start Registration
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* Benefits Section */}
            <div className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                        Why Partner With Us?
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {benefits.map((benefit, index) => (
                            <Card key={index} className="border border-gray-200 hover:shadow-lg transition-shadow">
                                <CardContent className="p-6">
                                    <div className="flex items-start gap-3">
                                        <div className="flex-shrink-0">
                                            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                                                <Check className="h-4 w-4 text-green-600" />
                                            </div>
                                        </div>
                                        <p className="text-gray-700">{benefit}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>

            {/* How It Works Section */}
            <div className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                        How It Works
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-cartaai-red text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                1
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Register</h3>
                            <p className="text-gray-600">
                                Fill out our simple registration form with your business details
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-cartaai-red text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                2
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Get Verified</h3>
                            <p className="text-gray-600">
                                Our team will review your application within 24 hours
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-cartaai-red text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                3
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Start Selling</h3>
                            <p className="text-gray-600">
                                Begin accepting orders and reservations from customers
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="py-16 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Ready to Get Started?
                    </h2>
                    <p className="text-xl text-gray-600 mb-8">
                        Join hundreds of restaurants already growing their business with us
                    </p>
                    <Button
                        onClick={() => navigate('/business/register/form')}
                        className="bg-cartaai-red hover:bg-cartaai-red/90 text-white px-6 py-2 h-10"
                    >
                        Register Your Business Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <p className="text-sm text-gray-500 mt-4">
                        Already have an account? <a href="/business/portal" className="text-cartaai-red hover:underline">Log in here</a>
                    </p>
                </div>
            </div>

            <CustomerFooter />
        </div>
    );
};

export default BusinessRegisterLanding;

import { Link } from 'react-router-dom';
import { ArrowLeft, Building, Users, BarChart3, Smartphone, Clock, CreditCard } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import CustomerNav from '@/components/customer/CustomerNav';
import CustomerFooter from '@/components/customer/CustomerFooter';

const BusinessInfo = () => {
  const features = [
    {
      icon: Building,
      title: "Restaurant Management",
      description: "Manage your restaurant profile, menu, and business information all in one place."
    },
    {
      icon: Users,
      title: "Customer Reservations",
      description: "Accept and manage table reservations directly from customers browsing your restaurant."
    },
    {
      icon: BarChart3,
      title: "Analytics & Insights",
      description: "Track your restaurant's performance with detailed analytics and customer insights."
    },
    {
      icon: Smartphone,
      title: "Mobile Friendly",
      description: "Manage your business on the go with our mobile-optimized dashboard."
    },
    {
      icon: Clock,
      title: "Real-time Updates",
      description: "Update your menu, hours, and availability in real-time for customers to see."
    },
    {
      icon: CreditCard,
      title: "Payment Processing",
      description: "Accept payments and manage transactions seamlessly through our platform."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <CustomerNav />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => window.history.back()}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Grow Your Restaurant Business</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join thousands of restaurants using our platform to connect with customers, 
              manage reservations, and grow their business online.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-cartaai-red/10 rounded-lg">
                    <feature.icon className="h-6 w-6 text-cartaai-red" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="bg-gradient-to-r from-cartaai-red/5 to-cartaai-red/10 rounded-lg p-8 mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Platform?</h2>
            <p className="text-muted-foreground">
              We provide everything you need to succeed in the digital restaurant space
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-cartaai-red mb-2">24/7</div>
              <div className="font-semibold mb-1">Customer Support</div>
              <p className="text-sm text-muted-foreground">
                Get help whenever you need it with our dedicated support team
              </p>
            </div>
            <div>
              <div className="text-3xl font-bold text-cartaai-red mb-2">0%</div>
              <div className="font-semibold mb-1">Setup Fees</div>
              <p className="text-sm text-muted-foreground">
                Get started with no upfront costs or hidden fees
              </p>
            </div>
            <div>
              <div className="text-3xl font-bold text-cartaai-red mb-2">5min</div>
              <div className="font-semibold mb-1">Quick Setup</div>
              <p className="text-sm text-muted-foreground">
                Get your restaurant online and accepting reservations in minutes
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-6">
            Join our platform today and start connecting with more customers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild 
              size="lg" 
              className="bg-cartaai-red hover:bg-cartaai-red/90"
            >
              <Link to="/business/register">
                Register Your Business
              </Link>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg"
            >
              <Link to="/business/portal">
                Already Have an Account?
              </Link>
            </Button>
          </div>
        </div>
      </div>
      
      <CustomerFooter />
    </div>
  );
};

export default BusinessInfo;

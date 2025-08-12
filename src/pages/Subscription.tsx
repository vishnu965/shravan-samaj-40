import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Lock, Diamond, ArrowLeft, Crown, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNavigation from "@/components/BottomNavigation";
import { PaymentModal } from "@/components/PaymentModal";
import { useSubscription } from "@/hooks/useSubscription";
import { useAuth } from "@/hooks/useAuth";

export default function Subscription() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isSubscribed, subscriptionTier, subscriptionEnd } = useSubscription();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState({
    name: "Premium",
    price: 499,
    duration: "3 Months",
    features: ["10,000+ Audio Content", "Offline Downloads", "No Ads", "High Quality Audio"]
  });

  const plans = [
    {
      name: "Premium Monthly",
      price: 199,
      duration: "1 Month",
      features: ["10,000+ Audio Content", "Offline Downloads", "No Ads", "High Quality Audio"],
      popular: false
    },
    {
      name: "Premium Quarterly",
      price: 499,
      duration: "3 Months", 
      features: ["10,000+ Audio Content", "Offline Downloads", "No Ads", "High Quality Audio", "Early Access"],
      popular: true
    }
  ];

  const handleStartTrial = (plan: typeof plans[0]) => {
    if (!user) {
      navigate('/auth');
      return;
    }
    setSelectedPlan(plan);
    setShowPaymentModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/80 pb-20">
      {/* Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-30 px-4 py-3 border-b">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold">Subscription</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-6">
        {/* Trial Banner */}
        <div className="text-center mb-8">
          <div className="relative mb-4">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              7 Days <span className="bg-primary text-primary-foreground px-3 py-1 rounded-lg">FREE</span> Trial
            </h2>
            <div className="flex items-center justify-center gap-1 mb-2">
              {[1, 2, 3, 4].map((star) => (
                <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
              <Star className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />
              <span className="ml-2 text-sm text-muted-foreground">4.6 (10 lakhs reviews)</span>
            </div>
          </div>
        </div>

        {/* Current Subscription Status */}
        {isSubscribed && (
          <Card className="bg-green-500/10 border-green-500/20 p-4 mb-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-green-600" />
              <div>
                <h3 className="font-semibold text-green-600">Active Subscription</h3>
                <p className="text-sm text-muted-foreground">
                  {subscriptionTier} plan - Valid until {subscriptionEnd ? new Date(subscriptionEnd).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Subscription Plans */}
        <div className="space-y-4 mb-6">
          <h3 className="text-lg font-semibold">Choose Your Plan</h3>
          
          {plans.map((plan, index) => (
            <Card key={index} className={`p-4 ${plan.popular ? 'border-primary bg-primary/5' : 'bg-card/50'} backdrop-blur-sm border-border/50 relative`}>
              {plan.popular && (
                <Badge className="absolute -top-2 left-4 bg-primary text-primary-foreground">
                  Most Popular
                </Badge>
              )}
              
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-lg flex items-center gap-2">
                      <Crown className="w-5 h-5 text-primary" />
                      {plan.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">{plan.duration}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">₹{plan.price}</div>
                    <div className="text-xs text-muted-foreground">
                      ₹{Math.round(plan.price / (plan.duration === '1 Month' ? 1 : 3))}/month
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  className="w-full h-10 font-semibold bg-primary hover:bg-primary/90"
                  onClick={() => handleStartTrial(plan)}
                  disabled={isSubscribed}
                >
                  {isSubscribed ? 'Already Subscribed' : `Get ${plan.name}`}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Footer Text */}
        <p className="text-center text-sm text-muted-foreground mb-4">
          Get reminded before trial ends. Cancel Anytime.
        </p>

        {/* More Plans Link */}
        <div className="text-center mb-8">
          <button className="text-primary font-medium underline">
            More plans and offers
          </button>
        </div>

        {/* Payment Method */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-purple-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-medium">Pay via PhonePe</span>
          </div>
        </div>

        {/* Payment Modal */}
        <PaymentModal 
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          plan={selectedPlan}
        />
      </main>

      <BottomNavigation />
    </div>
  );
}
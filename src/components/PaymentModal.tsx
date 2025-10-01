import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { QrCode, Smartphone, CreditCard, CheckCircle, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useSubscription } from "@/hooks/useSubscription";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: {
    name: string;
    price: number;
    duration: string;
    features: string[];
  };
}

export function PaymentModal({ isOpen, onClose, plan }: PaymentModalProps) {
  const { user } = useAuth();
  const { checkSubscription } = useSubscription();
  const [paymentMethod, setPaymentMethod] = useState<'qr' | 'upi' | 'card'>('qr');
  const [processing, setProcessing] = useState(false);
  const [showQR, setShowQR] = useState(false);

  // Mock UPI ID for demo - in real app, this would be your business UPI
  const upiId = "business@phonepe";
  const amount = plan.price;

  const generateQRCode = () => {
    // Mock QR code generation - in real app, integrate with PhonePe API
    const upiLink = `upi://pay?pa=${upiId}&pn=AudioApp&am=${amount}&cu=INR&tn=Subscription%20Payment`;
    return upiLink;
  };

  const handlePayment = async () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please login to continue with payment",
        variant: "destructive"
      });
      return;
    }

    setProcessing(true);

    try {
      if (paymentMethod === 'qr') {
        setShowQR(true);
        // Mock payment success after QR display
        setTimeout(async () => {
          await processPaymentSuccess();
        }, 3000);
      } else if (paymentMethod === 'upi') {
        // Open UPI app
        const upiLink = generateQRCode();
        window.open(upiLink, '_blank');
        
        // Mock payment success
        setTimeout(async () => {
          await processPaymentSuccess();
        }, 2000);
      } else {
        // Card payment - mock success
        setTimeout(async () => {
          await processPaymentSuccess();
        }, 2000);
      }
    } catch (error) {
      console.error('Payment error:', error);
      toast({
        title: "Payment Failed",
        description: "There was an error processing your payment. Please try again.",
        variant: "destructive"
      });
      setProcessing(false);
    }
  };

  const processPaymentSuccess = async () => {
    try {
      // Calculate subscription end date
      const endDate = new Date();
      endDate.setMonth(endDate.getMonth() + (plan.duration === '3 Months' ? 3 : 1));

      // Check if subscription exists
      const { data: existingSubscription } = await supabase
        .from('subscribers')
        .select('*')
        .eq('user_id', user!.id)
        .single();

      if (existingSubscription) {
        // Update existing subscription
        const { error } = await supabase
          .from('subscribers')
          .update({
            subscription_status: 'active',
            subscription_tier: 'premium',
            subscription_start: new Date().toISOString(),
            subscription_end: endDate.toISOString(),
            payment_method: 'phonepe',
            payment_transaction_id: `TXN${Date.now()}`,
            amount_paid: amount,
            auto_renewal: true
          })
          .eq('user_id', user!.id);

        if (error) throw error;
      } else {
        // Insert new subscription
        const { error } = await supabase
          .from('subscribers')
          .insert({
            user_id: user!.id,
            email: user!.email!,
            subscription_status: 'active',
            subscription_tier: 'premium',
            subscription_start: new Date().toISOString(),
            subscription_end: endDate.toISOString(),
            payment_method: 'phonepe',
            payment_transaction_id: `TXN${Date.now()}`,
            amount_paid: amount,
            auto_renewal: true
          });

        if (error) throw error;
      }

      // Refresh subscription status
      await checkSubscription();

      toast({
        title: "Payment Successful! 🎉",
        description: `Your ${plan.name} subscription is now active`,
      });

      onClose();
    } catch (error) {
      console.error('Error updating subscription:', error);
      toast({
        title: "Payment Processing Error",
        description: "Payment received but subscription update failed. Please contact support.",
        variant: "destructive"
      });
    }
    
    setProcessing(false);
    setShowQR(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-primary" />
            Complete Payment
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Plan Summary */}
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.duration}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">₹{plan.price}</div>
              </div>
            </div>
          </Card>

          {!showQR ? (
            <>
              {/* Payment Method Selection */}
              <div className="space-y-3">
                <h4 className="font-medium">Choose Payment Method</h4>
                
                <div className="grid gap-2">
                  <Card 
                    className={`p-3 cursor-pointer transition-colors ${
                      paymentMethod === 'qr' ? 'border-primary bg-primary/5' : 'hover:bg-accent/5'
                    }`}
                    onClick={() => setPaymentMethod('qr')}
                  >
                    <div className="flex items-center gap-3">
                      <QrCode className="w-5 h-5" />
                      <div>
                        <div className="font-medium">QR Code</div>
                        <div className="text-xs text-muted-foreground">Scan with any UPI app</div>
                      </div>
                      <Badge variant="secondary" className="ml-auto">Recommended</Badge>
                    </div>
                  </Card>

                  <Card 
                    className={`p-3 cursor-pointer transition-colors ${
                      paymentMethod === 'upi' ? 'border-primary bg-primary/5' : 'hover:bg-accent/5'
                    }`}
                    onClick={() => setPaymentMethod('upi')}
                  >
                    <div className="flex items-center gap-3">
                      <Smartphone className="w-5 h-5" />
                      <div>
                        <div className="font-medium">UPI Direct</div>
                        <div className="text-xs text-muted-foreground">PhonePe, GPay, Paytm</div>
                      </div>
                    </div>
                  </Card>

                  <Card 
                    className={`p-3 cursor-pointer transition-colors ${
                      paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'hover:bg-accent/5'
                    }`}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5" />
                      <div>
                        <div className="font-medium">Debit/Credit Card</div>
                        <div className="text-xs text-muted-foreground">Visa, MasterCard, RuPay</div>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Pay Button */}
              <Button 
                className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary/90"
                onClick={handlePayment}
                disabled={processing}
              >
                {processing ? 'Processing...' : `Pay ₹${plan.price}`}
              </Button>
            </>
          ) : (
            // QR Code Display
            <div className="text-center space-y-4">
              <div className="bg-white p-6 rounded-lg inline-block">
                <div className="w-48 h-48 bg-gray-100 rounded flex items-center justify-center">
                  <QrCode className="w-24 h-24 text-gray-400" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Scan QR Code to Pay</h3>
                <p className="text-sm text-muted-foreground">
                  Open your UPI app and scan this QR code to complete payment of ₹{plan.price}
                </p>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-green-600">
                <CheckCircle className="w-4 h-4" />
                Payment will be confirmed automatically
              </div>
            </div>
          )}

          <div className="text-xs text-center text-muted-foreground">
            Secure payment powered by PhonePe • Your data is safe with us
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
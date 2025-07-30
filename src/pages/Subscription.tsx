import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Lock, Diamond, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNavigation from "@/components/BottomNavigation";

export default function Subscription() {
  const navigate = useNavigate();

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

        {/* Subscription Options */}
        <Card className="bg-card/50 backdrop-blur-sm border-border/50 p-6 mb-6">
          <div className="space-y-4">
            {/* Trial Option */}
            <div className="flex items-start gap-3 p-3 rounded-lg bg-primary/5 border border-primary/20">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center mt-1">
                <Lock className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-primary text-lg">Start trial by paying ₹2</h3>
                <p className="text-sm text-muted-foreground">Refunded immediately</p>
              </div>
            </div>

            {/* Cancel Anytime */}
            <div className="flex items-start gap-3 p-3">
              <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center mt-1">
                <Lock className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground text-lg">Trial Starts, Cancel Anytime</h3>
                <p className="text-sm text-muted-foreground">Enjoy 10,000+ shows for free</p>
              </div>
            </div>

            {/* Autopay */}
            <div className="flex items-start gap-3 p-3">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center mt-1">
                <Diamond className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground text-lg">Autopay ₹499/3 Months</h3>
                <p className="text-sm text-muted-foreground">After 7 days, autopay every 3 Months</p>
              </div>
            </div>
          </div>
        </Card>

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

        {/* Start Trial Button */}
        <Button 
          className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary/90"
          size="lg"
        >
          Start Trial
        </Button>
      </main>

      <BottomNavigation />
    </div>
  );
}
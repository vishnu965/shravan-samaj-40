import { Lock, Crown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useSubscription } from "@/hooks/useSubscription";
import { useTranslations } from "@/hooks/useTranslations";

interface PremiumLockProps {
  title?: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg';
  showButton?: boolean;
}

export function PremiumLock({ 
  title, 
  description,
  size = 'md',
  showButton = true 
}: PremiumLockProps) {
  const navigate = useNavigate();
  const { isSubscribed } = useSubscription();
  const { t } = useTranslations();
  
  const defaultTitle = title || t('premiumContent');
  const defaultDescription = description || t('subscribeToAccess');

  if (isSubscribed) return null;

  const sizeClasses = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6', 
    lg: 'w-8 h-8'
  };

  return (
    <Card className={`bg-gradient-to-br from-primary/10 to-accent/5 border-primary/20 ${sizeClasses[size]}`}>
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="relative">
          <div className="bg-primary/20 p-3 rounded-full">
            <Lock className={`${iconSizes[size]} text-primary`} />
          </div>
          <Crown className="w-3 h-3 text-yellow-500 absolute -top-1 -right-1" />
        </div>
        
        <div className="space-y-1">
          <h3 className="font-semibold text-foreground flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-primary" />
            {defaultTitle}
          </h3>
          <p className="text-sm text-muted-foreground">{defaultDescription}</p>
        </div>

        {showButton && (
          <Button 
            size="sm" 
            onClick={() => navigate('/subscription')}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Crown className="w-4 h-4 mr-1" />
            {t('getPremium')}
          </Button>
        )}
      </div>
    </Card>
  );
}
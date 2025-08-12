import { useState, useEffect, createContext, useContext } from 'react';
import { useAuth } from './useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';

interface SubscriptionContextType {
  isSubscribed: boolean;
  subscriptionTier: string;
  subscriptionEnd: string | null;
  loading: boolean;
  checkSubscription: () => Promise<void>;
  hasAccess: (contentType: 'premium' | 'basic') => boolean;
}

const SubscriptionContext = createContext<SubscriptionContextType>({
  isSubscribed: false,
  subscriptionTier: 'free',
  subscriptionEnd: null,
  loading: true,
  checkSubscription: async () => {},
  hasAccess: () => false,
});

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};

export const SubscriptionProvider = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscriptionTier, setSubscriptionTier] = useState('free');
  const [subscriptionEnd, setSubscriptionEnd] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const checkSubscription = async () => {
    if (!user) {
      setIsSubscribed(false);
      setSubscriptionTier('free');
      setSubscriptionEnd(null);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('subscribers')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error checking subscription:', error);
        return;
      }

      if (data && data.subscription_status === 'active') {
        const endDate = new Date(data.subscription_end);
        const now = new Date();
        
        if (endDate > now) {
          setIsSubscribed(true);
          setSubscriptionTier(data.subscription_tier || 'premium');
          setSubscriptionEnd(data.subscription_end);
        } else {
          // Subscription expired
          setIsSubscribed(false);
          setSubscriptionTier('free');
          setSubscriptionEnd(null);
        }
      } else {
        setIsSubscribed(false);
        setSubscriptionTier('free');
        setSubscriptionEnd(null);
      }
    } catch (error) {
      console.error('Error checking subscription:', error);
    } finally {
      setLoading(false);
    }
  };

  const hasAccess = (contentType: 'premium' | 'basic') => {
    if (contentType === 'basic') return true;
    return isSubscribed;
  };

  useEffect(() => {
    checkSubscription();
  }, [user]);

  return (
    <SubscriptionContext.Provider value={{
      isSubscribed,
      subscriptionTier,
      subscriptionEnd,
      loading,
      checkSubscription,
      hasAccess
    }}>
      {children}
    </SubscriptionContext.Provider>
  );
};
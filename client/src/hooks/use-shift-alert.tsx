import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export function useShiftAlert() {
  const { toast } = useToast();
  const [lastAlertTime, setLastAlertTime] = useState<string | null>(null);

  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      
      // Shifts are 6, 12, 16 (4pm)
      // Alert 15 mins before: 5:45, 11:45, 15:45
      
      const isAlertTime = (
        (hours === 5 && minutes === 45) ||
        (hours === 11 && minutes === 45) ||
        (hours === 15 && minutes === 45)
      );

      const timeKey = `${hours}:${minutes}`;

      if (isAlertTime && lastAlertTime !== timeKey) {
        setLastAlertTime(timeKey);
        
        // Play a sound if we could (browser blocks autoplay usually)
        
        // Trigger visual alert
        toast({
          title: "⚠ URGENT: SHIFT STARTING SOON ⚠",
          description: "PREPARE FOR DISPATCH IN 15 MINUTES.",
          duration: 60000, // Stay up for a minute
          variant: "destructive", // Use destructive for high contrast
          className: "border-4 border-double border-red-500 bg-black font-mono text-red-500 animate-pulse"
        });
      }
    };

    const interval = setInterval(checkTime, 10000); // Check every 10s
    return () => clearInterval(interval);
  }, [lastAlertTime, toast]);
}

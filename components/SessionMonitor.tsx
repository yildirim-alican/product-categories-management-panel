
import React, { useEffect, useRef, useState } from 'react';
import { LogOut } from 'lucide-react';

interface SessionMonitorProps {
  timeoutInMinutes?: number;
  onLogout: () => void;
  isActive: boolean;
}

export const SessionMonitor: React.FC<SessionMonitorProps> = ({ 
  timeoutInMinutes = 15, 
  onLogout,
  isActive 
}) => {
  const [showWarning, setShowWarning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60); 
  // Fix: Use 'any' or 'number' to avoid NodeJS vs Browser timeout type conflicts
  const timerRef = useRef<any>(null);
  const warningTimerRef = useRef<any>(null);
  const lastActivityRef = useRef<number>(Date.now());

  const TIMEOUT_MS = timeoutInMinutes * 60 * 1000;
  const WARNING_MS = TIMEOUT_MS - (60 * 1000); 

  const checkForInactivity = () => {
    const now = Date.now();
    const timeSinceLastActivity = now - lastActivityRef.current;

    if (timeSinceLastActivity >= TIMEOUT_MS) {
      handleLogout();
    } else if (timeSinceLastActivity >= WARNING_MS) {
      if (!showWarning) {
        setShowWarning(true);
      }
    }
  };

  const handleActivity = () => {
    lastActivityRef.current = Date.now();
    if (showWarning) {
      setShowWarning(false);
      setTimeLeft(60);
    }
  };

  const handleLogout = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (warningTimerRef.current) clearInterval(warningTimerRef.current);
    onLogout();
  };

  useEffect(() => {
    if (!isActive) return;

    const events = ['mousedown', 'keydown', 'scroll', 'touchstart', 'mousemove'];
    
    events.forEach(event => {
      window.addEventListener(event, handleActivity);
    });

    timerRef.current = setInterval(checkForInactivity, 1000);

    if (showWarning) {
      warningTimerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleLogout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      events.forEach(event => {
        window.removeEventListener(event, handleActivity);
      });
      if (timerRef.current) clearInterval(timerRef.current);
      if (warningTimerRef.current) clearInterval(warningTimerRef.current);
    };
  }, [isActive, showWarning]);

  if (!showWarning || !isActive) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full border border-red-100 animate-pulse">
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-4">
            <LogOut size={24} />
          </div>
          <h3 className="text-lg font-bold text-gray-800">Session Expiring</h3>
          <p className="text-sm text-gray-500 mt-2">
            For security reasons, your session will end in <br/>
            <span className="text-2xl font-bold text-red-600 my-2 block">{timeLeft}</span>
            seconds due to inactivity.
          </p>
          <button 
            onClick={handleActivity}
            className="mt-4 bg-brand-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-brand-700 w-full transition-colors"
          >
            I'm still here
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Clock, AlertTriangle, AlertOctagon, CheckCircle2 } from 'lucide-react';

const ExpiryBadge = ({ expiryTime, initialMinutes, status }) => {
  const [minutesLeft, setMinutesLeft] = useState(initialMinutes || 0);

  useEffect(() => {
    if (status === 'Expired' || status === 'Delivered' || status === 'Cancelled') return;

    const calculate = () => {
      if (!expiryTime) return;
      const expiry = new Date(expiryTime);
      const now = new Date();
      const diff = Math.max(0, Math.floor((expiry - now) / (1000 * 60)));
      setMinutesLeft(diff);
    };

    calculate();
    const interval = setInterval(calculate, 30000);
    return () => clearInterval(interval);
  }, [expiryTime, status]);

  if (status === 'Expired' || minutesLeft <= 0) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">
        <AlertOctagon className="w-3.5 h-3.5" />
        Expired
      </span>
    );
  }

  if (status === 'Delivered') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
        <CheckCircle2 className="w-3.5 h-3.5" />
        Saved & Delivered
      </span>
    );
  }

  const hours = Math.floor(minutesLeft / 60);
  const mins = minutesLeft % 60;

  const timeStr = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;

  if (minutesLeft <= 30) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-600 text-white shadow-sm animate-pulse-red">
        <AlertOctagon className="w-3.5 h-3.5" />
        Critical: {timeStr} left
      </span>
    );
  }

  if (minutesLeft <= 120) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300">
        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
        Urgent: {timeStr} left
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
      <Clock className="w-3.5 h-3.5 text-emerald-600" />
      Expires in {timeStr}
    </span>
  );
};

export default ExpiryBadge;

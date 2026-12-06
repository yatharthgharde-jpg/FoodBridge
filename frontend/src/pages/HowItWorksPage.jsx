import React from 'react';
import MainLayout from '../layouts/MainLayout';
import { Utensils, Zap, Building2, Truck, CheckCircle2, ShieldAlert } from 'lucide-react';

const HowItWorksPage = () => {
  return (
    <MainLayout>
      <div className="bg-slate-900 text-white py-16">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-3">
          <h1 className="text-4xl font-extrabold font-heading">How FoodBridge Works</h1>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto">
            A step-by-step walkthrough of the food waste redistribution lifecycle.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
        
        <div className="flex gap-4 items-start p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 font-bold flex items-center justify-center shrink-0">1</div>
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 text-base">Step 1: Donor Lists Surplus Food</h3>
            <p className="text-xs text-slate-600">
              Food donors (restaurants, hotels, corporate cafeterias) create a listing specifying quantity, veg/non-veg status, preparation time, pickup address, and food expiry deadline.
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-start p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center shrink-0">2</div>
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 text-base">Step 2: Instant Publication & Discovery</h3>
            <p className="text-xs text-slate-600">
              The listing is published instantly to all verified NGOs within geographical proximity. Distance in kilometers and remaining expiry countdown timers are displayed.
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-start p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 font-bold flex items-center justify-center shrink-0">3</div>
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 text-base">Step 3: NGO Reservation & Race Condition Prevention</h3>
            <p className="text-xs text-slate-600">
              A verified NGO claims the food donation. The platform locks the listing to prevent multiple claims and notifies the donor immediately.
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-start p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 font-bold flex items-center justify-center shrink-0">4</div>
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 text-base">Step 4: Volunteer Dispatch & Transport</h3>
            <p className="text-xs text-slate-600">
              A nearby volunteer accepts the pickup task and advances status: <code>Accepted</code> $\rightarrow$ <code>Going for Pickup</code> $\rightarrow$ <code>Food Picked Up</code> $\rightarrow$ <code>Going for Delivery</code>.
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-start p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 shadow-md">5</div>
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 text-base">Step 5: Delivery & History Audit</h3>
            <p className="text-xs text-slate-600">
              Food is delivered to NGO beneficiaries. The status updates to <code>Delivered</code>, and complete timestamp history is stored for administrative reporting.
            </p>
          </div>
        </div>

      </div>
    </MainLayout>
  );
};

export default HowItWorksPage;

import React from 'react';
import { Link } from 'react-router-dom';
import { 
  HeartHandshake, 
  Utensils, 
  Building2, 
  Truck, 
  Users, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  TrendingUp, 
  Sparkles,
  Zap
} from 'lucide-react';
import MainLayout from '../layouts/MainLayout';

const LandingPage = () => {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-950 text-white py-20 lg:py-28">
        {/* Background Decorative Blur */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart Food Redistribution Technology</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Turn Surplus Food Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Hope.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              FoodBridge connects surplus food from restaurants, hotels, and caterers with verified NGOs and volunteer drivers — delivering good food to people before it expires.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 group"
              >
                Donate Surplus Food
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/register"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-slate-800/80 hover:bg-slate-800 text-white border border-slate-700 font-semibold text-sm transition-all flex items-center justify-center gap-2"
              >
                Find Food (NGOs)
              </Link>
              <Link
                to="/register"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-800 font-semibold text-sm transition-all flex items-center justify-center gap-2"
              >
                Become a Volunteer
              </Link>
            </div>

            {/* Quick Stats Ticker */}
            <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
              <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl backdrop-blur-sm">
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-heading">15,400+</p>
                <p className="text-xs text-slate-400 font-medium mt-1">Meals Rescued</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl backdrop-blur-sm">
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-400 font-heading">120+</p>
                <p className="text-xs text-slate-400 font-medium mt-1">Verified NGOs</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl backdrop-blur-sm">
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-heading">85+</p>
                <p className="text-xs text-slate-400 font-medium mt-1">Active Donors</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl backdrop-blur-sm">
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-400 font-heading">240+</p>
                <p className="text-xs text-slate-400 font-medium mt-1">Volunteer Drivers</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Visual Workflow Section */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest">End-to-End Digital Workflow</span>
            <h2 className="text-3xl font-extrabold text-slate-900 font-heading">How FoodBridge Operates</h2>
            <p className="text-sm text-slate-600">Replacing disorganized WhatsApp groups and phone calls with structured, real-time logistics.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            
            {/* Step 1 */}
            <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl text-center space-y-3 relative group hover:border-emerald-500 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto font-bold text-lg">
                <Utensils className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-amber-700 uppercase tracking-wider">Step 1</div>
              <h3 className="font-bold text-slate-800 text-sm">Donor Posts Food</h3>
              <p className="text-xs text-slate-500">Donors list surplus food, quantity, pickup location, and expiry deadline.</p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl text-center space-y-3 relative group hover:border-emerald-500 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto font-bold text-lg">
                <Zap className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Step 2</div>
              <h3 className="font-bold text-slate-800 text-sm">Published Nearby</h3>
              <p className="text-xs text-slate-500">System alerts nearby verified NGOs with distance and expiry countdown.</p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl text-center space-y-3 relative group hover:border-emerald-500 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center mx-auto font-bold text-lg">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-blue-700 uppercase tracking-wider">Step 3</div>
              <h3 className="font-bold text-slate-800 text-sm">NGO Claims Food</h3>
              <p className="text-xs text-slate-500">NGO claims food donation with atomic reservation to prevent duplicate claims.</p>
            </div>

            {/* Step 4 */}
            <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl text-center space-y-3 relative group hover:border-emerald-500 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center mx-auto font-bold text-lg">
                <Truck className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-purple-700 uppercase tracking-wider">Step 4</div>
              <h3 className="font-bold text-slate-800 text-sm">Volunteer Pickup</h3>
              <p className="text-xs text-slate-500">Volunteer accepts pickup task and updates status from pickup to transit.</p>
            </div>

            {/* Step 5 */}
            <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl text-center space-y-3 relative group hover:border-emerald-500 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto font-bold text-lg shadow-md">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Step 5</div>
              <h3 className="font-bold text-slate-800 text-sm">Delivery Complete</h3>
              <p className="text-xs text-slate-500">Food delivered to beneficiaries. Marked completed in platform logs.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Role Value Propositions */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
                <Utensils className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">For Food Donors</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Restaurants, caterers, and wedding halls can list excess food in seconds instead of throwing it away. Track impact and reduce waste disposal costs.
              </p>
              <ul className="space-y-2 text-xs text-slate-700">
                <li className="flex items-center gap-2">✓ Instant creation & photo upload</li>
                <li className="flex items-center gap-2">✓ Automated NGO matching</li>
                <li className="flex items-center gap-2">✓ Complete status tracking</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">For Verified NGOs</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Receive instant notifications when fresh food is available within your service radius. Claim meals and manage beneficiary distribution smoothly.
              </p>
              <ul className="space-y-2 text-xs text-slate-700">
                <li className="flex items-center gap-2">✓ Admin-verified security</li>
                <li className="flex items-center gap-2">✓ Location & distance sorting</li>
                <li className="flex items-center gap-2">✓ Request volunteer driver</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center mb-4">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">For Volunteers</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Use your vehicle or bicycle to bridge the gap between donors and NGOs. Flexible pickup tasks with step-by-step navigation instructions.
              </p>
              <ul className="space-y-2 text-xs text-slate-700">
                <li className="flex items-center gap-2">✓ Flexible availability toggle</li>
                <li className="flex items-center gap-2">✓ Real-time task notifications</li>
                <li className="flex items-center gap-2">✓ Visible community impact</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Demo Credentials Quick Callout */}
      <section className="py-12 bg-emerald-900 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-4">
          <h2 className="text-2xl font-bold font-heading">Explore FoodBridge Platform Now</h2>
          <p className="text-xs text-emerald-200">
            Testing account pre-configured with Pune demo data. Password: <code className="bg-emerald-950 px-2 py-0.5 rounded text-emerald-300 font-mono">password123</code>
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link to="/login" className="px-4 py-2 bg-white text-emerald-900 rounded-xl text-xs font-bold hover:bg-emerald-100 transition-colors">
              Donor: donor@foodbridge.com
            </Link>
            <Link to="/login" className="px-4 py-2 bg-white text-emerald-900 rounded-xl text-xs font-bold hover:bg-emerald-100 transition-colors">
              NGO: ngo@foodbridge.com
            </Link>
            <Link to="/login" className="px-4 py-2 bg-white text-emerald-900 rounded-xl text-xs font-bold hover:bg-emerald-100 transition-colors">
              Volunteer: volunteer@foodbridge.com
            </Link>
            <Link to="/login" className="px-4 py-2 bg-white text-emerald-900 rounded-xl text-xs font-bold hover:bg-emerald-100 transition-colors">
              Admin: admin@foodbridge.com
            </Link>
          </div>
        </div>
      </section>

    </MainLayout>
  );
};

export default LandingPage;

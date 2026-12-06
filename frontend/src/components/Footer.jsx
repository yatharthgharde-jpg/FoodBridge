import React from 'react';
import { HeartHandshake, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-lg tracking-tight font-heading">FoodBridge</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Transforming surplus food into community support. Connecting donors, verified NGOs, and passionate volunteers across cities.
            </p>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/" className="hover:text-emerald-400 transition-colors">Home</Link></li>
              <li><Link to="/how-it-works" className="hover:text-emerald-400 transition-colors">How It Works</Link></li>
              <li><Link to="/about" className="hover:text-emerald-400 transition-colors">About Us</Link></li>
              <li><Link to="/login" className="hover:text-emerald-400 transition-colors">Donor Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Platform Roles</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/register" className="hover:text-emerald-400 transition-colors">Food Donors</Link></li>
              <li><Link to="/register" className="hover:text-emerald-400 transition-colors">Verified NGOs</Link></li>
              <li><Link to="/register" className="hover:text-emerald-400 transition-colors">Volunteer Drivers</Link></li>
              <li><Link to="/login" className="hover:text-emerald-400 transition-colors">Admin Verification</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Emergency & Contact</h4>
            <p className="text-xs text-slate-400 mb-2">Pune Operational Hub</p>
            <p className="text-xs text-slate-400 font-mono">support@foodbridge.org</p>
            <p className="text-xs text-slate-400 font-mono">+91 (020) 2550-1000</p>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 FoodBridge Redistribution Platform. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" /> for Zero Hunger & Zero Waste
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

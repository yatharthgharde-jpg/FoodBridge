import React from 'react';
import MainLayout from '../layouts/MainLayout';
import { HeartHandshake, ShieldCheck, Target, Users, Award } from 'lucide-react';

const AboutPage = () => {
  return (
    <MainLayout>
      <div className="bg-slate-900 text-white py-16">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-3">
          <h1 className="text-4xl font-extrabold font-heading">About FoodBridge</h1>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto">
            Empowering communities to eliminate food waste through real-time redistribution logistics.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Our Mission</span>
            <h2 className="text-2xl font-bold text-slate-900 font-heading">Zero Waste. Zero Hunger.</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every day, tons of wholesome cooked meals are discarded by commercial kitchens while millions face food insecurity. FoodBridge was created to bridge this structural gap using technology.
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Our automated matching algorithms, location-based discovery, and strict verification protocols ensure surplus food reaches beneficiaries safely and swiftly before it expires.
            </p>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-3xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Key Pillars</h3>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2">✓ Verified NGO Accountability</li>
              <li className="flex items-center gap-2">✓ Real-time Expiry Tracking</li>
              <li className="flex items-center gap-2">✓ Transparent Volunteer Coordination</li>
              <li className="flex items-center gap-2">✓ Full Audit Trail & Analytics</li>
            </ul>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AboutPage;

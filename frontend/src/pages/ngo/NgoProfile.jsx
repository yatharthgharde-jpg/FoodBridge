import React from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { Building2, ShieldCheck, AlertTriangle, Users, MapPin, FileText } from 'lucide-react';

const NgoProfile = () => {
  const { user } = useAuth();
  const ngo = user?.ngo;

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* Verification Banner */}
        {ngo?.verification_status === 'verified' ? (
          <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-3xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-emerald-950 text-base font-heading">Verified NGO Account</h3>
              <p className="text-xs text-emerald-800">Your organization has been officially verified by FoodBridge Admin.</p>
            </div>
          </div>
        ) : (
          <div className="bg-amber-50 border border-amber-200 p-6 rounded-3xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-amber-950 text-base font-heading">Pending Admin Approval</h3>
              <p className="text-xs text-amber-800">Your application is under administrative review.</p>
            </div>
          </div>
        )}

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-xs">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">Organization Information</h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-slate-400 font-medium block">Organization Name</span>
              <span className="font-bold text-slate-800 text-sm">{ngo?.organization_name}</span>
            </div>
            <div>
              <span className="text-slate-400 font-medium block">Registration Number</span>
              <span className="font-mono font-bold text-slate-800">{ngo?.registration_number}</span>
            </div>
            <div>
              <span className="text-slate-400 font-medium block">Daily Beneficiaries</span>
              <span className="font-bold text-emerald-600 text-sm">{ngo?.beneficiaries} people</span>
            </div>
            <div>
              <span className="text-slate-400 font-medium block">Service Area</span>
              <span className="font-semibold text-slate-700">{ngo?.service_area}</span>
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default NgoProfile;

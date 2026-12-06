import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import DonationCard from '../../components/DonationCard';
import { PlusCircle, Package, CheckCircle2, Clock, Utensils, AlertTriangle, ArrowRight } from 'lucide-react';

const DonorDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const res = await API.get(`/donations?donor_id=${user.id}`);
        setDonations(res.data || []);
      } catch (err) {
        console.error("Error fetching donor donations", err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchDonations();
  }, [user]);

  const totalDonations = donations.length;
  const activeDonations = donations.filter(d => ['Available', 'Claimed', 'Pickup Assigned', 'Picked Up'].includes(d.status)).length;
  const completedDonations = donations.filter(d => d.status === 'Delivered').length;
  const rescuedFoodQuantity = donations
    .filter(d => d.status === 'Delivered')
    .reduce((acc, curr) => acc + (curr.quantity || 0), 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        
        {/* Top Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-emerald-900 to-teal-900 text-white p-6 rounded-3xl shadow-sm">
          <div>
            <span className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">Food Donor Dashboard</span>
            <h1 className="text-2xl font-bold font-heading mt-1">Welcome back, {user?.name}!</h1>
            <p className="text-xs text-slate-300 mt-1">Manage your active food donations and rescue history.</p>
          </div>
          <Link
            to="/donor/create"
            className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            + Create Donation
          </Link>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">Total Listed</span>
              <Package className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-heading">{totalDonations}</div>
            <span className="text-[10px] text-slate-400">All-time listings</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">Active Listings</span>
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <div className="text-2xl font-extrabold text-amber-600 font-heading">{activeDonations}</div>
            <span className="text-[10px] text-slate-400">In process / claimed</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">Delivered</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-2xl font-extrabold text-emerald-600 font-heading">{completedDonations}</div>
            <span className="text-[10px] text-slate-400">Successfully rescued</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">Food Quantity Rescued</span>
              <Utensils className="w-5 h-5 text-teal-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-heading">{rescuedFoodQuantity}</div>
            <span className="text-[10px] text-slate-400">Units / packets fed</span>
          </div>
        </div>

        {/* Recent Listings */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 font-heading">Your Recent Food Listings</h2>
            <Link to="/donor/my-donations" className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1">
              View All ({donations.length})
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="py-12 text-center text-slate-400 text-xs">Loading listings...</div>
          ) : donations.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-2xl border border-dashed border-slate-300 space-y-3">
              <Utensils className="w-10 h-10 mx-auto text-slate-300" />
              <h3 className="font-bold text-slate-700 text-sm">No food donations listed yet</h3>
              <p className="text-xs text-slate-500">List surplus food from your establishment to prevent wastage.</p>
              <Link
                to="/donor/create"
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-sm"
              >
                <PlusCircle className="w-4 h-4" />
                Create First Donation
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {donations.slice(0, 3).map((donation) => (
                <DonationCard
                  key={donation.id}
                  donation={donation}
                  onViewDetails={(id) => navigate(`/donor/donations/${id}`)}
                />
              ))}
            </div>
          )}
        </div>

      </div>
    </DashboardLayout>
  );
};

export default DonorDashboard;

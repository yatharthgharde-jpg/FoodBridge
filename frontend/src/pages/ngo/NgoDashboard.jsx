import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import DonationCard from '../../components/DonationCard';
import { MapPin, Package, CheckCircle2, ShieldCheck, Clock, Utensils, AlertTriangle, Truck, ArrowRight } from 'lucide-react';

const NgoDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [nearbyCount, setNearbyCount] = useState(0);
  const [claimedDonations, setClaimedDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [claimingId, setClaimingId] = useState(null);

  const fetchNgoData = async () => {
    try {
      const [nearbyRes, claimedRes] = await Promise.all([
        API.get(`/donations?status=Available&lat=${user?.latitude || 18.5204}&lng=${user?.longitude || 73.8567}`),
        API.get(`/donations?ngo_id=${user?.ngo?.id || ''}`)
      ]);
      setNearbyCount(nearbyRes.data?.length || 0);
      setClaimedDonations(claimedRes.data || []);
    } catch (err) {
      console.error("Error fetching NGO dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchNgoData();
  }, [user]);

  const handleClaim = async (donationId) => {
    if (!user?.ngo || user.ngo.verification_status !== 'verified') {
      alert("Your NGO verification is pending admin approval. Only admin-verified NGOs can claim food donations.");
      return;
    }
    setClaimingId(donationId);
    try {
      await API.post(`/donations/${donationId}/claim`);
      alert("Food donation claimed successfully!");
      fetchNgoData();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to claim donation.");
    } finally {
      setClaimingId(null);
    }
  };

  const isVerified = user?.ngo?.verification_status === 'verified';
  const activeDeliveriesCount = claimedDonations.filter(d => ['Pickup Assigned', 'Picked Up'].includes(d.status)).length;
  const totalMealsReceived = claimedDonations
    .filter(d => d.status === 'Delivered')
    .reduce((acc, curr) => acc + (curr.quantity || 0), 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        
        {/* Verification Status Banner */}
        {!isVerified && (
          <div className="bg-amber-500 text-slate-950 p-4 rounded-3xl flex items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 shrink-0 text-slate-950" />
              <div>
                <h3 className="font-extrabold text-sm font-heading">Verification Pending Admin Approval</h3>
                <p className="text-xs opacity-90">Your NGO profile is being reviewed by FoodBridge Admin. You will be able to claim food once verified.</p>
              </div>
            </div>
            <Link to="/ngo/profile" className="px-3.5 py-1.5 bg-slate-950 text-white rounded-xl text-xs font-bold shrink-0">
              View Status
            </Link>
          </div>
        )}

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-emerald-950 to-slate-900 text-white p-6 rounded-3xl shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">NGO Partner Portal</span>
              {isVerified && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Verified NGO
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold font-heading mt-1">{user?.ngo?.organization_name || user?.name}</h1>
            <p className="text-xs text-slate-300 mt-1">Service Area: {user?.ngo?.service_area || 'Pune'}</p>
          </div>

          <Link
            to="/ngo/nearby"
            className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 shrink-0"
          >
            <MapPin className="w-4 h-4" />
            Find Nearby Food ({nearbyCount})
          </Link>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">Available Nearby</span>
              <MapPin className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-heading">{nearbyCount}</div>
            <span className="text-[10px] text-slate-400">Within service area</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">Claimed Donations</span>
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-2xl font-extrabold text-blue-600 font-heading">{claimedDonations.length}</div>
            <span className="text-[10px] text-slate-400">Total claimed</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">Active Deliveries</span>
              <Truck className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-2xl font-extrabold text-purple-600 font-heading">{activeDeliveriesCount}</div>
            <span className="text-[10px] text-slate-400">In transport</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">Meals Received</span>
              <Utensils className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-heading">{totalMealsReceived}</div>
            <span className="text-[10px] text-slate-400">Fed to beneficiaries</span>
          </div>
        </div>

        {/* Claimed Listings Tracking */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 font-heading">Your Claimed Donations Progress</h2>
            <Link to="/ngo/claimed" className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1">
              View All Claimed
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="py-12 text-center text-xs text-slate-400">Loading claimed food...</div>
          ) : claimedDonations.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-2xl border border-dashed border-slate-300 space-y-3">
              <Package className="w-10 h-10 mx-auto text-slate-300" />
              <h3 className="font-bold text-slate-700 text-sm">No food claimed yet</h3>
              <p className="text-xs text-slate-500">Discover surplus food donations nearby and claim them before expiry.</p>
              <Link
                to="/ngo/nearby"
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-sm"
              >
                Browse Nearby Food
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {claimedDonations.slice(0, 3).map((donation) => (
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

export default NgoDashboard;

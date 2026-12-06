import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import DonationCard from '../../components/DonationCard';
import MapView from '../../components/MapView';
import { MapPin, Map, List, Filter, Search, ShieldCheck } from 'lucide-react';

const NearbyDonations = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [donations, setDonations] = useState([]);
  const [foodTypeFilter, setFoodTypeFilter] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'map'
  const [loading, setLoading] = useState(true);
  const [claimingId, setClaimingId] = useState(null);

  const fetchNearby = async () => {
    try {
      const res = await API.get(
        `/donations?status=Available&food_type=${foodTypeFilter}&lat=${user?.latitude || 18.5204}&lng=${user?.longitude || 73.8567}`
      );
      setDonations(res.data || []);
    } catch (err) {
      console.error("Error fetching nearby donations", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchNearby();
  }, [user, foodTypeFilter]);

  const handleClaim = async (id) => {
    if (!user?.ngo || user.ngo.verification_status !== 'verified') {
      alert("Your NGO account is pending admin verification. Only verified NGOs can claim surplus food.");
      return;
    }
    setClaimingId(id);
    try {
      await API.post(`/donations/${id}/claim`);
      alert("Success! Donation claimed. You can now request a volunteer driver for pickup.");
      fetchNearby();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to claim donation.");
    } finally {
      setClaimingId(null);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 font-heading">Discover Nearby Surplus Food</h1>
            <p className="text-xs text-slate-500">Available donations sorted by distance from your organization</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                viewMode === 'grid'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <List className="w-4 h-4" /> Grid
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                viewMode === 'map'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Map className="w-4 h-4" /> Map View
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">Diet:</span>
          {['All', 'Veg', 'Non-Veg'].map((type) => (
            <button
              key={type}
              onClick={() => setFoodTypeFilter(type)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                foodTypeFilter === type
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {type === 'Veg' ? '🟢 Veg' : type === 'Non-Veg' ? '🔴 Non-Veg' : 'All Category'}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">Searching nearby food donations...</div>
        ) : donations.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
            <MapPin className="w-10 h-10 mx-auto text-slate-300" />
            <h3 className="font-bold text-slate-700 text-sm">No available donations found</h3>
            <p className="text-xs text-slate-500">Check back soon or broaden your search criteria.</p>
          </div>
        ) : viewMode === 'map' ? (
          <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <MapView items={donations} center={[user?.latitude || 18.5204, user?.longitude || 73.8567]} height="500px" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {donations.map((donation) => (
              <DonationCard
                key={donation.id}
                donation={donation}
                showClaimBtn={true}
                isClaiming={claimingId === donation.id}
                onClaim={handleClaim}
                onViewDetails={(id) => navigate(`/donor/donations/${id}`)}
              />
            ))}
          </div>
        )}

      </div>
    </DashboardLayout>
  );
};

export default NearbyDonations;

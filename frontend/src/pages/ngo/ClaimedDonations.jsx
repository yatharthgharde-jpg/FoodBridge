import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import DonationCard from '../../components/DonationCard';
import { Package, Truck, UserPlus } from 'lucide-react';

const ClaimedDonations = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchClaimed = async () => {
    try {
      const res = await API.get(`/donations?ngo_id=${user?.ngo?.id || ''}`);
      setDonations(res.data || []);
    } catch (err) {
      console.error("Error fetching claimed donations", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchClaimed();
  }, [user]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">Claimed Food Donations</h1>
          <p className="text-xs text-slate-500">Food items claimed by your organization awaiting pickup or delivery</p>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">Loading claimed items...</div>
        ) : donations.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
            <Package className="w-10 h-10 mx-auto text-slate-300" />
            <h3 className="font-bold text-slate-700 text-sm">No claimed donations yet</h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {donations.map((donation) => (
              <DonationCard
                key={donation.id}
                donation={donation}
                onViewDetails={(id) => navigate(`/donor/donations/${id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ClaimedDonations;

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import DonationCard from '../../components/DonationCard';
import { PlusCircle, Package, Search, Filter } from 'lucide-react';

const MyDonations = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [donations, setDonations] = useState([]);
  const [filterStatus, setFilterStatus] = useState('All');
  const [loading, setLoading] = useState(true);

  const fetchDonations = async () => {
    try {
      const res = await API.get(`/donations?donor_id=${user.id}`);
      setDonations(res.data || []);
    } catch (err) {
      console.error("Error fetching my donations", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchDonations();
  }, [user]);

  const filteredDonations = donations.filter(d => {
    if (filterStatus === 'All') return true;
    return d.status === filterStatus;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 font-heading">My Food Donations</h1>
            <p className="text-xs text-slate-500">Manage, edit, or track all donations created by your organization</p>
          </div>
          <Link
            to="/donor/create"
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            + New Donation
          </Link>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {['All', 'Available', 'Claimed', 'Pickup Assigned', 'Picked Up', 'Delivered', 'Expired', 'Cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                filterStatus === st
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {st} ({st === 'All' ? donations.length : donations.filter(d => d.status === st).length})
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">Loading your donations...</div>
        ) : filteredDonations.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
            <Package className="w-10 h-10 mx-auto text-slate-300" />
            <h3 className="font-bold text-slate-700 text-sm">No donations match status "{filterStatus}"</h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDonations.map((donation) => (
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

export default MyDonations;

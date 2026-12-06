import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import StatusBadge from '../../components/StatusBadge';
import { Package } from 'lucide-react';

const AdminDonations = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const res = await API.get('/donations');
        setDonations(res.data || []);
      } catch (err) {
        console.error("Error loading donations", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">All Platform Food Listings</h1>
          <p className="text-xs text-slate-500">Monitor surplus food donations across all donors and NGOs</p>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">Loading listings...</div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden text-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                    <th className="p-4">Food Item</th>
                    <th className="p-4">Donor</th>
                    <th className="p-4">Quantity</th>
                    <th className="p-4">Pickup Location</th>
                    <th className="p-4">Claimed NGO</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {donations.map((d) => (
                    <tr key={d.id} className="hover:bg-slate-50">
                      <td className="p-4 font-bold text-slate-900">{d.food_name}</td>
                      <td className="p-4">{d.donor_name}</td>
                      <td className="p-4 font-semibold text-emerald-700">{d.quantity} {d.unit}</td>
                      <td className="p-4 max-w-xs truncate">{d.pickup_location}</td>
                      <td className="p-4 font-medium">{d.claimed_by_ngo_name || '-'}</td>
                      <td className="p-4"><StatusBadge status={d.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AdminDonations;

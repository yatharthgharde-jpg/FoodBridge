import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import ExpiryBadge from '../../components/ExpiryBadge';
import StatusBadge from '../../components/StatusBadge';
import MapView from '../../components/MapView';
import { ArrowLeft, Building2, MapPin, Clock, Package, Phone, User, History, Ban, CheckCircle2 } from 'lucide-react';

const DonationDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [donation, setDonation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  const fetchDetail = async () => {
    try {
      const res = await API.get(`/donations/${id}`);
      setDonation(res.data);
    } catch (err) {
      console.error("Error loading donation detail", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const handleCancel = async () => {
    if (!window.confirm("Are you sure you want to cancel this donation?")) return;
    setCancelling(true);
    try {
      await API.post(`/donations/${id}/cancel`);
      fetchDetail();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to cancel donation.');
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="py-12 text-center text-xs text-slate-400">Loading donation details...</div>
      </DashboardLayout>
    );
  }

  if (!donation) {
    return (
      <DashboardLayout>
        <div className="py-12 text-center text-xs text-slate-500">Donation not found</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Top Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-600"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <StatusBadge status={donation.status} />
                <span className="text-xs font-semibold text-slate-400">ID #{donation.id}</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-900 font-heading mt-0.5">{donation.food_name}</h1>
            </div>
          </div>

          {user?.role === 'donor' && ['Available', 'Claimed'].includes(donation.status) && (
            <button
              onClick={handleCancel}
              disabled={cancelling}
              className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl border border-rose-200 transition-colors flex items-center gap-1.5"
            >
              <Ban className="w-4 h-4" />
              {cancelling ? 'Cancelling...' : 'Cancel Donation'}
            </button>
          )}
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Main Column */}
          <div className="md:col-span-2 space-y-6">
            
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="relative h-56 rounded-2xl overflow-hidden bg-slate-100">
                <img
                  src={donation.image || "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80"}
                  alt={donation.food_name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <ExpiryBadge
                    expiryTime={donation.expiry_time}
                    initialMinutes={donation.remaining_minutes}
                    status={donation.status}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 block font-medium">Quantity</span>
                  <span className="font-bold text-slate-800 text-sm">{donation.quantity} {donation.unit}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Category</span>
                  <span className="font-bold text-slate-800 text-sm">{donation.food_type === 'Veg' ? '🟢 Vegetarian' : '🔴 Non-Vegetarian'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Preparation Time</span>
                  <span className="font-semibold text-slate-700">{donation.preparation_time || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Pickup Deadline</span>
                  <span className="font-semibold text-slate-700">{donation.pickup_deadline || 'N/A'}</span>
                </div>
              </div>

              {donation.description && (
                <div>
                  <h4 className="text-xs font-bold text-slate-700 mb-1">Description</h4>
                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                    {donation.description}
                  </p>
                </div>
              )}

              {donation.condition_notes && (
                <div>
                  <h4 className="text-xs font-bold text-slate-700 mb-1">Condition & Safety Notes</h4>
                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                    {donation.condition_notes}
                  </p>
                </div>
              )}
            </div>

            {/* Map View */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-600" />
                Pickup Location Map
              </h3>
              <p className="text-xs text-slate-500">{donation.pickup_location}</p>
              <MapView items={[donation]} center={[donation.latitude || 18.5204, donation.longitude || 73.8567]} height="250px" />
            </div>

            {/* Timeline History */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <History className="w-4 h-4 text-emerald-600" />
                Donation Status History Log
              </h3>

              <div className="space-y-3 relative pl-4 border-l-2 border-slate-200">
                {donation.history && donation.history.map((log) => (
                  <div key={log.id} className="relative">
                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
                    <div className="text-xs font-bold text-slate-800">{log.status}</div>
                    <div className="text-[11px] text-slate-500">
                      Changed by: <strong>{log.changed_by_name || 'System'}</strong> on {log.timestamp ? new Date(log.timestamp).toLocaleString() : ''}
                    </div>
                    {log.notes && <p className="text-xs text-slate-600 mt-1 italic bg-slate-50 p-2 rounded-lg">{log.notes}</p>}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar Info Column */}
          <div className="space-y-6">
            
            {/* Donor Info */}
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Donor Information</h3>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">{donation.donor_name}</div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Phone className="w-3 h-3 text-slate-400" />
                    {donation.donor_phone}
                  </div>
                </div>
              </div>
            </div>

            {/* Claimed NGO Info */}
            {donation.claimed_by_ngo_name ? (
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Claimed By NGO</h3>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">{donation.claimed_by_ngo_name}</div>
                    <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">Verified NGO Partner</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 p-5 rounded-3xl border border-dashed border-slate-300 text-center text-xs text-slate-500">
                Awaiting claim by a verified NGO
              </div>
            )}

            {/* Pickup Task & Volunteer Details */}
            {donation.pickup_task && (
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Volunteer Dispatch</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Pickup Status:</span>
                    <StatusBadge status={donation.pickup_task.pickup_status} />
                  </div>
                  {donation.pickup_task.volunteer_name ? (
                    <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                      <User className="w-4 h-4 text-slate-400" />
                      <div>
                        <div className="font-bold text-slate-800">{donation.pickup_task.volunteer_name}</div>
                        <div className="text-[11px] text-slate-500">{donation.pickup_task.volunteer_phone}</div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-[11px] text-slate-400 italic">Volunteer assignment pending...</div>
                  )}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
};

export default DonationDetails;

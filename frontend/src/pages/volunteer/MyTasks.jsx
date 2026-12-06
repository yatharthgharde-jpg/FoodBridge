import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import MapView from '../../components/MapView';
import { Truck, MapPin, CheckCircle2, Navigation, Phone, ArrowRight, ShieldCheck } from 'lucide-react';

const MyTasks = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchMyTasks = async () => {
    try {
      const res = await API.get(`/tasks?volunteer_id=${user?.volunteer?.id || ''}`);
      setTasks(res.data || []);
    } catch (err) {
      console.error("Error fetching volunteer tasks", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchMyTasks();
  }, [user]);

  const handleUpdateStatus = async (taskId, newStatus) => {
    setUpdatingId(taskId);
    try {
      await API.put(`/tasks/${taskId}/status`, { status: newStatus });
      fetchMyTasks();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to update status.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">My Active Pickup & Delivery Tasks</h1>
          <p className="text-xs text-slate-500">Update status step-by-step as you pick up and deliver food</p>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">Loading your tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
            <Truck className="w-10 h-10 mx-auto text-slate-300" />
            <h3 className="font-bold text-slate-700 text-sm">No active tasks assigned</h3>
          </div>
        ) : (
          <div className="space-y-6">
            {tasks.map((task) => {
              const currentStatus = task.pickup_status;
              const isDelivered = currentStatus === 'Delivered';

              return (
                <div key={task.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                  
                  {/* Task Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <StatusBadge status={currentStatus} />
                        <span className="text-xs font-semibold text-slate-400">Task #{task.id}</span>
                      </div>
                      <h2 className="text-xl font-bold text-slate-900">{task.donation?.food_name}</h2>
                    </div>

                    <div className="text-right text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <span className="text-slate-400 block font-medium">Quantity</span>
                      <span className="font-bold text-emerald-700 text-sm">{task.donation?.quantity} {task.donation?.unit}</span>
                    </div>
                  </div>

                  {/* Workflow Stepper */}
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-3">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Delivery Workflow Stepper</h4>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <button
                        onClick={() => handleUpdateStatus(task.id, 'Going for Pickup')}
                        disabled={isDelivered || updatingId === task.id}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                          currentStatus === 'Going for Pickup'
                            ? 'bg-amber-500 text-slate-950 shadow-sm'
                            : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        1. Going for Pickup
                      </button>

                      <button
                        onClick={() => handleUpdateStatus(task.id, 'Food Picked Up')}
                        disabled={isDelivered || updatingId === task.id}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                          currentStatus === 'Food Picked Up'
                            ? 'bg-purple-600 text-white shadow-sm'
                            : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        2. Food Picked Up
                      </button>

                      <button
                        onClick={() => handleUpdateStatus(task.id, 'Going for Delivery')}
                        disabled={isDelivered || updatingId === task.id}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                          currentStatus === 'Going for Delivery'
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        3. Going for Delivery
                      </button>

                      <button
                        onClick={() => handleUpdateStatus(task.id, 'Delivered')}
                        disabled={isDelivered || updatingId === task.id}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                          currentStatus === 'Delivered'
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-white text-emerald-700 border border-emerald-300 hover:bg-emerald-50'
                        }`}
                      >
                        4. Mark Delivered ✓
                      </button>
                    </div>
                  </div>

                  {/* Task Addresses & Map */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="bg-amber-50/50 border border-amber-200 p-4 rounded-2xl space-y-1">
                      <span className="font-bold text-amber-900 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-amber-700" />
                        Donor Pickup Address
                      </span>
                      <p className="text-slate-800 font-semibold">{task.donation?.pickup_location}</p>
                      <p className="text-slate-500">Donor Contact: <strong>{task.donation?.donor_phone}</strong></p>
                    </div>

                    <div className="bg-emerald-50/50 border border-emerald-200 p-4 rounded-2xl space-y-1">
                      <span className="font-bold text-emerald-900 flex items-center gap-1.5">
                        <Navigation className="w-4 h-4 text-emerald-700" />
                        NGO Delivery Destination
                      </span>
                      <p className="text-slate-800 font-semibold">{task.ngo_name || 'Verified Partner NGO'}</p>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default MyTasks;

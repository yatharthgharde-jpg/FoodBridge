import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import { MapPin, CheckCircle, Package, Building2, Truck } from 'lucide-react';

const AvailableTasks = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [acceptingId, setAcceptingId] = useState(null);

  const fetchAvailableTasks = async () => {
    try {
      const res = await API.get('/tasks?status=Available Task');
      setTasks(res.data || []);
    } catch (err) {
      console.error("Error loading available tasks", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAvailableTasks();
  }, []);

  const handleAcceptTask = async (taskId) => {
    setAcceptingId(taskId);
    try {
      await API.post(`/tasks/${taskId}/accept`);
      alert("Pickup task accepted! Navigating to active task workflow.");
      navigate('/volunteer/my-tasks');
    } catch (err) {
      alert(err.response?.data?.error || "Failed to accept task.");
    } finally {
      setAcceptingId(null);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">Available Food Pickup Tasks</h1>
          <p className="text-xs text-slate-500">Pick up food from surplus donors and deliver to local NGOs</p>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">Searching pickup tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
            <Truck className="w-10 h-10 mx-auto text-slate-300" />
            <h3 className="font-bold text-slate-700 text-sm">No available pickup tasks right now</h3>
            <p className="text-xs text-slate-500">Check back soon when NGOs claim surplus food listings.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tasks.map((task) => (
              <div key={task.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <StatusBadge status={task.pickup_status} />
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                      {task.donation?.quantity} {task.donation?.unit}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-lg">{task.donation?.food_name}</h3>

                  <div className="space-y-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-700 block">Pickup Location:</span>
                        <span>{task.donation?.pickup_location}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 pt-2 border-t border-slate-200/60">
                      <Building2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-700 block">Claimed NGO Destination:</span>
                        <span>{task.ngo_name || 'Verified Local NGO'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleAcceptTask(task.id)}
                  disabled={acceptingId === task.id}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  {acceptingId === task.id ? 'Accepting Task...' : 'Accept Pickup Task'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AvailableTasks;

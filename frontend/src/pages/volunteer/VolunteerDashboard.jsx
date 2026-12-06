import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Truck, CheckCircle2, MapPin, Power, Clock, Utensils, ArrowRight } from 'lucide-react';

const VolunteerDashboard = () => {
  const { user, updateProfileState } = useAuth();
  const navigate = useNavigate();

  const [availableTasks, setAvailableTasks] = useState([]);
  const [myTasks, setMyTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(false);

  const isAvailable = user?.volunteer?.availability === 'available';

  const fetchVolunteerData = async () => {
    try {
      const [availRes, myRes] = await Promise.all([
        API.get('/tasks?status=Available Task'),
        API.get(`/tasks?volunteer_id=${user?.volunteer?.id || ''}`)
      ]);
      setAvailableTasks(availRes.data || []);
      setMyTasks(myRes.data || []);
    } catch (err) {
      console.error("Error fetching volunteer dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchVolunteerData();
  }, [user]);

  const handleToggleAvailability = async () => {
    setToggling(true);
    const newStatus = isAvailable ? 'offline' : 'available';
    try {
      const res = await API.put('/volunteers/availability', { availability: newStatus });
      // Update local context
      const updatedUser = { ...user, volunteer: res.data.volunteer };
      updateProfileState(updatedUser);
    } catch (err) {
      alert("Failed to update availability status");
    } finally {
      setToggling(false);
    }
  };

  const completedCount = myTasks.filter(t => t.pickup_status === 'Delivered').length;
  const activeTask = myTasks.find(t => t.pickup_status !== 'Delivered');

  return (
    <DashboardLayout>
      <div className="space-y-6">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-blue-950 to-slate-900 text-white p-6 rounded-3xl shadow-sm">
          <div>
            <span className="text-xs font-semibold text-blue-300 uppercase tracking-wider">Volunteer Transport Portal</span>
            <h1 className="text-2xl font-bold font-heading mt-1">Hello, {user?.name}!</h1>
            <p className="text-xs text-slate-300 mt-1">Vehicle: {user?.volunteer?.vehicle_type || 'Two Wheeler'} • Radius: {user?.volunteer?.service_radius} km</p>
          </div>

          <button
            onClick={handleToggleAvailability}
            disabled={toggling}
            className={`px-5 py-3 rounded-2xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 shrink-0 ${
              isAvailable
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
            }`}
          >
            <Power className="w-4 h-4" />
            {isAvailable ? 'Status: Online (Available)' : 'Status: Offline'}
          </button>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">Available Pickup Requests</span>
              <MapPin className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-heading">{availableTasks.length}</div>
            <span className="text-[10px] text-slate-400">Nearby tasks</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">Active Assigned Task</span>
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <div className="text-2xl font-extrabold text-amber-600 font-heading">{activeTask ? 1 : 0}</div>
            <span className="text-[10px] text-slate-400">In progress</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">Completed Deliveries</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-2xl font-extrabold text-emerald-600 font-heading">{completedCount}</div>
            <span className="text-[10px] text-slate-400">Total food runs</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">Availability</span>
              <Power className="w-5 h-5 text-blue-600" />
            </div>
            <div className={`text-sm font-extrabold font-heading ${isAvailable ? 'text-emerald-600' : 'text-slate-400'}`}>
              {isAvailable ? 'ONLINE' : 'OFFLINE'}
            </div>
            <span className="text-[10px] text-slate-400">Toggle above</span>
          </div>
        </div>

        {/* Current Active Task Banner */}
        {activeTask && (
          <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-3xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Current Active Mission</span>
              <span className="px-3 py-1 bg-emerald-600 text-white font-bold text-xs rounded-full">
                {activeTask.pickup_status}
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">{activeTask.donation?.food_name}</h3>
            <p className="text-xs text-slate-600">Pickup Location: <strong>{activeTask.donation?.pickup_location}</strong></p>
            <Link
              to="/volunteer/my-tasks"
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm"
            >
              Update Workflow Status
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
};

export default VolunteerDashboard;

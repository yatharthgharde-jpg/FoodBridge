import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import { Truck, CheckCircle2, User, Phone, MapPin } from 'lucide-react';

const ActiveDeliveries = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await API.get(`/tasks?ngo_id=${user?.ngo?.id || ''}`);
        setTasks(res.data || []);
      } catch (err) {
        console.error("Error loading active deliveries", err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchTasks();
  }, [user]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">Active Food Deliveries</h1>
          <p className="text-xs text-slate-500">Track volunteer pickup and transport progress in real-time</p>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">Loading deliveries...</div>
        ) : tasks.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
            <Truck className="w-10 h-10 mx-auto text-slate-300" />
            <h3 className="font-bold text-slate-700 text-sm">No active delivery tasks</h3>
          </div>
        ) : (
          <div className="space-y-4">
            {tasks.map((task) => (
              <div key={task.id} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex flex-col sm:flex-row justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={task.pickup_status} />
                    <span className="text-xs text-slate-400">Task #{task.id}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">{task.donation?.food_name}</h3>
                  <p className="text-xs text-slate-600 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    Pickup Location: {task.donation?.pickup_location}
                  </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs space-y-1.5 shrink-0 min-w-[200px]">
                  <span className="text-slate-400 font-semibold block uppercase text-[10px]">Volunteer Driver</span>
                  {task.volunteer_name ? (
                    <>
                      <div className="font-bold text-slate-800">{task.volunteer_name}</div>
                      <div className="text-slate-500">{task.volunteer_phone}</div>
                    </>
                  ) : (
                    <div className="text-slate-400 italic">Awaiting volunteer acceptance...</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ActiveDeliveries;

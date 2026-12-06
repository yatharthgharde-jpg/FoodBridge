import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import { Users, Ban, CheckCircle2, Shield, Search } from 'lucide-react';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [roleFilter, setRoleFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [suspendingId, setSuspendingId] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await API.get('/admin/users');
      setUsers(res.data || []);
    } catch (err) {
      console.error("Error fetching users", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleSuspend = async (userId) => {
    setSuspendingId(userId);
    try {
      await API.post(`/admin/users/${userId}/suspend`);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to update suspend state.");
    } finally {
      setSuspendingId(null);
    }
  };

  const filteredUsers = users.filter(u => roleFilter === 'All' || u.role === roleFilter);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">User Directory & Governance</h1>
          <p className="text-xs text-slate-500">Monitor all registered donors, NGOs, volunteers, and administrative accounts</p>
        </div>

        {/* Role Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {['All', 'donor', 'ngo', 'volunteer', 'admin'].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-colors ${
                roleFilter === r
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {r} ({r === 'All' ? users.length : users.filter(u => u.role === r).length})
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">Loading directory...</div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                    <th className="p-4">User</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Contact</th>
                    <th className="p-4">Address</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Account Governance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-4 font-bold text-slate-900">{u.name}</td>
                      <td className="p-4 uppercase text-[10px] font-bold text-purple-700">{u.role}</td>
                      <td className="p-4">{u.email}<br/><span className="text-slate-400">{u.phone}</span></td>
                      <td className="p-4 text-slate-500 max-w-xs truncate">{u.address}</td>
                      <td className="p-4">
                        {u.is_suspended ? (
                          <span className="px-2 py-0.5 bg-rose-100 text-rose-800 font-bold rounded">Suspended</span>
                        ) : (
                          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded">Active</span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        {u.role !== 'admin' && (
                          <button
                            onClick={() => handleToggleSuspend(u.id)}
                            disabled={suspendingId === u.id}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                              u.is_suspended
                                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                            }`}
                          >
                            {u.is_suspended ? 'Unsuspend' : 'Suspend User'}
                          </button>
                        )}
                      </td>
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

export default UserManagement;

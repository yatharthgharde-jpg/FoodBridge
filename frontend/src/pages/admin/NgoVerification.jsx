import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import { ShieldCheck, Check, X, Building2, FileText, AlertTriangle } from 'lucide-react';

const NgoVerification = () => {
  const [ngos, setNgos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchNgos = async () => {
    try {
      const res = await API.get('/ngos');
      setNgos(res.data || []);
    } catch (err) {
      console.error("Error fetching NGOs", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNgos();
  }, []);

  const handleVerify = async (id, status) => {
    setUpdatingId(id);
    try {
      await API.post(`/admin/ngos/${id}/verify`, { status });
      fetchNgos();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to update verification status.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">NGO Verification Management</h1>
          <p className="text-xs text-slate-500">Review NGO registration certificates and grant permission to claim food</p>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">Loading NGOs...</div>
        ) : ngos.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 text-xs text-slate-500">
            No NGO applications found.
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                    <th className="p-4">Organization & Contact</th>
                    <th className="p-4">Reg Number</th>
                    <th className="p-4">Beneficiaries</th>
                    <th className="p-4">Document</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {ngos.map((ngo) => (
                    <tr key={ngo.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-4">
                        <div className="font-bold text-slate-900 text-sm">{ngo.organization_name}</div>
                        <div className="text-[11px] text-slate-500">{ngo.user_email} • {ngo.user_phone}</div>
                      </td>
                      <td className="p-4 font-mono font-semibold">{ngo.registration_number}</td>
                      <td className="p-4 font-semibold text-emerald-700">{ngo.beneficiaries} / day</td>
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1 text-xs text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
                          <FileText className="w-3.5 h-3.5" />
                          {ngo.verification_document || 'cert.pdf'}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          ngo.verification_status === 'verified'
                            ? 'bg-emerald-100 text-emerald-800'
                            : ngo.verification_status === 'rejected'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {ngo.verification_status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleVerify(ngo.id, 'verified')}
                            disabled={updatingId === ngo.id || ngo.verification_status === 'verified'}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-200 text-white font-bold rounded-lg transition-colors flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" /> Approve
                          </button>
                          <button
                            onClick={() => handleVerify(ngo.id, 'rejected')}
                            disabled={updatingId === ngo.id || ngo.verification_status === 'rejected'}
                            className="px-3 py-1.5 bg-rose-100 hover:bg-rose-200 disabled:bg-slate-100 text-rose-700 font-bold rounded-lg transition-colors flex items-center gap-1"
                          >
                            <X className="w-3.5 h-3.5" /> Reject
                          </button>
                        </div>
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

export default NgoVerification;

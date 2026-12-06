import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import { Download, FileSpreadsheet, Award, Utensils, Building2, TrendingUp } from 'lucide-react';

const Reports = () => {
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await API.get('/admin/reports');
        setReports(res.data);
      } catch (err) {
        console.error("Error fetching reports", err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const handleExportCSV = () => {
    if (!reports) return;
    const csvRows = [];
    csvRows.push(["Category", "Name / Organization", "Count / Value"]);
    
    (reports.top_donors || []).forEach(d => {
      csvRows.push(["Top Donor", d.name, d.donations_count]);
    });
    
    (reports.top_ngos || []).forEach(n => {
      csvRows.push(["Top NGO", n.organization_name, n.claimed_count]);
    });

    const csvContent = "data:text/csv;charset=utf-8," + csvRows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `FoodBridge_Impact_Report_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 font-heading">Impact Reports & Analytics</h1>
            <p className="text-xs text-slate-500">Summary reports of food rescued, top partners, and operational efficiency</p>
          </div>
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export Impact Report (CSV)
          </button>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">Generating reports...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Top Donors Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                Most Active Food Donors
              </h3>
              <div className="divide-y divide-slate-100 text-xs">
                {(reports?.top_donors || []).map((donor, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-800">{donor.name}</div>
                      <div className="text-[11px] text-slate-400">{donor.donations_count} total donations</div>
                    </div>
                    <div className="font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-xl">
                      {donor.total_quantity} units
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top NGOs Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-600" />
                Most Active Verified NGOs
              </h3>
              <div className="divide-y divide-slate-100 text-xs">
                {(reports?.top_ngos || []).map((ngo, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between">
                    <div className="font-bold text-slate-800">{ngo.organization_name}</div>
                    <div className="font-extrabold text-blue-700 bg-blue-50 px-3 py-1 rounded-xl">
                      {ngo.claimed_count} deliveries completed
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </DashboardLayout>
  );
};

export default Reports;

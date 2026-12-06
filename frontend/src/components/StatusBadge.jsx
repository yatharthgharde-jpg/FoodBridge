import React from 'react';

const StatusBadge = ({ status }) => {
  const getStyle = () => {
    switch (status) {
      case 'Available':
      case 'Available Task':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Claimed':
      case 'Accepted':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Pickup Assigned':
      case 'Going for Pickup':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Picked Up':
      case 'Food Picked Up':
      case 'Going for Delivery':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Delivered':
        return 'bg-emerald-600 text-white font-semibold shadow-sm';
      case 'Expired':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'Cancelled':
        return 'bg-slate-200 text-slate-700 border-slate-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border ${getStyle()}`}>
      {status}
    </span>
  );
};

export default StatusBadge;

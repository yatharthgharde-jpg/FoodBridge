import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusCircle, 
  PackageCheck, 
  History, 
  User, 
  Building2, 
  MapPin, 
  Truck, 
  Users, 
  ShieldCheck, 
  BarChart3, 
  FileSpreadsheet,
  CheckCircle,
  Bell
} from 'lucide-react';

const Sidebar = ({ role }) => {
  const getNavItems = () => {
    switch (role) {
      case 'donor':
        return [
          { label: 'Overview', path: '/donor/dashboard', icon: LayoutDashboard },
          { label: 'Create Donation', path: '/donor/create', icon: PlusCircle },
          { label: 'My Donations', path: '/donor/my-donations', icon: PackageCheck },
          { label: 'Profile Settings', path: '/donor/profile', icon: User },
        ];
      case 'ngo':
        return [
          { label: 'Overview', path: '/ngo/dashboard', icon: LayoutDashboard },
          { label: 'Nearby Food', path: '/ngo/nearby', icon: MapPin },
          { label: 'Claimed Food', path: '/ngo/claimed', icon: PackageCheck },
          { label: 'Active Deliveries', path: '/ngo/deliveries', icon: Truck },
          { label: 'NGO Profile', path: '/ngo/profile', icon: Building2 },
        ];
      case 'volunteer':
        return [
          { label: 'Overview', path: '/volunteer/dashboard', icon: LayoutDashboard },
          { label: 'Available Tasks', path: '/volunteer/tasks', icon: MapPin },
          { label: 'My Active Tasks', path: '/volunteer/my-tasks', icon: Truck },
          { label: 'Profile & Vehicle', path: '/volunteer/profile', icon: User },
        ];
      case 'admin':
        return [
          { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
          { label: 'NGO Verifications', path: '/admin/verifications', icon: ShieldCheck },
          { label: 'User Directory', path: '/admin/users', icon: Users },
          { label: 'All Donations', path: '/admin/donations', icon: PackageCheck },
          { label: 'Analytics & Reports', path: '/admin/reports', icon: BarChart3 },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="w-64 shrink-0 bg-white border-r border-slate-200 min-h-[calc(100vh-4rem)] p-4 space-y-6 hidden md:block">
      <div className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
        {role} Menu
      </div>
      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-700 font-bold shadow-xs border border-emerald-200/60'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;

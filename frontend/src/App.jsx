import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import HowItWorksPage from './pages/HowItWorksPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Donor Pages
import DonorDashboard from './pages/donor/DonorDashboard';
import CreateDonation from './pages/donor/CreateDonation';
import MyDonations from './pages/donor/MyDonations';
import DonationDetails from './pages/donor/DonationDetails';
import Profile from './pages/donor/Profile';

// NGO Pages
import NgoDashboard from './pages/ngo/NgoDashboard';
import NearbyDonations from './pages/ngo/NearbyDonations';
import ClaimedDonations from './pages/ngo/ClaimedDonations';
import ActiveDeliveries from './pages/ngo/ActiveDeliveries';
import NgoProfile from './pages/ngo/NgoProfile';

// Volunteer Pages
import VolunteerDashboard from './pages/volunteer/VolunteerDashboard';
import AvailableTasks from './pages/volunteer/AvailableTasks';
import MyTasks from './pages/volunteer/MyTasks';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import NgoVerification from './pages/admin/NgoVerification';
import UserManagement from './pages/admin/UserManagement';
import AdminDonations from './pages/admin/AdminDonations';
import Reports from './pages/admin/Reports';

function App() {
  return (
    <Router>
      <AuthProvider>
        <NotificationProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Donor Routes */}
            <Route path="/donor/dashboard" element={<ProtectedRoute allowedRoles={['donor']}><DonorDashboard /></ProtectedRoute>} />
            <Route path="/donor/create" element={<ProtectedRoute allowedRoles={['donor']}><CreateDonation /></ProtectedRoute>} />
            <Route path="/donor/my-donations" element={<ProtectedRoute allowedRoles={['donor']}><MyDonations /></ProtectedRoute>} />
            <Route path="/donor/donations/:id" element={<ProtectedRoute allowedRoles={['donor', 'ngo', 'volunteer', 'admin']}><DonationDetails /></ProtectedRoute>} />
            <Route path="/donor/profile" element={<ProtectedRoute allowedRoles={['donor']}><Profile /></ProtectedRoute>} />

            {/* NGO Routes */}
            <Route path="/ngo/dashboard" element={<ProtectedRoute allowedRoles={['ngo']}><NgoDashboard /></ProtectedRoute>} />
            <Route path="/ngo/nearby" element={<ProtectedRoute allowedRoles={['ngo']}><NearbyDonations /></ProtectedRoute>} />
            <Route path="/ngo/claimed" element={<ProtectedRoute allowedRoles={['ngo']}><ClaimedDonations /></ProtectedRoute>} />
            <Route path="/ngo/deliveries" element={<ProtectedRoute allowedRoles={['ngo']}><ActiveDeliveries /></ProtectedRoute>} />
            <Route path="/ngo/profile" element={<ProtectedRoute allowedRoles={['ngo']}><NgoProfile /></ProtectedRoute>} />

            {/* Volunteer Routes */}
            <Route path="/volunteer/dashboard" element={<ProtectedRoute allowedRoles={['volunteer']}><VolunteerDashboard /></ProtectedRoute>} />
            <Route path="/volunteer/tasks" element={<ProtectedRoute allowedRoles={['volunteer']}><AvailableTasks /></ProtectedRoute>} />
            <Route path="/volunteer/my-tasks" element={<ProtectedRoute allowedRoles={['volunteer']}><MyTasks /></ProtectedRoute>} />
            <Route path="/volunteer/profile" element={<ProtectedRoute allowedRoles={['volunteer']}><Profile /></ProtectedRoute>} />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/verifications" element={<ProtectedRoute allowedRoles={['admin']}><NgoVerification /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><UserManagement /></ProtectedRoute>} />
            <Route path="/admin/donations" element={<ProtectedRoute allowedRoles={['admin']}><AdminDonations /></ProtectedRoute>} />
            <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={['admin']}><Reports /></ProtectedRoute>} />

            {/* Catch All */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </NotificationProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;

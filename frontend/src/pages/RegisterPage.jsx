import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import MainLayout from '../layouts/MainLayout';
import { Utensils, Building2, Truck, UserPlus, MapPin, ShieldAlert, CheckCircle2, Navigation } from 'lucide-react';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState('donor'); // donor, ngo, volunteer
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('Pune, Maharashtra');
  const [latitude, setLatitude] = useState(18.5204);
  const [longitude, setLongitude] = useState(73.8567);

  // NGO Specific fields
  const [organizationName, setOrganizationName] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [beneficiaries, setBeneficiaries] = useState(250);
  const [serviceArea, setServiceArea] = useState('Central Pune');
  const [contactPerson, setContactPerson] = useState('');

  // Volunteer Specific fields
  const [vehicleType, setVehicleType] = useState('Two Wheeler');
  const [serviceRadius, setServiceRadius] = useState(10);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDetectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLatitude(pos.coords.latitude.toFixed(4));
          setLongitude(pos.coords.longitude.toFixed(4));
        },
        (err) => {
          alert('Could not retrieve browser location. Using default Pune coordinates (18.5204, 73.8567).');
        }
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const payload = {
      role,
      name,
      email,
      password,
      phone,
      address,
      latitude,
      longitude,
      // NGO fields
      organization_name: organizationName || name,
      registration_number: registrationNumber,
      beneficiaries,
      service_area: serviceArea,
      contact_person: contactPerson || name,
      verification_document: `${organizationName.replace(/\s+/g, '_')}_document.pdf`,
      // Volunteer fields
      vehicle_type: vehicleType,
      service_radius: serviceRadius,
      availability: 'available'
    };

    try {
      const user = await register(payload);
      switch (user.role) {
        case 'donor': navigate('/donor/dashboard'); break;
        case 'ngo': navigate('/ngo/dashboard'); break;
        case 'volunteer': navigate('/volunteer/dashboard'); break;
        default: navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please verify fields.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-8rem)] py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-2xl mx-auto space-y-6">
          
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900 font-heading">Join FoodBridge Community</h2>
            <p className="text-xs text-slate-500">Choose your role to get started rescuing surplus food</p>
          </div>

          {/* Role Selection Tabs */}
          <div className="grid grid-cols-3 gap-3 p-1.5 bg-slate-200/70 rounded-2xl">
            <button
              type="button"
              onClick={() => setRole('donor')}
              className={`py-3 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                role === 'donor'
                  ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Utensils className="w-4 h-4 text-amber-600" />
              <span>Food Donor</span>
            </button>

            <button
              type="button"
              onClick={() => setRole('ngo')}
              className={`py-3 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                role === 'ngo'
                  ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-4 h-4 text-emerald-600" />
              <span>NGO Org</span>
            </button>

            <button
              type="button"
              onClick={() => setRole('volunteer')}
              className={`py-3 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                role === 'volunteer'
                  ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Truck className="w-4 h-4 text-blue-600" />
              <span>Volunteer Driver</span>
            </button>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {role === 'ngo' ? 'Representative Contact Name' : 'Full Name / Business Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={role === 'donor' ? 'e.g. Green Leaf Hotel' : 'e.g. Rahul Sharma'}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@domain.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9876543210"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* NGO Specific Fields */}
              {role === 'ngo' && (
                <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-2xl space-y-4">
                  <div className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-emerald-700" />
                    <span>NGO Registration & Verification Details</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Official Organization Name</label>
                      <input
                        type="text"
                        required
                        value={organizationName}
                        onChange={(e) => setOrganizationName(e.target.value)}
                        placeholder="Helping Hands NGO"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">NGO Registration Number</label>
                      <input
                        type="text"
                        required
                        value={registrationNumber}
                        onChange={(e) => setRegistrationNumber(e.target.value)}
                        placeholder="NGO-PUNE-2026-102"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Estimated Beneficiaries Fed Daily</label>
                      <input
                        type="number"
                        value={beneficiaries}
                        onChange={(e) => setBeneficiaries(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Service Area</label>
                      <input
                        type="text"
                        value={serviceArea}
                        onChange={(e) => setServiceArea(e.target.value)}
                        placeholder="Central Pune, Camp, Shivajinagar"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="text-[11px] text-emerald-800 bg-emerald-100/70 p-2.5 rounded-xl">
                    ⚠️ <strong>Admin Verification Required:</strong> New NGO registrations must be verified by Platform Admin before food claims can be submitted.
                  </div>
                </div>
              )}

              {/* Volunteer Specific Fields */}
              {role === 'volunteer' && (
                <div className="p-4 bg-blue-50/50 border border-blue-200 rounded-2xl space-y-4">
                  <div className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-blue-700" />
                    <span>Volunteer Logistics Setup</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Vehicle Type</label>
                      <select
                        value={vehicleType}
                        onChange={(e) => setVehicleType(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-500"
                      >
                        <option value="Two Wheeler">Two Wheeler (Bike / Scooter)</option>
                        <option value="Three Wheeler">Three Wheeler (Auto Rickshaw)</option>
                        <option value="Car">Car / SUV</option>
                        <option value="Van">Delivery Van</option>
                        <option value="Bicycle">Bicycle</option>
                        <option value="Walking">Walking</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Service Radius (in km)</label>
                      <input
                        type="number"
                        step="0.5"
                        value={serviceRadius}
                        onChange={(e) => setServiceRadius(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Location Fields */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">Location & Coordinates</label>
                <div>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Address / Area, City"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1 grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      step="any"
                      value={latitude}
                      onChange={(e) => setLatitude(e.target.value)}
                      placeholder="Latitude (18.5204)"
                      className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    />
                    <input
                      type="number"
                      step="any"
                      value={longitude}
                      onChange={(e) => setLongitude(e.target.value)}
                      placeholder="Longitude (73.8567)"
                      className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 shrink-0"
                    title="Detect Browser Geolocation"
                  >
                    <Navigation className="w-3.5 h-3.5 text-emerald-600" />
                    Detect
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
              >
                {loading ? 'Creating Account...' : 'Complete Registration'}
                <UserPlus className="w-4 h-4" />
              </button>
            </form>

            <div className="text-center text-xs text-slate-500">
              Already registered?{' '}
              <Link to="/login" className="font-bold text-emerald-600 hover:underline">
                Sign In to existing account
              </Link>
            </div>
          </div>

        </div>
      </div>
    </MainLayout>
  );
};

export default RegisterPage;

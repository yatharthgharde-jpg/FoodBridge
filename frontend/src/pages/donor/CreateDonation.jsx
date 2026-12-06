import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Utensils, MapPin, Clock, Camera, ShieldCheck, CheckCircle2, ArrowLeft, Navigation } from 'lucide-react';

const CreateDonation = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [foodName, setFoodName] = useState('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState(100);
  const [unit, setUnit] = useState('food packets');
  const [foodType, setFoodType] = useState('Veg');
  const [preparationTime, setPreparationTime] = useState('Freshly prepared (within last 2 hours)');
  const [pickupLocation, setPickupLocation] = useState(user?.address || 'JM Road, Shivajinagar, Pune');
  const [latitude, setLatitude] = useState(user?.latitude || 18.5204);
  const [longitude, setLongitude] = useState(user?.longitude || 73.8567);
  const [pickupStart, setPickupStart] = useState('Immediate');
  const [pickupDeadline, setPickupDeadline] = useState('Before Expiry');
  const [expiryHours, setExpiryHours] = useState(3);
  const [image, setImage] = useState('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80');
  const [contactPhone, setContactPhone] = useState(user?.phone || '+91 9822011223');
  const [conditionNotes, setConditionNotes] = useState('Packaged hygienically in thermal insulated boxes.');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDetectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLatitude(pos.coords.latitude.toFixed(4));
          setLongitude(pos.coords.longitude.toFixed(4));
        },
        (err) => alert('Could not get browser position. Using Pune defaults.')
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await API.post('/donations', {
        food_name: foodName,
        description,
        quantity: parseInt(quantity),
        unit,
        food_type: foodType,
        preparation_time: preparationTime,
        pickup_location: pickupLocation,
        latitude,
        longitude,
        pickup_start: pickupStart,
        pickup_deadline: pickupDeadline,
        expiry_hours: parseInt(expiryHours),
        image,
        contact_phone: contactPhone,
        condition_notes: conditionNotes
      });

      navigate('/donor/my-donations');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to publish food donation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-600"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 font-heading">List Surplus Food Donation</h1>
            <p className="text-xs text-slate-500">Publish available excess meals to nearby verified NGOs</p>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          
          {/* Section 1: Food Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <Utensils className="w-4 h-4 text-emerald-600" />
              1. Food Details & Quantity
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Food Name / Title *</label>
                <input
                  type="text"
                  required
                  value={foodName}
                  onChange={(e) => setFoodName(e.target.value)}
                  placeholder="e.g. 300 Veg Meal Packets"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Dietary Category *</label>
                <select
                  value={foodType}
                  onChange={(e) => setFoodType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-500 focus:outline-none font-medium"
                >
                  <option value="Veg">🟢 Vegetarian</option>
                  <option value="Non-Veg">🔴 Non-Vegetarian</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Quantity *</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Unit of Measurement</label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-500 focus:outline-none"
                >
                  <option value="food packets">Food Packets / Boxes</option>
                  <option value="kg">Kilograms (kg)</option>
                  <option value="servings">Servings</option>
                  <option value="plates">Plates</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Food Description</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Details about items included (e.g., Paneer butter masala, 2 Rotis, Jeera rice)..."
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Section 2: Timing & Expiry */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <Clock className="w-4 h-4 text-emerald-600" />
              2. Preparation & Expiry Schedule
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Preparation Time</label>
                <input
                  type="text"
                  value={preparationTime}
                  onChange={(e) => setPreparationTime(e.target.value)}
                  placeholder="e.g. Cooked at 8:00 PM"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Expiry Duration (Hours from now)</label>
                <select
                  value={expiryHours}
                  onChange={(e) => setExpiryHours(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-amber-50 border border-amber-200 rounded-xl text-xs font-bold text-amber-900 focus:outline-none"
                >
                  <option value={1}>1 Hour (Urgent)</option>
                  <option value={2}>2 Hours</option>
                  <option value={3}>3 Hours (Standard)</option>
                  <option value={5}>5 Hours</option>
                  <option value={8}>8 Hours</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Pickup Start Time</label>
                <input
                  type="text"
                  value={pickupStart}
                  onChange={(e) => setPickupStart(e.target.value)}
                  placeholder="e.g. 10:00 PM"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Pickup Deadline</label>
                <input
                  type="text"
                  value={pickupDeadline}
                  onChange={(e) => setPickupDeadline(e.target.value)}
                  placeholder="e.g. Before 11:30 PM"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Pickup Location */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <MapPin className="w-4 h-4 text-emerald-600" />
              3. Pickup Location & Coordinates
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Pickup Address *</label>
              <input
                type="text"
                required
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                placeholder="Street Address, City"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <div className="flex-1 grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-slate-500">Latitude</label>
                  <input
                    type="number"
                    step="any"
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500">Longitude</label>
                  <input
                    type="number"
                    step="any"
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={handleDetectLocation}
                className="mt-4 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1 shrink-0"
              >
                <Navigation className="w-3.5 h-3.5 text-emerald-600" />
                Detect GPS
              </button>
            </div>
          </div>

          {/* Section 4: Contact & Photo */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2">
              <Camera className="w-4 h-4 text-emerald-600" />
              4. Contact & Food Image
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Phone Number</label>
                <input
                  type="text"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Image URL / Photo Link</label>
                <input
                  type="url"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Safety & Thermal Condition Notes</label>
              <input
                type="text"
                value={conditionNotes}
                onChange={(e) => setConditionNotes(e.target.value)}
                placeholder="e.g. Kept hot in thermal containers, fresh packaging"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
          >
            {loading ? 'Publishing...' : 'Publish Food Donation'}
            <CheckCircle2 className="w-4 h-4" />
          </button>
        </form>

      </div>
    </DashboardLayout>
  );
};

export default CreateDonation;

import React from 'react';
import { MapPin, Clock, Package, Building2, ChevronRight, CheckCircle, Navigation } from 'lucide-react';
import ExpiryBadge from './ExpiryBadge';
import StatusBadge from './StatusBadge';

const DonationCard = ({ donation, onClaim, onViewDetails, showClaimBtn = false, isClaiming = false }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between group">
      {/* Header / Thumbnail */}
      <div>
        <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
          <img
            src={donation.image || "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80"}
            alt={donation.food_name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
          
          <div className="absolute top-3 left-3 flex gap-2">
            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md shadow-sm ${
              donation.food_type === 'Veg' ? 'bg-emerald-500/90 text-white' : 'bg-red-500/90 text-white'
            }`}>
              {donation.food_type === 'Veg' ? '🟢 Veg' : '🔴 Non-Veg'}
            </span>
          </div>

          <div className="absolute top-3 right-3">
            <StatusBadge status={donation.status} />
          </div>

          <div className="absolute bottom-3 left-3 right-3 text-white">
            <div className="flex items-center gap-1.5 text-xs text-emerald-200 font-medium mb-0.5">
              <Building2 className="w-3.5 h-3.5" />
              {donation.donor_name}
            </div>
            <h3 className="text-lg font-bold truncate drop-shadow-sm text-white">
              {donation.food_name}
            </h3>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold text-slate-800 bg-slate-100 px-3 py-1.5 rounded-lg w-fit">
              <Package className="w-4 h-4 text-emerald-600" />
              <span>{donation.quantity} {donation.unit}</span>
            </div>
            <ExpiryBadge
              expiryTime={donation.expiry_time}
              initialMinutes={donation.remaining_minutes}
              status={donation.status}
            />
          </div>

          <div className="space-y-1.5 text-xs text-slate-600">
            <div className="flex items-start gap-1.5">
              <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <span className="line-clamp-1">{donation.pickup_location}</span>
            </div>

            {donation.distance_km !== undefined && donation.distance_km !== null && (
              <div className="flex items-center gap-1.5 text-emerald-700 font-semibold pl-5">
                <Navigation className="w-3.5 h-3.5" />
                <span>{donation.distance_km} km away</span>
              </div>
            )}

            {donation.pickup_deadline && (
              <div className="flex items-center gap-1.5 pl-0.5">
                <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>Pickup deadline: <strong className="text-slate-700">{donation.pickup_deadline}</strong></span>
              </div>
            )}
          </div>

          {donation.claimed_by_ngo_name && (
            <div className="text-xs bg-blue-50 text-blue-800 p-2 rounded-lg border border-blue-100">
              Claimed by: <strong>{donation.claimed_by_ngo_name}</strong>
            </div>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-4 pt-0 gap-2 flex items-center">
        <button
          onClick={() => onViewDetails && onViewDetails(donation.id)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
        >
          View Details
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

        {showClaimBtn && donation.status === 'Available' && (
          <button
            onClick={() => onClaim && onClaim(donation.id)}
            disabled={isClaiming}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 rounded-xl transition-colors shadow-sm"
          >
            {isClaiming ? 'Claiming...' : 'Claim Donation'}
            <CheckCircle className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default DonationCard;

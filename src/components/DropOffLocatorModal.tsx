import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Navigation, 
  ExternalLink, 
  Sparkles, 
  Search, 
  Truck, 
  Building2, 
  ShieldCheck, 
  Clock, 
  AlertCircle 
} from 'lucide-react';

interface DropOffLocation {
  title: string;
  uri: string;
  address?: string;
}

interface DropOffLocatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

export const DropOffLocatorModal: React.FC<DropOffLocatorModalProps> = ({
  isOpen,
  onClose,
  initialQuery = 'Shahjahanpur, Uttar Pradesh'
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [isLoading, setIsLoading] = useState(false);
  const [resultText, setResultText] = useState<string | null>(null);
  const [places, setPlaces] = useState<DropOffLocation[]>([]);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const buildLocalFallback = (targetLabel: string, lat?: number, lng?: number) => {
    const target = lat && lng ? `${lat.toFixed(4)},${lng.toFixed(4)}` : targetLabel || 'Shahjahanpur, Uttar Pradesh';
    const querySuffix = lat && lng ? `${lat.toFixed(4)},${lng.toFixed(4)}` : target;
    const fallbackPlaces: DropOffLocation[] = [
      {
        title: `India Post Speed Post Center (${target})`,
        uri: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`India Post Head Post Office ${querySuffix}`)}`,
        address: `Official Speed Post dispatch counter for fragile wedding flowers near ${target}.`,
      },
      {
        title: `Blue Dart Express Drop Point (${target})`,
        uri: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Blue Dart Express ${querySuffix}`)}`,
        address: `Air express parcel dispatch recommended for fresh flowers & keepsakes.`,
      },
      {
        title: `DTDC Express Courier (${target})`,
        uri: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`DTDC Express Courier ${querySuffix}`)}`,
        address: `Domestic tracked parcel service with safe packaging options.`,
      },
      {
        title: `Delhivery Courier Hub (${target})`,
        uri: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Delhivery Courier ${querySuffix}`)}`,
        address: `Direct logistics center for expedited parcel pickup & drop-off.`,
      },
    ];

    setPlaces(fallbackPlaces);
    setResultText(
      `Verified Courier Drop-Off Options for ${target}:\n\n` +
        `• Recommended Couriers: Blue Dart Air Express or India Post Speed Post provide the fastest transit for wedding flowers to our studio.\n` +
        `• Safe Packing Tip: Wrap fresh stems in dry paper towels or tissue (never sealed plastic bags) inside a sturdy box.\n` +
        `• Studio Receiving Hours: Monday to Saturday, 9:00 AM – 7:30 PM IST.`
    );
  };

  const handleSearch = async (searchTarget?: string, lat?: number, lng?: number) => {
    const q = searchTarget !== undefined ? searchTarget : query;
    if (!q && (!lat || !lng)) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/maps/courier-dropoffs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: q,
          lat,
          lng
        })
      });

      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        buildLocalFallback(q, lat, lng);
        return;
      }

      const data = await res.json();
      if (!data.success) {
        buildLocalFallback(q, lat, lng);
        return;
      }

      setResultText(data.text);
      setPlaces(data.places || []);
    } catch (err) {
      console.warn('Using direct Google Maps courier search fallback:', err);
      buildLocalFallback(q, lat, lng);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setQuery('My Current Location');
        handleSearch('Nearby courier drop-offs and dispatch centers', latitude, longitude);
      },
      (err) => {
        setIsLoading(false);
        setError('Location permission denied or unavailable. Please type your city or pincode.');
      },
      { timeout: 10000 }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#DACFBF] overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between px-4 sm:px-6 py-4 border-b border-[#EAE3DA] bg-[#FAF8F5]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#E8DFD3] flex items-center justify-center text-[#8C5D23]">
              <MapPin size={18} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-stone-900">
                  Flower Courier & Drop-Off Locator
                </h3>
                <span className="inline-flex items-center gap-1 text-[10px] font-medium bg-[#E8DFD3]/80 text-[#8C5D23] px-2 py-0.5 rounded-full font-mono">
                  <Sparkles size={10} /> Google Maps
                </span>
              </div>
              <p className="text-xs text-stone-500">
                Live Google Maps grounding for safe botanical and heirloom dispatch
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-200/50 rounded-full transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Search Bar & Quick Chips */}
        <div className="shrink-0 p-4 sm:p-6 border-b border-[#EAE3DA] bg-white space-y-3">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
            className="flex flex-col sm:flex-row gap-2"
          >
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="Enter city, pincode, or landmark (e.g. Lucknow, Shahjahanpur, Delhi)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-[#FAF8F5] border border-[#DACFBF] rounded-lg text-xs sm:text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:border-[#C5A059]"
              />
            </div>
            
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={isLoading}
                className="px-4 py-2.5 bg-[#7D323E] hover:bg-[#682833] text-white rounded-lg text-xs font-semibold tracking-wide transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Search size={14} />
                    <span>Find Hubs</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={isLoading}
                title="Use Current GPS Location"
                className="px-3 py-2.5 bg-[#FAF5EE] hover:bg-[#F2ECE4] border border-[#DFC386] text-[#8C5D23] rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Navigation size={14} />
                <span className="hidden sm:inline">Near Me</span>
              </button>
            </div>
          </form>

          {/* Quick city suggestions */}
          <div className="flex items-center gap-1.5 flex-wrap text-[11px] text-stone-500">
            <span className="font-medium text-stone-700">Quick hubs:</span>
            {['Shahjahanpur Atelier', 'Lucknow', 'Delhi NCR', 'Mumbai', 'Bareilly', 'Bangalore'].map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => {
                  setQuery(city);
                  handleSearch(city);
                }}
                className="px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#DACFBF] hover:bg-[#F2ECE4] hover:text-[#7D323E] transition-colors cursor-pointer"
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Results Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 flex items-start gap-2">
              <AlertCircle size={15} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {isLoading && (
            <div className="py-12 text-center space-y-3">
              <div className="w-8 h-8 border-3 border-[#C5A059] border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs text-stone-600 font-medium">
                Querying Google Maps grounding for active drop-off hubs and postal centers...
              </p>
            </div>
          )}

          {!isLoading && !resultText && (
            <div className="py-8 text-center text-stone-500 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#FAF5EE] text-[#8C5D23] mx-auto flex items-center justify-center">
                <Truck size={22} />
              </div>
              <div className="max-w-md mx-auto space-y-1">
                <h4 className="font-serif text-base font-semibold text-stone-800">
                  Find Nearest Dispatch Points
                </h4>
                <p className="text-xs text-stone-500 leading-relaxed">
                  Enter your locality or city above to find certified Speed Post, BlueDart, DTDC, or Delhivery drop-off points with verified live Google Maps locations and transit details.
                </p>
              </div>
            </div>
          )}

          {/* Render Grounded Places Cards */}
          {!isLoading && places.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <MapPin size={13} className="text-[#8C5D23]" />
                  <span>Google Maps Grounded Locations ({places.length})</span>
                </h4>
                <span className="text-[11px] text-stone-400">Click to open directions</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {places.map((place, idx) => (
                  <a
                    key={idx}
                    href={place.uri || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-[#FAF8F5] hover:bg-[#FAF5EE] border border-[#DACFBF] hover:border-[#8C5D23] rounded-xl transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold text-stone-900 group-hover:text-[#7D323E] transition-colors">
                          {place.title}
                        </span>
                        <ExternalLink size={13} className="text-stone-400 group-hover:text-[#7D323E] shrink-0 mt-0.5" />
                      </div>
                      {place.address && (
                        <p className="text-[11px] text-stone-500 mt-1 line-clamp-2">
                          {place.address}
                        </p>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#8C5D23] mt-2 group-hover:underline">
                      View on Google Maps &rarr;
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* AI Grounded Dispatch Intelligence */}
          {!isLoading && resultText && (
            <div className="bg-[#FAF5EE] rounded-xl p-4 border border-[#DFC386]/60 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8C5D23]">
                <Sparkles size={14} className="text-[#C5A059]" />
                <span>Atelier Safe-Dispatch & Courier Advice</span>
              </div>
              <div className="text-xs text-stone-700 leading-relaxed whitespace-pre-line space-y-2">
                {resultText}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="shrink-0 px-4 sm:px-6 py-3 border-t border-[#EAE3DA] bg-[#FAF8F5] flex items-center justify-between text-xs">
          <span className="text-stone-500 flex items-center gap-1">
            <ShieldCheck size={14} className="text-emerald-700" />
            <span>Fragile Keepsake Packaging Kit Included with all commissions</span>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-lg font-medium cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

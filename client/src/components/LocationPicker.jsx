import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Locate, MapPin, Loader2 } from 'lucide-react';
import L from 'leaflet';

// Fix for default marker icon
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const LocationPicker = ({ onLocationSelect }) => {
    const [position, setPosition] = useState(null);
    const [address, setAddress] = useState('');
    const [loading, setLoading] = useState(false);

    // Component to handle map clicks
    const LocationMarker = () => {
        useMapEvents({
            click(e) {
                const { lat, lng } = e.latlng;
                handleLocationUpdate(lat, lng);
            },
        });

        return position ? <Marker position={position} /> : null;
    };

    // Component to update map center
    const RecenterAutomatically = ({ lat, lng }) => {
        const map = useMap();
        useEffect(() => {
            if (lat && lng) {
                map.setView([lat, lng], map.getZoom());
            }
        }, [lat, lng]);
        return null;
    };

    const handleLocationUpdate = async (lat, lng) => {
        setPosition([lat, lng]);
        setLoading(true);
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
            const data = await response.json();
            const addr = data.display_name;
            setAddress(addr);
            onLocationSelect({ latitude: lat, longitude: lng, address: addr });
        } catch (error) {
            console.error("Geocoding error:", error);
            setAddress("Address lookup failed");
            onLocationSelect({ latitude: lat, longitude: lng, address: "Unknown Location" });
        } finally {
            setLoading(false);
        }
    };

    const getCurrentLocation = () => {
        if (navigator.geolocation) {
            setLoading(true);
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    handleLocationUpdate(latitude, longitude);
                },
                (error) => {
                    console.error("GPS Error:", error);
                    setLoading(false);
                    alert("Could not fetch location. Please pick manually on the map.");
                }
            );
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    };

    // Default center (India mostly centrally) or a specific city if needed
    const defaultCenter = [20.5937, 78.9629];

    return (
        <div className="space-y-4">
            <div className="flex gap-4">
                <button
                    type="button"
                    onClick={getCurrentLocation}
                    disabled={loading}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center font-semibold"
                >
                    {loading ? (
                        <>
                            <Loader2 size={18} className="animate-spin mr-2" /> Locating...
                        </>
                    ) : (
                        <>
                            <Locate size={18} className="mr-2" /> Use Current Location
                        </>
                    )}
                </button>
            </div>

            <div className="h-64 w-full rounded-xl overflow-hidden border border-gray-300 z-0 relative shadow-inner">
                <MapContainer center={defaultCenter} zoom={5} style={{ height: '100%', width: '100%' }}>
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <LocationMarker />
                    {position && <RecenterAutomatically lat={position[0]} lng={position[1]} />}
                </MapContainer>
            </div>

            {address && (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
                    <MapPin size={20} className="text-brand shrink-0 mt-0.5" />
                    <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Selected Location</p>
                        <p className="text-slate-800 font-medium text-sm mt-1">{address}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LocationPicker;

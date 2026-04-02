import { useSelector } from "react-redux";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";
import { MapPin } from "lucide-react";

// Custom Marker
const customIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [35, 45],
  iconAnchor: [17, 45],
});

// Fly animation
function FlyToLocation({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.flyTo(position, 12, { duration: 1.2 });
  }, [position]);
  return null;
}

// Fit map to bounds of locations
function FitBounds({ locations }) {
  const map = useMap();
  useEffect(() => {
    if (!locations || locations.length === 0) return;
    const latlngs = locations.map((l) => l.position);
    const bounds = L.latLngBounds(latlngs);
    map.fitBounds(bounds, { padding: [100, 100] });
  }, [locations]);
  return null;
}

export default function Map({ locations }) {
  const annonces = useSelector((state) => state.app.annonces);

  const displayLocations =
    locations ||
    annonces.map((a) => ({
      position: a.position,
      title: a.title,
      price: a.price,
      city: a.Location,
      image: a.image,
    }));

  return (
    <div className="w-full relative z-0">
      <MapContainer
        center={[33.5731, -7.5898]}
        zoom={6}
        scrollWheelZoom={true}
        className="w-full h-[300px]" // الآن div الأب ما عندهاش h-screen
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        <FitBounds locations={displayLocations} />
        {displayLocations[0] && (
          <FlyToLocation position={displayLocations[0].position} />
        )}

        {displayLocations.map((loc, i) => (
          <Marker key={i} position={loc.position} icon={customIcon}>
            <Popup>
              <div className="w-[220px] bg-white rounded-xl overflow-hidden shadow-lg border">
                <img
                  src={
                    loc.image ||
                    "https://images.unsplash.com/photo-1507089947368-19c1da9775ae"
                  }
                  alt={loc.title}
                  className="w-full h-[120px] object-cover"
                />
                <div className="p-3">
                  <h3 className="font-semibold text-sm text-gray-800 truncate">
                    {loc.title}
                  </h3>
                  <p className="text-blue-600 font-bold text-sm mt-1">
                    {loc.price} dh / jour
                  </p>
                  <div className="flex items-center gap-1 text-gray-500 text-xs mt-2">
                    <MapPin size={14} />
                    <span className="truncate">{loc.city}</span>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Overlay SearchBar / Cards */}
      <div className="absolute top-0 left-0 w-full p-6 z-50">
        {/* يمكنك وضع SearchBar هنا إذا بغيت floating فوق الماب */}
      </div>
    </div>
  );
}

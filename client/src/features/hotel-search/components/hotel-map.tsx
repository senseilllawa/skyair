import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import type { Hotel } from "@/features/hotel-search/type";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface Props {
  hotels: Hotel[];
}

export const HotelMap = ({ hotels }: Props) => {
  const centerHotel = hotels.find(
    (h) => h.latitude !== undefined && h.longitude !== undefined
  );

  if (!centerHotel) {
    return <p className="text-center mt-4">No location data available</p>;
  }

  const centerLat = centerHotel.latitude;
  const centerLng = centerHotel.longitude;

  if (centerLat === undefined || centerLng === undefined) {
    return (
      <p className="text-center mt-4">No valid center coordinates found</p>
    );
  }

  return (
    <div className="w-full h-full">
      <MapContainer
        center={[centerLat, centerLng]}
        zoom={13}
        scrollWheelZoom={false}
        className="w-full h-full"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {hotels.map((hotel, idx) => {
          const lat = hotel.latitude;
          const lng = hotel.longitude;

          if (lat !== undefined && lng !== undefined) {
            return (
              <Marker key={hotel.hotelId || idx} position={[lat, lng]}>
                <Popup>
                  <div className="text-sm">
                    <strong>{hotel.name}</strong>
                    <br />
                    {hotel.offers[0]?.priceBase && (
                      <>
                        Base: ${hotel.offers[0].priceBase}
                        <br />
                      </>
                    )}
                    {hotel.offers[0]?.priceBase && (
                      <>Price: ${hotel.offers[0].priceBase}</>
                    )}
                  </div>
                </Popup>
              </Marker>
            );
          }
          return null;
        })}
      </MapContainer>
    </div>
  );
};

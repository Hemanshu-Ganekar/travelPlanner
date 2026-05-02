import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import { useMemo } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface TacticalMapProps {
  nodes: any[];
  routeCoordinates?: [number, number][];
  isExpanded?: boolean;
  onClose?: () => void;
  onNodeClick?: (node: any) => void;
}

function isValidCoord(lat: any, lng: any): boolean {
  const la = Number(lat);
  const lo = Number(lng);
  return (
    !isNaN(la) && !isNaN(lo) &&
    la !== 0 && lo !== 0 &&
    la >= -90 && la <= 90 &&
    lo >= -180 && lo <= 180
  );
}

export default function TacticalMap({
  nodes,
  routeCoordinates = [],
  onNodeClick,
}: TacticalMapProps) {
  // FIX: filter out nodes with invalid/missing coordinates (prevents Africa marker at 0,0)
  const validNodes = useMemo(
    () => nodes?.filter((n) => isValidCoord(n.lat, n.lng)) ?? [],
    [nodes]
  );

  const markers = useMemo(
    () =>
      validNodes.map((node) => (
        <Marker
          key={node.id}
          position={[Number(node.lat), Number(node.lng)]}
          eventHandlers={{ click: () => onNodeClick?.(node) }}
        >
          <Popup>{node.name}</Popup>
        </Marker>
      )),
    [validNodes, onNodeClick]
  );

  if (!validNodes.length) {
    return (
      <div className="w-full h-full flex items-center justify-center text-white">
        No map data available
      </div>
    );
  }

  const center: [number, number] = [Number(validNodes[0].lat), Number(validNodes[0].lng)];

  return (
    // FIX: isolation:isolate creates a new stacking context that confines Leaflet's
    // internal z-indices (200+) inside this wrapper, so UI overlays in MapPage
    // always render on top without fighting Leaflet's z-index values
    <div className="w-full h-full" style={{ isolation: "isolate" }}>
      <MapContainer center={center} zoom={13} className="w-full h-full">
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {markers}

        {/* FIX: polyline only renders when 2+ valid coordinates exist */}
        {routeCoordinates?.length > 1 && (
          <Polyline
            positions={routeCoordinates}
            pathOptions={{
              color: "#3b82f6",
              weight: 4,
              opacity: 0.8,
            }}
          />
        )}
      </MapContainer>
    </div>
  );
}
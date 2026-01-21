import { useMemo } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Delivery } from '../../types';
import { MapController } from './MapController';
import { AnimatedMarkers } from './AnimatedMarkers';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
});

interface DeliveryMapProps {
    deliveries: Delivery[];
    selectedId: string | null;
    onSelect: (id: string) => void;
}

const BERLIN_CENTER: [number, number] = [52.52, 13.40];
const MAP_ZOOM = 13;
const TILE_LAYER_URL = "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";

export const DeliveryMap = ({ deliveries, selectedId, onSelect }: DeliveryMapProps) => {
    const selectedDelivery = useMemo(
        () => deliveries.find(d => d.id === selectedId),
        [deliveries, selectedId]
    );

    const mapCenter = useMemo(() => {
        if (!selectedDelivery) return null;
        return [selectedDelivery.driver.location.lat, selectedDelivery.driver.location.lng] as [number, number];
    }, [selectedDelivery]);

    return (
        <div className="h-full w-full relative z-0">
            <MapContainer
                center={BERLIN_CENTER}
                zoom={MAP_ZOOM}
                style={{ height: '100%', width: '100%', background: '#0a0a0a' }}
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url={TILE_LAYER_URL}
                />

                {mapCenter && <MapController center={mapCenter} />}

                <AnimatedMarkers
                    deliveries={deliveries}
                    selectedId={selectedId}
                    onSelect={onSelect}
                />
            </MapContainer>
        </div>
    );
};

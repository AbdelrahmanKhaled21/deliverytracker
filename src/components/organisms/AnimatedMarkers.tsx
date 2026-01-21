import { useEffect, useRef, useCallback } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Delivery } from '../../types';
import { useMarkerAnimation } from '../../hooks/useMarkerAnimation';
import { createCustomIcon } from '../../utils/mapUtils';

interface AnimatedMarkersProps {
    deliveries: Delivery[];
    selectedId: string | null;
    onSelect: (id: string) => void;
}

export const AnimatedMarkers = ({ deliveries, selectedId, onSelect }: AnimatedMarkersProps) => {
    const map = useMap();
    const { registerMarker, unregisterMarker, animateMarker, markersRef } = useMarkerAnimation();
    const previousPositionsRef = useRef<Map<string, { lat: number; lng: number }>>(new Map());
    const previousSelectedRef = useRef<string | null>(null);

    const handleMarkerClick = useCallback((id: string) => {
        onSelect(id);
    }, [onSelect]);

    useEffect(() => {
        const currentIds = new Set(deliveries.map(d => d.id));
        const existingIds = new Set(markersRef.current.keys());

        existingIds.forEach(id => {
            if (!currentIds.has(id)) {
                const marker = markersRef.current.get(id);
                if (marker) {
                    map.removeLayer(marker);
                    unregisterMarker(id);
                    previousPositionsRef.current.delete(id);
                }
            }
        });

        deliveries.forEach(delivery => {
            const existingMarker = markersRef.current.get(delivery.id);
            const prevPos = previousPositionsRef.current.get(delivery.id);
            const isSelected = delivery.id === selectedId;

            if (existingMarker) {
                const newLat = delivery.driver.location.lat;
                const newLng = delivery.driver.location.lng;

                if (prevPos && (prevPos.lat !== newLat || prevPos.lng !== newLng)) {
                    animateMarker(delivery.id, newLat, newLng);
                }

                previousPositionsRef.current.set(delivery.id, { lat: newLat, lng: newLng });
            } else {
                const marker = L.marker(
                    [delivery.driver.location.lat, delivery.driver.location.lng],
                    { icon: createCustomIcon(delivery.status, isSelected) }
                );

                const id = delivery.id;
                marker.on('click', () => handleMarkerClick(id));
                marker.addTo(map);
                registerMarker(delivery.id, marker);

                previousPositionsRef.current.set(delivery.id, {
                    lat: delivery.driver.location.lat,
                    lng: delivery.driver.location.lng
                });
            }
        });
    }, [deliveries, selectedId, map, registerMarker, unregisterMarker, animateMarker, markersRef, handleMarkerClick]);

    useEffect(() => {
        if (previousSelectedRef.current === selectedId) return;

        if (previousSelectedRef.current) {
            const prevMarker = markersRef.current.get(previousSelectedRef.current);
            const prevDelivery = deliveries.find(d => d.id === previousSelectedRef.current);
            if (prevMarker && prevDelivery) {
                prevMarker.setIcon(createCustomIcon(prevDelivery.status, false));
            }
        }

        if (selectedId) {
            const newMarker = markersRef.current.get(selectedId);
            const newDelivery = deliveries.find(d => d.id === selectedId);
            if (newMarker && newDelivery) {
                newMarker.setIcon(createCustomIcon(newDelivery.status, true));
            }
        }

        previousSelectedRef.current = selectedId;
    }, [selectedId, deliveries, markersRef]);

    useEffect(() => {
        return () => {
            markersRef.current.forEach((marker) => {
                map.removeLayer(marker);
            });
        };
    }, [map, markersRef]);

    return null;
};

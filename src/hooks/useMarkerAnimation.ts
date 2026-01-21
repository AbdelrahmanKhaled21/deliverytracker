import { useRef, useCallback, useEffect } from 'react';
import L from 'leaflet';

interface Position {
    lat: number;
    lng: number;
}

interface MarkerTarget {
    targetLat: number;
    targetLng: number;
    startLat: number;
    startLng: number;
    startTime: number;
}

const ANIMATION_DURATION_MS = 1800;
const MIN_DISTANCE_THRESHOLD = 0.00005;

const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

export const useMarkerAnimation = () => {
    const markersRef = useRef<Map<string, L.Marker>>(new Map());
    const targetsRef = useRef<Map<string, MarkerTarget>>(new Map());
    const animationFrameRef = useRef<number | null>(null);
    const isRunningRef = useRef(false);

    const runAnimationLoop = useCallback(() => {
        const now = performance.now();
        let hasActiveAnimations = false;

        targetsRef.current.forEach((target, id) => {
            const marker = markersRef.current.get(id);
            if (!marker) return;

            const elapsed = now - target.startTime;
            const progress = Math.min(elapsed / ANIMATION_DURATION_MS, 1);

            if (progress < 1) {
                hasActiveAnimations = true;
                const eased = easeOutCubic(progress);
                const lat = target.startLat + (target.targetLat - target.startLat) * eased;
                const lng = target.startLng + (target.targetLng - target.startLng) * eased;
                marker.setLatLng([lat, lng]);
            } else {
                marker.setLatLng([target.targetLat, target.targetLng]);
                targetsRef.current.delete(id);
            }
        });

        if (hasActiveAnimations) {
            animationFrameRef.current = requestAnimationFrame(runAnimationLoop);
        } else {
            isRunningRef.current = false;
            animationFrameRef.current = null;
        }
    }, []);

    const startAnimationLoop = useCallback(() => {
        if (!isRunningRef.current && targetsRef.current.size > 0) {
            isRunningRef.current = true;
            animationFrameRef.current = requestAnimationFrame(runAnimationLoop);
        }
    }, [runAnimationLoop]);

    const registerMarker = useCallback((id: string, marker: L.Marker) => {
        markersRef.current.set(id, marker);
    }, []);

    const unregisterMarker = useCallback((id: string) => {
        targetsRef.current.delete(id);
        markersRef.current.delete(id);
    }, []);

    const animateMarker = useCallback((id: string, newLat: number, newLng: number) => {
        const marker = markersRef.current.get(id);
        if (!marker) return;

        const currentLatLng = marker.getLatLng();

        const latDiff = Math.abs(newLat - currentLatLng.lat);
        const lngDiff = Math.abs(newLng - currentLatLng.lng);
        if (latDiff < MIN_DISTANCE_THRESHOLD && lngDiff < MIN_DISTANCE_THRESHOLD) {
            return;
        }

        targetsRef.current.set(id, {
            targetLat: newLat,
            targetLng: newLng,
            startLat: currentLatLng.lat,
            startLng: currentLatLng.lng,
            startTime: performance.now(),
        });

        startAnimationLoop();
    }, [startAnimationLoop]);

    useEffect(() => {
        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, []);

    return {
        registerMarker,
        unregisterMarker,
        animateMarker,
        markersRef,
    };
};

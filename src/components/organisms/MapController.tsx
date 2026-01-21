import { useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';

interface MapControllerProps {
    center?: [number, number];
}

const FLY_THRESHOLD = 0.001;
const FLY_DURATION = 1;

export const MapController = ({ center }: MapControllerProps) => {
    const map = useMap();
    const prevCenterRef = useRef<[number, number] | null>(null);

    useEffect(() => {
        if (!center) return;

        const hasMovedSignificantly =
            !prevCenterRef.current ||
            Math.abs(center[0] - prevCenterRef.current[0]) > FLY_THRESHOLD ||
            Math.abs(center[1] - prevCenterRef.current[1]) > FLY_THRESHOLD;

        if (hasMovedSignificantly) {
            map.flyTo(center, map.getZoom(), { duration: FLY_DURATION });
            prevCenterRef.current = center;
        }
    }, [center, map]);

    return null;
};

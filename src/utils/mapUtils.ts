import L from 'leaflet';
import type { DeliveryStatus } from '../types';

export const STATUS_COLORS: Record<DeliveryStatus, string> = {
    PENDING: '#f59e0b',
    PICKED_UP: '#3b82f6',
    IN_TRANSIT: '#8b5cf6',
    DELIVERED: '#10b981',
    CANCELLED: '#ef4444',
};

const iconCache = new Map<string, L.DivIcon>();

const getIconCacheKey = (status: DeliveryStatus, isSelected: boolean) => `${status}-${isSelected}`;

export const createCustomIcon = (status: DeliveryStatus, isSelected: boolean): L.DivIcon => {
    const cacheKey = getIconCacheKey(status, isSelected);
    const cached = iconCache.get(cacheKey);
    if (cached) return cached;

    const color = STATUS_COLORS[status];
    const size = isSelected ? 36 : 26;

    const pulseHtml = isSelected ? `
        <div style="
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 100%;
            height: 100%;
            border-radius: 50%;
            border: 2px solid ${color};
            animation: markerPulse 1.5s ease-out infinite;
            pointer-events: none;
        "></div>
    ` : '';

    const html = `
        <div style="position: relative; width: ${size}px; height: ${size}px;">
            ${pulseHtml}
            <div style="
                background: ${color};
                width: 100%;
                height: 100%;
                border-radius: 50%;
                border: 3px solid white;
                box-shadow: 0 2px 8px rgba(0,0,0,0.4);
            ">
                <div style="
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: rgba(255,255,255,0.9);
                    width: 30%;
                    height: 30%;
                    border-radius: 50%;
                "></div>
            </div>
        </div>
    `;

    const icon = L.divIcon({
        className: 'custom-marker-icon',
        html,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
    });

    iconCache.set(cacheKey, icon);
    return icon;
};

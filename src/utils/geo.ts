import type { Coordinates } from '../types';

const EARTH_RADIUS_KM = 6371;

const toRad = (deg: number): number => (deg * Math.PI) / 180;
const toDeg = (rad: number): number => (rad * 180) / Math.PI;

export const calculateDistance = (coord1: Coordinates, coord2: Coordinates): number => {
    const dLat = toRad(coord2.lat - coord1.lat);
    const dLng = toRad(coord2.lng - coord1.lng);
    const lat1 = toRad(coord1.lat);
    const lat2 = toRad(coord2.lat);

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.sin(dLng / 2) * Math.sin(dLng / 2) * Math.cos(lat1) * Math.cos(lat2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return EARTH_RADIUS_KM * c;
};

export const calculateBearing = (start: Coordinates, end: Coordinates): number => {
    const startLat = toRad(start.lat);
    const startLng = toRad(start.lng);
    const endLat = toRad(end.lat);
    const endLng = toRad(end.lng);

    const y = Math.sin(endLng - startLng) * Math.cos(endLat);
    const x =
        Math.cos(startLat) * Math.sin(endLat) -
        Math.sin(startLat) * Math.cos(endLat) * Math.cos(endLng - startLng);

    const bearing = toDeg(Math.atan2(y, x));
    return (bearing + 360) % 360;
};

export const movePoint = (start: Coordinates, distanceKm: number, bearing: number): Coordinates => {
    const distRatio = distanceKm / EARTH_RADIUS_KM;
    const distRatioSine = Math.sin(distRatio);
    const distRatioCosine = Math.cos(distRatio);

    const startLatRad = toRad(start.lat);
    const startLngRad = toRad(start.lng);
    const bearingRad = toRad(bearing);

    const startLatCos = Math.cos(startLatRad);
    const startLatSin = Math.sin(startLatRad);

    const endLatRad = Math.asin(
        startLatSin * distRatioCosine + startLatCos * distRatioSine * Math.cos(bearingRad)
    );

    const endLngRad =
        startLngRad +
        Math.atan2(
            Math.sin(bearingRad) * distRatioSine * startLatCos,
            distRatioCosine - startLatSin * Math.sin(endLatRad)
        );

    return {
        lat: toDeg(endLatRad),
        lng: toDeg(endLngRad),
    };
};

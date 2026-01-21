import type { Delivery, Coordinates, DeliveryStatus } from '../types';
import { calculateDistance } from './geo';
import { addMinutes } from 'date-fns';

const BERLIN_BOUNDS = {
    latMin: 52.48,
    latMax: 52.55,
    lngMin: 13.35,
    lngMax: 13.45,
};

const RESTAURANT_NAMES = [
    "Burger King", "Sushi Circle", "Pizza Hut", "Vapiano", "Curry 36",
    "Mustafa's Gemüse Kebap", "Burgermeister", "Monsieur Vuong", "Distrikt Coffee", "Zeit für Brot"
];

const CUSTOMER_NAMES = [
    "Alice Smith", "Bob Jones", "Charlie Brown", "David Wilson", "Eva Miller",
    "Frank White", "Grace Lee", "Henry Taylor", "Ivy Clark", "Jack Hall"
];

const DRIVER_NAMES = [
    "Ahmed", "Klaus", "Maria", "Sophie", "Lukas", "Max", "Anna", "Erik", "Olga", "Mehmet"
];

const generateRandomCoord = (): Coordinates => ({
    lat: BERLIN_BOUNDS.latMin + Math.random() * (BERLIN_BOUNDS.latMax - BERLIN_BOUNDS.latMin),
    lng: BERLIN_BOUNDS.lngMin + Math.random() * (BERLIN_BOUNDS.lngMax - BERLIN_BOUNDS.lngMin),
});

export const generateDelivery = (idOffset: number): Delivery => {
    const restaurantLoc = generateRandomCoord();
    const customerLoc = generateRandomCoord();
    const driverLoc = { ...restaurantLoc };

    const distance = calculateDistance(restaurantLoc, customerLoc);
    const etaMinutes = (distance / 30) * 60 + 15;

    const r = Math.random();
    let status: DeliveryStatus = 'IN_TRANSIT';
    if (r < 0.15) status = 'PENDING';
    else if (r < 0.25) status = 'PICKED_UP';
    else if (r < 0.90) status = 'IN_TRANSIT';
    else status = 'DELIVERED';

    let currentDriverLoc = driverLoc;
    if (status === 'IN_TRANSIT') {
        const progress = Math.random() * 0.8;
        currentDriverLoc = {
            lat: restaurantLoc.lat + (customerLoc.lat - restaurantLoc.lat) * progress,
            lng: restaurantLoc.lng + (customerLoc.lng - restaurantLoc.lng) * progress
        };
    } else if (status === 'DELIVERED') {
        currentDriverLoc = customerLoc;
    }

    return {
        id: `DEL-${1000 + idOffset}`,
        orderId: `ORD-${8000 + idOffset}`,
        restaurant: {
            name: RESTAURANT_NAMES[Math.floor(Math.random() * RESTAURANT_NAMES.length)],
            location: restaurantLoc,
        },
        customer: {
            name: CUSTOMER_NAMES[Math.floor(Math.random() * CUSTOMER_NAMES.length)],
            address: `Berlin Address ${idOffset}`,
            location: customerLoc,
        },
        driver: {
            name: DRIVER_NAMES[Math.floor(Math.random() * DRIVER_NAMES.length)],
            location: currentDriverLoc,
        },
        status,
        estimatedDeliveryTime: addMinutes(new Date(), etaMinutes),
        distanceInKm: Number(distance.toFixed(2)),
        createdAt: new Date(),
    };
};

export const generateInitialDeliveries = (count: number = 75): Delivery[] => {
    return Array.from({ length: count }, (_, i) => generateDelivery(i));
};

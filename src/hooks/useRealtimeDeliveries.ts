import { useState, useEffect, useRef } from 'react';
import type { Delivery, DeliveryStatus } from '../types';
import { generateInitialDeliveries, generateDelivery } from '../utils/generator';
import { calculateDistance, calculateBearing, movePoint } from '../utils/geo';

const UPDATE_INTERVAL_MS = 2000;
const SPEED_KMH = 30;
const SPEED_KMS = SPEED_KMH / 3600;
const MAX_DELIVERIES = 100;
const DELIVERY_THRESHOLD_KM = 0.05;
const CLEANUP_THRESHOLD_MS = 30000;

export const useRealtimeDeliveries = () => {
    const [deliveries, setDeliveries] = useState<Delivery[]>([]);
    const isInitialMount = useRef(true);

    useEffect(() => {
        if (isInitialMount.current) {
            setDeliveries(generateInitialDeliveries(75));
            isInitialMount.current = false;
        }
    }, []);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setDeliveries(currentDeliveries => {
                const now = new Date();
                const nextDeliveries = currentDeliveries.map(d => {
                    if (d.status !== 'IN_TRANSIT') return d;

                    const distToTarget = calculateDistance(d.driver.location, d.customer.location);

                    if (distToTarget < DELIVERY_THRESHOLD_KM) {
                        return {
                            ...d,
                            status: 'DELIVERED' as DeliveryStatus,
                            actualDeliveryTime: now,
                            driver: { ...d.driver, location: d.customer.location }
                        };
                    }

                    const distanceTraveled = SPEED_KMS * (UPDATE_INTERVAL_MS / 1000);
                    const bearing = calculateBearing(d.driver.location, d.customer.location);
                    const newLocation = movePoint(d.driver.location, distanceTraveled, bearing);

                    return {
                        ...d,
                        driver: {
                            ...d.driver,
                            location: newLocation
                        }
                    };
                });

                const activeDeliveries = nextDeliveries.filter(d => {
                    if (d.status === 'DELIVERED' && d.actualDeliveryTime) {
                        const timeSinceDelivered = now.getTime() - d.actualDeliveryTime.getTime();
                        return timeSinceDelivered < CLEANUP_THRESHOLD_MS;
                    }
                    return true;
                });

                if (activeDeliveries.length < MAX_DELIVERIES && Math.random() < 0.1) {
                    const newIdOffset = Date.now() % 10000;
                    activeDeliveries.push(generateDelivery(newIdOffset));
                }

                return activeDeliveries;
            });
        }, UPDATE_INTERVAL_MS);

        return () => clearInterval(intervalId);
    }, []);

    return deliveries;
};

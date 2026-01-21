import { createContext, useContext, useState, useMemo, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { Delivery, DeliveryStatus } from '../types';
import { useRealtimeDeliveries } from '../hooks/useRealtimeDeliveries';

interface StatusCounts {
    PENDING: number;
    PICKED_UP: number;
    IN_TRANSIT: number;
    DELIVERED: number;
    CANCELLED: number;
}

interface DeliveryContextType {
    deliveries: Delivery[];
    filteredDeliveries: Delivery[];
    filters: {
        status: DeliveryStatus[];
        search: string;
    };
    setFilters: (filters: { status: DeliveryStatus[]; search: string }) => void;
    metrics: {
        total: number;
        active: number;
        filtered: number;
    };
    statusCounts: StatusCounts;
}

const DeliveryContext = createContext<DeliveryContextType | undefined>(undefined);

export const DeliveryProvider = ({ children }: { children: ReactNode }) => {
    const deliveries = useRealtimeDeliveries();
    const [filters, setFiltersState] = useState({
        status: [] as DeliveryStatus[],
        search: '',
    });

    const setFilters = useCallback((newFilters: { status: DeliveryStatus[]; search: string }) => {
        setFiltersState(newFilters);
    }, []);

    const statusCounts = useMemo(() => {
        const counts: StatusCounts = {
            PENDING: 0,
            PICKED_UP: 0,
            IN_TRANSIT: 0,
            DELIVERED: 0,
            CANCELLED: 0,
        };
        for (const d of deliveries) {
            counts[d.status]++;
        }
        return counts;
    }, [deliveries]);

    const filteredDeliveries = useMemo(() => {
        if (filters.status.length === 0 && !filters.search) {
            return deliveries;
        }

        const searchLower = filters.search.toLowerCase();
        return deliveries.filter(d => {
            const matchesStatus = filters.status.length === 0 || filters.status.includes(d.status);
            if (!matchesStatus) return false;

            if (!filters.search) return true;

            const targetStr = `${d.orderId} ${d.customer.name} ${d.restaurant.name}`.toLowerCase();
            return targetStr.includes(searchLower);
        });
    }, [deliveries, filters]);

    const metrics = useMemo(() => ({
        total: deliveries.length,
        active: statusCounts.IN_TRANSIT,
        filtered: filteredDeliveries.length
    }), [deliveries.length, statusCounts.IN_TRANSIT, filteredDeliveries.length]);

    const value = useMemo(() => ({
        deliveries,
        filteredDeliveries,
        filters,
        setFilters,
        metrics,
        statusCounts,
    }), [deliveries, filteredDeliveries, filters, setFilters, metrics, statusCounts]);

    return (
        <DeliveryContext.Provider value={value}>
            {children}
        </DeliveryContext.Provider>
    );
};

export const useDeliveryContext = () => {
    const context = useContext(DeliveryContext);
    if (!context) throw new Error('useDeliveryContext must be used within a DeliveryProvider');
    return context;
};

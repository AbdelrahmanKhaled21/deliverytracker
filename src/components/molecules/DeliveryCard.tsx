import React, { useCallback, memo } from 'react';
import type { Delivery, DeliveryStatus } from '../../types';
import { Badge } from '../atoms/Badge';
import { StatusIcon } from '../atoms/StatusIcon';
import { ArrowRight, Clock } from 'lucide-react';
import clsx from 'clsx';

interface DeliveryCardProps {
    delivery: Delivery;
    isSelected: boolean;
    onClick: (id: string) => void;
    style?: React.CSSProperties;
}

const STATUS_BORDER_COLORS: Record<DeliveryStatus, string> = {
    PENDING: 'border-l-yellow-500',
    PICKED_UP: 'border-l-blue-500',
    IN_TRANSIT: 'border-l-purple-500',
    DELIVERED: 'border-l-emerald-500',
    CANCELLED: 'border-l-red-500',
};

const MIN_MOVEMENT_THRESHOLD = 0.0005;

const DeliveryCardBase = ({ delivery, isSelected, onClick, style }: DeliveryCardProps) => {
    const handleClick = useCallback(() => {
        onClick(delivery.id);
    }, [onClick, delivery.id]);

    return (
        <div style={style} className="px-3 py-1.5">
            <div
                onClick={handleClick}
                className={clsx(
                    'h-full w-full p-3 rounded-lg border-l-4 border cursor-pointer transition-all duration-200 select-none group',
                    STATUS_BORDER_COLORS[delivery.status],
                    'hover:translate-x-1 hover:bg-background-secondary/90',
                    isSelected
                        ? 'bg-background-secondary border-accent-blue/60 shadow-lg shadow-accent-blue/10 ring-1 ring-accent-blue/30'
                        : 'bg-background-primary/80 border-border-subtle hover:border-border-subtle/80'
                )}
            >
                <div className="flex justify-between items-center mb-2.5">
                    <div className="flex items-center gap-2.5 overflow-hidden">
                        <StatusIcon status={delivery.status} size={18} />
                        <span className="font-mono text-sm font-bold text-text-primary truncate tracking-tight">
                            {delivery.orderId}
                        </span>
                    </div>
                    <Badge status={delivery.status} />
                </div>

                <div className="flex items-center gap-2 text-sm text-text-secondary mb-2">
                    <span className="truncate max-w-[45%]">{delivery.restaurant.name}</span>
                    <ArrowRight size={12} className="shrink-0 opacity-50" />
                    <span className="truncate max-w-[45%]">{delivery.customer.name}</span>
                </div>

                <div className="flex justify-between items-center text-xs text-text-secondary/80 pt-2 border-t border-border-subtle/40">
                    <span className="font-mono">{delivery.distanceInKm.toFixed(1)} km</span>
                    <div className="flex items-center gap-1.5">
                        <Clock size={12} className="opacity-60" />
                        <span className="font-mono">
                            ETA {delivery.estimatedDeliveryTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const DeliveryCard = memo(DeliveryCardBase, (prev, next) => {
    const hasMovedSignificantly =
        Math.abs(prev.delivery.driver.location.lat - next.delivery.driver.location.lat) >= MIN_MOVEMENT_THRESHOLD ||
        Math.abs(prev.delivery.driver.location.lng - next.delivery.driver.location.lng) >= MIN_MOVEMENT_THRESHOLD;

    return (
        prev.delivery.id === next.delivery.id &&
        prev.delivery.status === next.delivery.status &&
        prev.isSelected === next.isSelected &&
        !hasMovedSignificantly
    );
});

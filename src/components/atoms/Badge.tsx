import type { DeliveryStatus } from '../../types';
import clsx from 'clsx';

interface BadgeProps {
    status: DeliveryStatus;
    className?: string;
}

const BADGE_STYLES: Record<DeliveryStatus, string> = {
    PENDING: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
    PICKED_UP: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    IN_TRANSIT: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    DELIVERED: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    CANCELLED: 'bg-red-500/15 text-red-400 border-red-500/30',
};

const BADGE_LABELS: Record<DeliveryStatus, string> = {
    PENDING: 'Pending',
    PICKED_UP: 'Picked Up',
    IN_TRANSIT: 'In Transit',
    DELIVERED: 'Delivered',
    CANCELLED: 'Cancelled',
};

export const Badge = ({ status, className }: BadgeProps) => {
    return (
        <span
            className={clsx(
                'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border tracking-wide',
                BADGE_STYLES[status],
                className
            )}
        >
            {BADGE_LABELS[status]}
        </span>
    );
};

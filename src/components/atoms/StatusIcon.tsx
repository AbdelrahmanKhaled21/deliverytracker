import type { DeliveryStatus } from '../../types';
import { Truck, CheckCircle, XCircle, Clock, Package } from 'lucide-react';
import clsx from 'clsx';

interface StatusIconProps {
    status: DeliveryStatus;
    className?: string;
    size?: number;
}

export const StatusIcon = ({ status, className, size = 20 }: StatusIconProps) => {
    const commonProps = { size, className: clsx('shrink-0', className) };

    const statusIcons = {
        PENDING: <Clock {...commonProps} className={clsx(commonProps.className, 'text-status-pending')} />,
        PICKED_UP: <Package {...commonProps} className={clsx(commonProps.className, 'text-status-picked_up')} />,
        IN_TRANSIT: <Truck {...commonProps} className={clsx(commonProps.className, 'text-status-in_transit')} />,
        DELIVERED: <CheckCircle {...commonProps} className={clsx(commonProps.className, 'text-status-delivered')} />,
        CANCELLED: <XCircle {...commonProps} className={clsx(commonProps.className, 'text-status-cancelled')} />,
    };

    return statusIcons[status];
};

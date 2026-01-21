import type { Delivery, DeliveryStatus } from '../../types';
import { Badge } from '../atoms/Badge';
import { X, MapPin, Clock, Info, User, ArrowRight } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface DeliveryDetailsProps {
    delivery: Delivery | null;
    onClose: () => void;
}

const STATUS_COLORS: Record<DeliveryStatus, string> = {
    PENDING: 'bg-yellow-500',
    PICKED_UP: 'bg-blue-500',
    IN_TRANSIT: 'bg-purple-500',
    DELIVERED: 'bg-emerald-500',
    CANCELLED: 'bg-red-500',
};

const SectionHeader = ({ icon: Icon, title }: { icon: React.ElementType; title: string }) => (
    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-secondary mt-5 mb-3">
        <Icon size={14} className="opacity-70" />
        <span>{title}</span>
    </div>
);

const InfoRow = ({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) => (
    <div className="flex justify-between items-center py-2 border-b border-border-subtle/50 last:border-b-0">
        <span className="text-sm text-text-secondary">{label}</span>
        <span className={`text-sm text-text-primary ${mono ? 'font-mono' : ''}`}>{value}</span>
    </div>
);

export const DeliveryDetails = ({ delivery, onClose }: DeliveryDetailsProps) => {
    if (!delivery) return null;

    const etaRelative = formatDistanceToNow(delivery.estimatedDeliveryTime, { addSuffix: false });
    const isOverdue = delivery.estimatedDeliveryTime < new Date();

    return (
        <div className="absolute bottom-4 left-4 right-4 md:w-[380px] md:right-auto md:bottom-6 md:left-6 bg-background-secondary/95 backdrop-blur-md border border-border-subtle rounded-xl shadow-2xl z-[1000] overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
            <div className="p-4 border-b border-border-subtle/50">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${STATUS_COLORS[delivery.status]} shadow-lg`} />
                        <div>
                            <h2 className="text-lg font-bold text-text-primary tracking-tight">
                                {delivery.orderId}
                            </h2>
                            <Badge status={delivery.status} className="mt-1" />
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>
            </div>

            <div className="p-4">
                <SectionHeader icon={MapPin} title="Route" />
                <div className="flex items-center gap-3 bg-background-primary/50 rounded-lg p-3 border border-border-subtle/30">
                    <div className="flex-1 min-w-0">
                        <span className="text-xs text-text-secondary block mb-0.5">From</span>
                        <span className="text-sm font-medium text-text-primary block truncate">
                            {delivery.restaurant.name}
                        </span>
                    </div>
                    <ArrowRight size={16} className="text-text-secondary shrink-0" />
                    <div className="flex-1 min-w-0 text-right">
                        <span className="text-xs text-text-secondary block mb-0.5">To</span>
                        <span className="text-sm font-medium text-text-primary block truncate">
                            {delivery.customer.name}
                        </span>
                    </div>
                </div>

                <SectionHeader icon={Clock} title="Timeline" />
                <div className="space-y-0">
                    <InfoRow
                        label="Created"
                        value={delivery.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        mono
                    />
                    <InfoRow
                        label="ETA"
                        value={`${delivery.estimatedDeliveryTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} (${isOverdue ? 'overdue' : etaRelative})`}
                        mono
                    />
                    {delivery.actualDeliveryTime && (
                        <InfoRow
                            label="Delivered"
                            value={delivery.actualDeliveryTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                            mono
                        />
                    )}
                </div>

                <SectionHeader icon={Info} title="Details" />
                <div className="space-y-0">
                    <InfoRow
                        label="Distance"
                        value={`${delivery.distanceInKm.toFixed(2)} km`}
                        mono
                    />
                    <div className="flex justify-between items-center py-2">
                        <span className="text-sm text-text-secondary flex items-center gap-2">
                            <User size={14} className="opacity-70" />
                            Driver
                        </span>
                        <span className="text-sm text-text-primary font-medium">
                            {delivery.driver.name}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

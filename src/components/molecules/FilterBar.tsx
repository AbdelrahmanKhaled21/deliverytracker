import type { DeliveryStatus } from '../../types';
import clsx from 'clsx';
import { Search, X } from 'lucide-react';

interface StatusCounts {
    PENDING: number;
    PICKED_UP: number;
    IN_TRANSIT: number;
    DELIVERED: number;
    CANCELLED: number;
}

interface FilterBarProps {
    selectedStatus: DeliveryStatus[];
    searchQuery: string;
    onStatusToggle: (status: DeliveryStatus) => void;
    onSearchChange: (query: string) => void;
    onClear: () => void;
    statusCounts: StatusCounts;
}

const STATUS_OPTIONS: DeliveryStatus[] = ['PENDING', 'PICKED_UP', 'IN_TRANSIT', 'DELIVERED', 'CANCELLED'];

const STATUS_LABELS: Record<DeliveryStatus, string> = {
    PENDING: 'Pending',
    PICKED_UP: 'Picked Up',
    IN_TRANSIT: 'In Transit',
    DELIVERED: 'Delivered',
    CANCELLED: 'Cancelled',
};

const STATUS_ACTIVE_COLORS: Record<DeliveryStatus, string> = {
    PENDING: 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400',
    PICKED_UP: 'bg-blue-500/20 border-blue-500/50 text-blue-400',
    IN_TRANSIT: 'bg-purple-500/20 border-purple-500/50 text-purple-400',
    DELIVERED: 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400',
    CANCELLED: 'bg-red-500/20 border-red-500/50 text-red-400',
};

export const FilterBar = ({
    selectedStatus,
    searchQuery,
    onStatusToggle,
    onSearchChange,
    onClear,
    statusCounts
}: FilterBarProps) => {
    return (
        <div className="p-4 border-b border-border-subtle bg-background-primary/95 backdrop-blur-sm z-10 space-y-3">
            <div className="relative group">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary w-4 h-4 transition-colors group-focus-within:text-accent-blue" />
                <input
                    type="text"
                    placeholder="Search order ID, customer, driver..."
                    className="w-full bg-background-secondary border border-border-subtle rounded-lg pl-10 pr-10 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20 transition-all"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                />
                {searchQuery && (
                    <button
                        onClick={() => onSearchChange('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary p-0.5 rounded transition-colors"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            <div className="flex flex-wrap gap-2">
                {STATUS_OPTIONS.map(status => {
                    const isActive = selectedStatus.includes(status);
                    const count = statusCounts[status];
                    return (
                        <button
                            key={status}
                            onClick={() => onStatusToggle(status)}
                            className={clsx(
                                'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border',
                                isActive
                                    ? STATUS_ACTIVE_COLORS[status]
                                    : 'bg-transparent border-border-subtle text-text-secondary hover:border-text-secondary/40 hover:text-text-primary'
                            )}
                        >
                            <span>{STATUS_LABELS[status]}</span>
                            {count > 0 && (
                                <span className={clsx(
                                    'px-1.5 py-0.5 rounded-full text-[10px] font-bold min-w-[20px] text-center',
                                    isActive
                                        ? 'bg-white/10'
                                        : 'bg-background-secondary'
                                )}>
                                    {count}
                                </span>
                            )}
                        </button>
                    );
                })}
                {(selectedStatus.length > 0 || searchQuery) && (
                    <button
                        onClick={onClear}
                        className="text-xs text-text-secondary hover:text-accent-blue px-2 py-1.5 transition-colors"
                    >
                        Clear all
                    </button>
                )}
            </div>
        </div>
    );
};

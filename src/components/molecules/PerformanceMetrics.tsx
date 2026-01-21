import { Activity, Navigation } from 'lucide-react';

interface PerformanceMetricsProps {
    fps: number;
    deliveryCount: number;
}

const FPS_THRESHOLD_LOW = 30;
const FPS_THRESHOLD_HIGH = 60;

export const PerformanceMetrics = ({ fps, deliveryCount }: PerformanceMetricsProps) => {
    const fpsColor = fps < FPS_THRESHOLD_LOW
        ? 'text-red-500'
        : fps < FPS_THRESHOLD_HIGH
            ? 'text-yellow-500'
            : 'text-emerald-500';

    return (
        <div className="flex items-center gap-4 text-xs font-mono bg-background-secondary/80 backdrop-blur-md px-4 py-2 rounded-lg border border-border-subtle shadow-lg">
            <div className="flex items-center gap-2">
                <Activity size={14} className="text-text-secondary" />
                <span className={`${fpsColor} font-bold`}>{fps}</span>
                <span className="text-text-secondary">FPS</span>
            </div>

            <div className="w-px h-3 bg-border-subtle" />

            <div className="flex items-center gap-2">
                <Navigation size={14} className="text-accent-blue" />
                <span className="text-text-primary font-bold">{deliveryCount}</span>
                <span className="text-text-secondary">ACTIVE</span>
            </div>
        </div>
    );
};

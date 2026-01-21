import { useState, useEffect, useRef, useCallback } from 'react';

const FRAME_SAMPLE_SIZE = 60;
const UPDATE_THROTTLE_MS = 500;

export const usePerformanceMonitor = () => {
    const [fps, setFps] = useState(60);
    const frameTimesRef = useRef<number[]>([]);
    const lastUpdateRef = useRef(0);

    const measureFrame = useCallback(() => {
        const now = performance.now();
        frameTimesRef.current.push(now);

        if (frameTimesRef.current.length > FRAME_SAMPLE_SIZE) {
            frameTimesRef.current.shift();
        }

        if (now - lastUpdateRef.current >= UPDATE_THROTTLE_MS && frameTimesRef.current.length > 1) {
            const times = frameTimesRef.current;
            const elapsed = times[times.length - 1] - times[0];
            const calculatedFps = Math.round((times.length - 1) * 1000 / elapsed);
            setFps(calculatedFps);
            lastUpdateRef.current = now;
        }
    }, []);

    useEffect(() => {
        let rafId: number;

        const animate = () => {
            measureFrame();
            rafId = requestAnimationFrame(animate);
        };

        rafId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(rafId);
    }, [measureFrame]);

    return { fps };
};

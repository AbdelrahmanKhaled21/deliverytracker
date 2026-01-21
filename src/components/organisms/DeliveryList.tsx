import { useRef, useCallback } from 'react';
import { List, type RowComponentProps, type ListImperativeAPI } from 'react-window';
import { AutoSizer } from 'react-virtualized-auto-sizer';
import type { Delivery } from '../../types';
import { DeliveryCard } from '../molecules/DeliveryCard';

interface DeliveryListProps {
    deliveries: Delivery[];
    selectedId: string | null;
    onSelect: (id: string) => void;
}

const ITEM_SIZE = 140;
const OVERSCAN_COUNT = 5;
const HEADER_HEIGHT_OFFSET = 40;

export const DeliveryList = ({ deliveries, selectedId, onSelect }: DeliveryListProps) => {
    const listRef = useRef<ListImperativeAPI>(null);

    const Row = useCallback(({ index, style }: RowComponentProps) => {
        const delivery = deliveries[index];
        return (
            <DeliveryCard
                style={style}
                delivery={delivery}
                isSelected={delivery.id === selectedId}
                onClick={onSelect}
            />
        );
    }, [deliveries, selectedId, onSelect]);

    return (
        <div className="flex-1 h-full min-h-0 bg-background-primary">
            <div className="p-2 text-xs font-mono text-text-secondary border-b border-border-subtle flex justify-between">
                <span>Displaying {deliveries.length} results</span>
            </div>

            <div className="h-full">
                <AutoSizer renderProp={({ height, width }: { height: number | undefined; width: number | undefined }) => {
                    if (height === undefined || width === undefined) return null;
                    return (
                        <List
                            listRef={listRef}
                            style={{ height: height - HEADER_HEIGHT_OFFSET, width }}
                            rowCount={deliveries.length}
                            rowHeight={ITEM_SIZE}
                            overscanCount={OVERSCAN_COUNT}
                            rowComponent={Row}
                            rowProps={{}}
                        />
                    );
                }} />
            </div>
        </div>
    );
};

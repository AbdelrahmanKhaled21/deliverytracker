import { useMemo, useCallback } from 'react';
import { DeliveryProvider, useDeliveryContext } from './contexts/DeliveryContext';
import { SelectionProvider, useSelectionContext } from './contexts/SelectionContext';
import { DeliveryList } from './components/organisms/DeliveryList';
import { DeliveryMap } from './components/organisms/DeliveryMap';
import { FilterBar } from './components/molecules/FilterBar';
import { PerformanceMetrics } from './components/molecules/PerformanceMetrics';
import { DeliveryDetails } from './components/organisms/DeliveryDetails';
import { usePerformanceMonitor } from './hooks/usePerformanceMonitor';
import { useDebounce } from './hooks/useDebounce';
import { LayoutDashboard } from 'lucide-react';
import type { DeliveryStatus } from './types';

const MAP_UPDATE_DEBOUNCE_MS = 150;

const DashboardContent = () => {
  const { filteredDeliveries, filters, setFilters, metrics, deliveries, statusCounts } = useDeliveryContext();
  const { selectedId, selectDelivery } = useSelectionContext();
  const { fps } = usePerformanceMonitor();

  const selectedDelivery = useMemo(() =>
    deliveries.find(d => d.id === selectedId) || null,
    [deliveries, selectedId]);

  const debouncedMapDeliveries = useDebounce(filteredDeliveries, MAP_UPDATE_DEBOUNCE_MS);

  const handleStatusToggle = useCallback((status: DeliveryStatus) => {
    setFilters({
      ...filters,
      status: filters.status.includes(status)
        ? filters.status.filter(s => s !== status)
        : [...filters.status, status]
    });
  }, [filters, setFilters]);

  const handleSearchChange = useCallback((query: string) => {
    setFilters({ ...filters, search: query });
  }, [filters, setFilters]);

  const handleClearFilters = useCallback(() => {
    setFilters({ status: [], search: '' });
  }, [setFilters]);

  const handleCloseDetails = useCallback(() => {
    selectDelivery(null);
  }, [selectDelivery]);

  return (
    <div className="flex flex-col h-screen bg-background-primary text-text-primary overflow-hidden">
      <header className="h-14 border-b border-border-subtle flex items-center justify-between px-6 bg-background-secondary shrink-0 z-20">
        <div className="flex items-center gap-2">
          <div className="bg-accent-blue/10 p-1.5 rounded-md">
            <LayoutDashboard className="text-accent-blue" size={20} />
          </div>
          <h1 className="font-bold text-lg tracking-tight">
            Logistics<span className="text-accent-blue">Pro</span>
          </h1>
        </div>

        <PerformanceMetrics fps={fps} deliveryCount={metrics.active} />
      </header>

      <main className="flex-1 flex flex-col md:flex-row min-h-0 relative">
        <div className="h-[50vh] md:h-full md:w-[60%] lg:w-[65%] relative order-1 md:order-1 border-r border-border-subtle group">
          <DeliveryMap
            deliveries={debouncedMapDeliveries}
            selectedId={selectedId}
            onSelect={selectDelivery}
          />

          {selectedDelivery && (
            <DeliveryDetails
              delivery={selectedDelivery}
              onClose={handleCloseDetails}
            />
          )}
        </div>

        <div className="h-full md:w-[40%] lg:w-[35%] flex flex-col bg-background-primary order-2 md:order-2 z-10 shadow-xl border-l border-white/5">
          <FilterBar
            selectedStatus={filters.status}
            searchQuery={filters.search}
            statusCounts={statusCounts}
            onStatusToggle={handleStatusToggle}
            onSearchChange={handleSearchChange}
            onClear={handleClearFilters}
          />

          <DeliveryList
            deliveries={filteredDeliveries}
            selectedId={selectedId}
            onSelect={selectDelivery}
          />
        </div>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <DeliveryProvider>
      <SelectionProvider>
        <DashboardContent />
      </SelectionProvider>
    </DeliveryProvider>
  );
}

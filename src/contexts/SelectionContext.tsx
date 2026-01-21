import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import type { ReactNode } from 'react';

interface SelectionContextType {
    selectedId: string | null;
    selectDelivery: (id: string | null) => void;
}

const SelectionContext = createContext<SelectionContextType | undefined>(undefined);

export const SelectionProvider = ({ children }: { children: ReactNode }) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const selectDelivery = useCallback((id: string | null) => {
        setSelectedId(id);
    }, []);

    const value = useMemo(() => ({
        selectedId,
        selectDelivery
    }), [selectedId, selectDelivery]);

    return (
        <SelectionContext.Provider value={value}>
            {children}
        </SelectionContext.Provider>
    );
};

export const useSelectionContext = () => {
    const context = useContext(SelectionContext);
    if (!context) throw new Error('useSelectionContext must be used within a SelectionProvider');
    return context;
};

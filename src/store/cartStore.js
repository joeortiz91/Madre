import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(persist((set, get) => ({
    items: [],
    addItem: (item) => set((state) => {
        const existing = state.items.find(i => i.id === item.id && i.size === item.size && i.line === item.line);
        if (existing) {
            return { items: state.items.map(i => i === existing ? { ...i, qty: i.qty + item.qty } : i) };
        }
        return { items: [...state.items, item] };
    }),
    removeItem: (index) => set((state) => ({
        items: state.items.filter((_, i) => i !== index)
    })),
    clearCart: () => set({ items: [] })
}), { name: 'madre-cart' }));

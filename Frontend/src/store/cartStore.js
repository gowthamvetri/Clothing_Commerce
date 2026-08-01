import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      discount: 0,

      setItems: (items) => set({ items }),

      addItem: (item) => {
        const { items } = get();
        const existing = items.find(
          (i) => i.productId === item.productId && i.type === item.type &&
                 JSON.stringify(i.options) === JSON.stringify(item.options)
        );
        if (existing) {
          set({
            items: items.map((i) =>
              i === existing ? { ...i, qty: i.qty + (item.qty || 1) } : i
            ),
          });
        } else {
          set({ items: [...items, { ...item, qty: item.qty || 1 }] });
        }
      },

      removeItem: (itemId) => {
        set((state) => ({
          items: state.items.filter((i) => i._id !== itemId && i.productId !== itemId),
        }));
      },

      updateQty: (itemId, qty) => {
        if (qty < 1) return;
        set((state) => ({
          items: state.items.map((i) =>
            (i._id === itemId || i.productId === itemId) ? { ...i, qty } : i
          ),
        }));
      },

      setCoupon: (coupon, discount) => set({ coupon, discount }),
      clearCoupon: () => set({ coupon: null, discount: 0 }),

      clearCart: () => set({ items: [], coupon: null, discount: 0 }),

      getSubtotal: () => {
        const { items } = get();
        return items.reduce((sum, item) => {
          const price = item.salePrice || item.price || item.basePrice || 0;
          return sum + price * item.qty;
        }, 0);
      },

      getTotal: () => {
        const { getSubtotal, discount } = get();
        return Math.max(0, getSubtotal() - discount);
      },

      getItemCount: () => {
        const { items } = get();
        return items.reduce((sum, item) => sum + item.qty, 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);

export default useCartStore;

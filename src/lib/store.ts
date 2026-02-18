"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Restaurant } from "@/types";

interface CartState {
  items: CartItem[];
  restaurant: Restaurant | null;
  addItem: (item: CartItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  setRestaurant: (restaurant: Restaurant | null) => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      restaurant: null,

      addItem: (item: CartItem) => {
        const { items, restaurant } = get();
        
        // Check if adding from different restaurant
        if (restaurant && item.restaurantId !== restaurant.id) {
          if (!confirm("Your cart contains items from a different restaurant. Clear cart and add this item?")) {
            return;
          }
          set({ items: [item], restaurant: get().restaurant });
          return;
        }

        const existingItem = items.find((i) => i.id === item.id);
        if (existingItem) {
          set({
            items: items.map((i) =>
              i.id === item.id
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            ),
          });
        } else {
          set({ items: [...items, item] });
        }
      },

      removeItem: (itemId: string) => {
        const { items } = get();
        const newItems = items.filter((i) => i.id !== itemId);
        set({ 
          items: newItems,
          restaurant: newItems.length === 0 ? null : get().restaurant 
        });
      },

      updateQuantity: (itemId: string, quantity: number) => {
        const { items } = get();
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        set({
          items: items.map((i) =>
            i.id === itemId ? { ...i, quantity } : i
          ),
        });
      },

      clearCart: () => {
        set({ items: [], restaurant: null });
      },

      setRestaurant: (restaurant: Restaurant | null) => {
        set({ restaurant });
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },
    }),
    {
      name: "skipandgo-cart",
    }
  )
);

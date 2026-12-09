// import { create } from "zustand";
// import { persist } from "zustand/middleware";

// export interface CartItem {
//   id: string;
//   slug: string;
//   name: string;
//   price: number; // was string; matches MenuItem.price and the DB value after Number()
//   image: string;
//   quantity: number;
// }

// interface CartStore {
//   cartItems: CartItem[];

//   addToCart: (item: Omit<CartItem, "quantity">) => void;
//   removeFromCart: (id: string) => void;
//   increaseQuantity: (id: string) => void;
//   decreaseQuantity: (id: string) => void;
//   clearCart: () => void;

//   totalItems: () => number;
//   subtotal: () => number;
// }

// export const useCartStore = create<CartStore>()(
//   persist(
//     (set, get) => ({
//       cartItems: [],

//       addToCart: (item) =>
//         set((state) => {
//           const existing = state.cartItems.find(
//             (cartItem) => cartItem.id === item.id,
//           );

//           if (existing) {
//             return {
//               cartItems: state.cartItems.map((cartItem) =>
//                 cartItem.id === item.id
//                   ? { ...cartItem, quantity: cartItem.quantity + 1 }
//                   : cartItem,
//               ),
//             };
//           }

//           return { cartItems: [...state.cartItems, { ...item, quantity: 1 }] };
//         }),

//       removeFromCart: (id) =>
//         set((state) => ({
//           cartItems: state.cartItems.filter((item) => item.id !== id),
//         })),

//       increaseQuantity: (id) =>
//         set((state) => ({
//           cartItems: state.cartItems.map((item) =>
//             item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
//           ),
//         })),

//       decreaseQuantity: (id) =>
//         set((state) => ({
//           cartItems: state.cartItems
//             .map((item) =>
//               item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
//             )
//             .filter((item) => item.quantity > 0),
//         })),

//       clearCart: () => set({ cartItems: [] }),

//       totalItems: () =>
//         get().cartItems.reduce((total, item) => total + item.quantity, 0),

//       subtotal: () =>
//         get().cartItems.reduce(
//           (total, item) => total + item.price * item.quantity,
//           0,
//         ),
//     }),
//     {
//       name: "cart-storage",
//       version: 1,
//       partialize: (state) => ({ cartItems: state.cartItems }),
//       // Avoids SSR/client hydration mismatches. You must call
//       // useCartStore.persist.rehydrate() once on the client (see note).
//       skipHydration: true,
//     },
//   ),
// );

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

type CartStore = {
  items: CartItem[];

  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;

  getItemQuantity: (id: string) => number;
  getTotalItems: () => number;
  getSubtotal: () => number;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addToCart: (item) => {
        const existingItem = get().items.find(
          (cartItem) => cartItem.id === item.id,
        );

        if (existingItem) {
          set({
            items: get().items.map((cartItem) =>
              cartItem.id === item.id
                ? {
                    ...cartItem,
                    quantity: cartItem.quantity + 1,
                  }
                : cartItem,
            ),
          });
          return;
        }

        set({
          items: [
            ...get().items,
            {
              ...item,
              quantity: 1,
            },
          ],
        });
      },

      removeFromCart: (id) => {
        set({
          items: get().items.filter((item) => item.id !== id),
        });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          set({
            items: get().items.filter((item) => item.id !== id),
          });
          return;
        }

        set({
          items: get().items.map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity,
                }
              : item,
          ),
        });
      },

      clearCart: () => {
        set({
          items: [],
        });
      },

      getItemQuantity: (id) => {
        return get().items.find((item) => item.id === id)?.quantity ?? 0;
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getSubtotal: () => {
        return get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0,
        );
      },
    }),
    {
      name: "food-delivery-cart",
      // or "food-delivery-cart-tutorial" depending on which version you want
      partialize: (state) => ({
        items: state.items,
      }),
      skipHydration: true,
    },
  ),
);

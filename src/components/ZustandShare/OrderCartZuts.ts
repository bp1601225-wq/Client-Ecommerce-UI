
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { type CartType } from "../../GlobalTypes";

export interface WholesaleCartItem extends CartType {
  productId: string;
  name: string;
  price: number;
  retailPrice: number;
  image: string;
  minimumOrderQuantity: number;
}

interface CartStore {
  Cart: CartType[];
  CartCount: number;
  WholesaleCart: WholesaleCartItem[];
  WholesaleCartCount: number;

  AddToCart: (productId: string) => void;
  RemoveFromCart: (productId: string) => void;
  UpdateQuantity: (productId: string, quantity: number) => void;
  ClearCart: () => void;
  AddWholesaleToCart: (
    item: Omit<WholesaleCartItem, "quantity">
  ) => void;
  RemoveWholesaleFromCart: (productId: string) => void;
  UpdateWholesaleQuantity: (productId: string, quantity: number) => void;
  ClearWholesaleCart: () => void;
}

const countItems = (cart: WholesaleCartItem[]) =>
  cart.reduce((total, item) => total + item.quantity, 0);

const loadLegacyWholesaleCart = (): WholesaleCartItem[] => {
  try {
    const storedCart = localStorage.getItem("machluxe-wholesale-cart");
    const parsedCart = storedCart ? JSON.parse(storedCart) : [];

    if (!Array.isArray(parsedCart)) return [];

    return parsedCart
      .filter(
        (item): item is WholesaleCartItem =>
          typeof item?.productId === "string" &&
          typeof item?.name === "string" &&
          Number.isFinite(Number(item?.price)) &&
          Number.isFinite(Number(item?.quantity))
      )
      .map((item) => {
        const minimumOrderQuantity = Math.max(
          1,
          Math.floor(Number(item.minimumOrderQuantity) || 1)
        );

        return {
          ...item,
          price: Number(item.price),
          retailPrice: Number(item.retailPrice) || 0,
          quantity: Math.max(
            minimumOrderQuantity,
            Math.floor(Number(item.quantity))
          ),
          minimumOrderQuantity,
          image: typeof item.image === "string" ? item.image : "",
        };
      });
  } catch (error) {
    console.error("Unable to restore the saved wholesale cart:", error);
    return [];
  }
};

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      Cart: [],
      CartCount: 0,
      WholesaleCart: [],
      WholesaleCartCount: 0,

      // Add product or increase quantity
      AddToCart: (productId) =>
        set((state) => {
          const existingItem = state.Cart.find(
            (item) => item.productId === productId
          );

          const updatedCart = existingItem
            ? state.Cart.map((item) =>
                item.productId === productId
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              )
            : [...state.Cart, { productId, quantity: 1 }];

          return {
            Cart: updatedCart,
            CartCount: updatedCart.reduce(
              (total, item) => total + item.quantity,
              0
            ),
          };
        }),

      // Remove product
      RemoveFromCart: (productId) =>
        set((state) => {
          const updatedCart = state.Cart.filter(
            (item) => item.productId !== productId
          );

          return {
            Cart: updatedCart,
            CartCount: updatedCart.reduce(
              (total, item) => total + item.quantity,
              0
            ),
          };
        }),

      // Update quantity
      UpdateQuantity: (productId, quantity) =>
        set((state) => {
          if (quantity < 1) return state;

          const updatedCart = state.Cart.map((item) =>
            item.productId === productId
              ? { ...item, quantity }
              : item
          );

          return {
            Cart: updatedCart,
            CartCount: updatedCart.reduce(
              (total, item) => total + item.quantity,
              0
            ),
          };
        }),

      // Clear cart
      ClearCart: () => ({
        Cart: [],
        CartCount: 0,
      }),

      AddWholesaleToCart: (item) =>
        set((state) => {
          const minimumOrderQuantity = Math.max(
            1,
            Math.floor(Number(item.minimumOrderQuantity) || 1)
          );
          const existingItem = state.WholesaleCart.find(
            (cartItem) => cartItem.productId === item.productId
          );
          const updatedCart = existingItem
            ? state.WholesaleCart.map((cartItem) =>
                cartItem.productId === item.productId
                  ? {
                      ...item,
                      quantity: cartItem.quantity + minimumOrderQuantity,
                      minimumOrderQuantity,
                    }
                  : cartItem
              )
            : [
                ...state.WholesaleCart,
                {
                  ...item,
                  quantity: minimumOrderQuantity,
                  minimumOrderQuantity,
                },
              ];

          return {
            WholesaleCart: updatedCart,
            WholesaleCartCount: countItems(updatedCart),
          };
        }),

      RemoveWholesaleFromCart: (productId) =>
        set((state) => {
          const updatedCart = state.WholesaleCart.filter(
            (item) => item.productId !== productId
          );

          return {
            WholesaleCart: updatedCart,
            WholesaleCartCount: countItems(updatedCart),
          };
        }),

      UpdateWholesaleQuantity: (productId, quantity) =>
        set((state) => {
          const updatedCart = state.WholesaleCart.map((item) =>
            item.productId === productId
              ? {
                  ...item,
                  quantity: Math.max(
                    item.minimumOrderQuantity,
                    Math.floor(quantity)
                  ),
                }
              : item
          );

          return {
            WholesaleCart: updatedCart,
            WholesaleCartCount: countItems(updatedCart),
          };
        }),

      ClearWholesaleCart: () => ({
        WholesaleCart: [],
        WholesaleCartCount: 0,
      }),
    }),
    {
      name: "machluxe-cart",
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<CartStore> | undefined;
        const wholesaleCart = Array.isArray(persisted?.WholesaleCart)
          ? persisted.WholesaleCart
          : loadLegacyWholesaleCart();

        return {
          ...currentState,
          ...persisted,
          WholesaleCart: wholesaleCart,
          WholesaleCartCount: countItems(wholesaleCart),
        };
      },
    }
  )
);

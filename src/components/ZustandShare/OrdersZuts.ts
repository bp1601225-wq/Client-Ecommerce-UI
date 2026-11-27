
import { create } from "zustand";
import API, { handleAxiosError } from "../configuration/API";

export type OrderItem = {
  id?: string;
  productId?: string;
  quantity: number;
  price?: string;
};

export type OrderType = {
  id?: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryAddress: string;
  totalAmount: string;
  paymentMethod: string;
  orderStatus: string;
  paymentStatus?: string;
  payment?: {
    paymentStatus?: string;
  };
  createdAt: string;
  items: OrderItem[];
};

export type CreateOrderPayload = {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryAddress: string;
  paymentMethod: "CASH_ON_DELIVERY" | "ONLINE";
  items: {
    productId: string | undefined;
    quantity: number;
  }[];
};

type OrdersStoreType = {
  Orders: OrderType[];
  GetOrders: (separate?:string) => Promise<OrderType[]>;
  GetWholeSale: (separate?:string) => Promise<OrderType[]>;
  CreateOrder: (payload: CreateOrderPayload) => Promise<OrderType | null>;
  UpdateOrderStatus: (id: string, orderStatus: string) => Promise<void>;
  UpdatePaymentStatus: (id: string, paymentStatus: string) => Promise<void>;
  TrackOrder: (
  orderNumber: string,
  customerPhone: string
) => Promise<OrderType | null>;
};

export const useOrderStore = create<OrdersStoreType>((set) => ({
  Orders: [],

  GetOrders: async (type?:string) => {
    try {
      const response = await API.get("/machluxe-orders", {
        params:{
          ...(type && 
            {type}
          )
        }
      });

      const orders: OrderType[] = response.data.data || [];

      if (response.data.success) {
        set({ Orders: orders });
      }

      return orders;
    } catch (error: any) {
      handleAxiosError(error);
      return [];
    }
  },

  
GetWholeSale: async () => {
  try {
    const response = await API.get("/machluxe-wholesale-orders");

    const orders: OrderType[] = response.data.data || [];

    if (response.data.success) {
      set({ Orders: orders });
    }

    return orders;
  } catch (error: any) {
    handleAxiosError(error);
    return [];
  }
},

  CreateOrder: async (payload) => {
    try {
      const response = await API.post("/machluxe-orders", payload);
      const order: OrderType = response.data.data;

      set((state) => ({
        Orders: [...state.Orders, order],
      }));

      return order;
    } catch (error: any) {
      handleAxiosError(error);
      return null;
    }
  },

  UpdateOrderStatus: async (id, orderStatus) => {
    try {
      await API.put(`/machluxe-orders/${id}/status`, { orderStatus });

      set((state) => ({
        Orders: state.Orders.map((order) =>
          order.id === id ? { ...order, orderStatus } : order
        ),
      }));
    } catch (error: any) {
      handleAxiosError(error);
    }
  },

  UpdatePaymentStatus: async (id, paymentStatus) => {
    try {
      await API.put(`/machluxe-orders/${id}/payment-status`, {
        paymentStatus,
      });

      set((state) => ({
        Orders: state.Orders.map((order) =>
          order.id === id
            ? {
                ...order,
                paymentStatus,
                payment: { ...order.payment, paymentStatus },
              }
            : order
        ),
      }));
    } catch (error: any) {
      handleAxiosError(error);
    }
  },

  TrackOrder: async (orderNumber, customerPhone) => {
  try {
    const response = await API.get("/track-order", {
      params: {
        orderNumber,
        customerPhone,
      },
    });

    if (response.data.success) {
      return response.data.data as OrderType;
    }

    return null;
  } catch (error: any) {
    handleAxiosError(error);
    return null;
  }
},
}));

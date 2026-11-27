
import { create } from "zustand";
import API, { handleAxiosError } from "../configuration/API";
import { toast } from "sonner";
import type { ProductType } from "../../GlobalTypes";



type ProductStoreType = {
  Products: ProductType[];

  GetProducts: (noQuantity?:boolean) => Promise<void>;
  CreateProduct: (data: FormData) => Promise<boolean>;
  UpdateProduct: (id: string, data: FormData) => Promise<void>;
  DeleteProduct: (id: string) => Promise<void>;
};

export const useProductStore = create<ProductStoreType>((set) => ({

  Products: [],

 GetProducts: async (noQuantity: boolean = false) => {
  try {
    const response = await API.get("/machluxe-products", {
      params: {
        noQuantity,
      },
    });

    set({
      Products: response.data.data,
    });

  } catch (error: any) {
    handleAxiosError(error);
  }
},

  CreateProduct: async (data: FormData): Promise<boolean> => {
    try {
      const response = await API.post(
        "/machluxe-products",
        data
      );

      set((state) => ({
        Products: [
          ...state.Products,
          response.data.data,
        ],
      }));

      toast.success(response.data.message);

      return true;

    } catch (error: any) {
      handleAxiosError(error);
      return false;
    }
  },

  UpdateProduct: async (id: string, data: FormData) => {
    try {
      const response = await API.put(
        `/machluxe-products/${id}`,
        data
      );

      set((state) => ({
        Products: state.Products.map((product) =>
          product.id === id
            ? { ...product, ...response.data.data }
            : product
        ),
      }));

      toast.success(response.data.message);

    } catch (error: any) {
      handleAxiosError(error);
    }
  },

  DeleteProduct: async (id: string) => {
    try {
      await API.delete(`/machluxe-products/${id}`);

      set((state) => ({
        Products: state.Products.filter(
          (product) => product.id !== id
        ),
      }));

      toast.success("Product deleted successfully");

    } catch (error: any) {
      handleAxiosError(error);
    }
  },

}));
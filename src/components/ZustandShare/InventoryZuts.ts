
import { create } from "zustand";
import API, { handleAxiosError } from "../configuration/API";
import { toast } from "sonner";
import type { InventoryType } from "../../GlobalTypes";

type InventoryStoreType = {
    Inventory: InventoryType[],
  GetInventory: () => Promise<void>;
  CreateInventory: (data:InventoryType) => Promise<boolean>;
  UpdateInventory:  (data:InventoryType) => Promise<boolean>;
};

export const useInventoryStore = create<InventoryStoreType>((set) => ({

  Inventory: [],

  GetInventory: async () => {
    try {
      const response = await API.get("/machluxe-inventory");

      set({
        Inventory: response.data.data,
      });

    } catch (error: any) {
      handleAxiosError(error);
    }
  },

  CreateInventory: async (data) => {
    try {
      const response = await API.post(
        "/machluxe-inventory",
        data
      );

      toast.success(response.data.message);

      return true;

    } catch (error: any) {
      handleAxiosError(error);
      return false;
    }
  },


UpdateInventory: async (data: any) => {
  try {
    const response = await API.put(
      "/machluxe-inventory",
      data
    );



   const updatedInventory = response.data.data;

set((state) => ({
  Inventory: state.Inventory.map((inv: InventoryType) => {
    console.log("Comparing:", inv.id, updatedInventory.id);

    return inv.id === updatedInventory.id
      ? updatedInventory
      : inv;
  }),
}));
    toast.success(response.data.message);

    return true;
  } catch (error: any) {
    handleAxiosError(error);
    return false;
  }
},

}));


import { create } from "zustand";
import API, { handleAxiosError } from "../configuration/API";
import {type PolicyType } from "../../GlobalTypes";
import { toast } from "sonner";


type DeliveryPolicyStoreType = {
  Policy: PolicyType | null;
  loading: boolean;
  updating: boolean;
  GetDeliveryPolicy: () => Promise<void>;
  UpdateDeliveryPolicy: (data: PolicyType) => Promise<void>;
};

export const useDeliveryPolicyStore = create<DeliveryPolicyStoreType>(
  (set) => ({
    Policy: null,
    loading: false,
    updating: false,

    // GET DELIVERY POLICY
    GetDeliveryPolicy: async () => {
      try {
        set({ loading: true });

        const response = await API.get("/machluxe-delivery");

        if (response.data.success) {
          set({ Policy: response.data.data });
        }


        console.log(response)

// toast.success(response.data.data.message)

      } catch (error) {
        handleAxiosError(error);
      } finally {
        set({ loading: false });
      }
    },

    // UPDATE DELIVERY POLICY
    UpdateDeliveryPolicy: async (data) => {
      try {
        set({ updating: true });

        const response = await API.put("/machluxe-delivery", data);

        if (response.data.success) {
          set({ Policy: response.data.data });
        }

        toast.success(response.data.data.message)

      } catch (error) {
        handleAxiosError(error);
        throw error;
      } finally {
        set({ updating: false });
      }
    },
  })
);

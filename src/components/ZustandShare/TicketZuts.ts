
import { create } from "zustand";
import API, { handleAxiosError } from "../configuration/API";
import { toast } from "sonner";
import type { TicketType } from "../../GlobalTypes";

type TicketStoreType = {
  Tickets: TicketType[];
  GetTickets: () => Promise<void>;
  CreateTicket: (data: Partial<TicketType>) => Promise<void>;
  UpdateTicket: (id: string, data: Partial<TicketType>) => Promise<void>;
  DeleteTicket: (id: string) => Promise<void>;
};

export const useTicketStore = create<TicketStoreType>((set) => ({
  Tickets: [],

  GetTickets: async () => {
    try {
      const response = await API.get("/machluxe-tickets");

      set({
        Tickets: response.data.data,
      });
    } catch (error: any) {
      handleAxiosError(error);
    }
  },

  CreateTicket: async (data) => {
    try {
      const response = await API.post("/machluxe-tickets", data);

      set((state) => ({
        Tickets: [...state.Tickets, response.data.data],
      }));

      toast.success(response.data.message);
    } catch (error: any) {
      handleAxiosError(error);
    }
  },

  UpdateTicket: async (id, data) => {
    try {
      const response = await API.put(`/machluxe-tickets/${id}`, data);

      set((state) => ({
        Tickets: state.Tickets.map((ticket) =>
          ticket.id === id
            ? { ...ticket, ...response.data.data }
            : ticket
        ),
      }));

      toast.success(response.data.message);
    } catch (error: any) {
      handleAxiosError(error);
    }
  },

  DeleteTicket: async (id) => {
    try {
      const response = await API.delete(`/machluxe-tickets/${id}`);

      set((state) => ({
        Tickets: state.Tickets.filter((ticket) => ticket.id !== id),
      }));

      toast.success(response.data.message);
    } catch (error: any) {
      handleAxiosError(error);
    }
  },
}));

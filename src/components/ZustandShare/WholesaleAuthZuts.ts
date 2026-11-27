
import { create } from "zustand";
import API, { handleAxiosError } from "../configuration/API";

export type WholesaleUser = {
  id: string;
  email: string;
  fullName: string;
  phoneNumber: string;
  businessName: string | null;
  businessType: string | null;
  expectedOrderVolume: string | null;
  businessLocation: string | null;
  isActive: boolean;
  isEmailVerified?: boolean;
};

type WholesaleAuthState = {
  user: WholesaleUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  sessionChecked: boolean;
  checkSession: (force?: boolean) => Promise<boolean>;
  setUser: (user: WholesaleUser | null) => void;
  logout: () => Promise<void>;
};

let sessionRequest: Promise<boolean> | null = null;

export const useWholesaleAuthStore = create<WholesaleAuthState>(
  (set, get) => ({
    user: null,
    isAuthenticated: false,
    loading: true,
    sessionChecked: false,

    checkSession: (force = false) => {
      
      if (sessionRequest) return sessionRequest;
      if (get().sessionChecked && !force)
        return Promise.resolve(get().isAuthenticated);

      set({ loading: true });

      sessionRequest = (async () => {
        try {
          const { data } = await API.get("/machluxe-wholesale-session");
          const user = data.data?.user as WholesaleUser | null;

          if (!data.success || !user) throw new Error();

          set({ user, isAuthenticated: true });

          return true;

        } catch (error) {

          if ((error as any)?.response?.status !== 401)

            handleAxiosError(error);

          set({ user: null, isAuthenticated: false });

          return false;
        } finally {
          set({ loading: false, sessionChecked: true });

          sessionRequest = null;
        }
      })();

      return sessionRequest;
    },

    setUser: (user) =>
      set({
        user,
        isAuthenticated: !!user,
        loading: false,
        sessionChecked: true,
      }),

    logout: async () => {
      throw new Error("Logout endpoint not implemented.");
    },
  })
);

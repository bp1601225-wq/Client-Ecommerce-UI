import axios from "axios";
import { toast } from "sonner";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  // headers: {
  //   "Content-Type": "application/json",
  // },
  withCredentials: true,
});

let isLoggingOut = false;

const isWholesaleCookieRequest = (url?: string) =>
  url?.includes("/machluxe-wholesale-session") ||
  url?.includes("/machluxe-wholesale-verify-login") ||
  url?.includes("/machluxe-wholesale-logout");

// Logout handler
const logoutUser = () => {
  if (isLoggingOut) return;

  isLoggingOut = true;

  localStorage.removeItem("token");

  // Optional: clear other authentication-related local storage
  localStorage.removeItem("user");

  toast.error("Your session has expired. Please log in again.");

  // window.location.replace("/login");

  window.location.replace("/");

};

// Request interceptor
API.interceptors.request.use(
  (config) => {
    if (isWholesaleCookieRequest(config.url)) {
      config.headers.Authorization = undefined;
      return config;
    }

    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
API.interceptors.response.use(
  (response) => response,

  (error) => {
    const status = error.response?.status;

    if (status === 401 && !isWholesaleCookieRequest(error.config?.url)) {
      logoutUser();
    }

    return Promise.reject(error);
  }
);

export const handleAxiosError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    console.error("Axios Error:", error.response?.data);

    const errorData = error.response?.data;

    // Avoid showing another error toast after session expiry.
    if (error.response?.status !== 401) {
      toast.error(
        errorData?.message ||
          errorData?.error ||
          errorData?.res ||
          "Something went wrong."
      );
    }

    return errorData;
  }

  console.error("Unexpected Error:", error);

  toast.error(
    error instanceof Error
      ? error.message
      : "An unexpected error occurred."
  );

  return null;
};

export default API;
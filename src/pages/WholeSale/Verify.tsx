
import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, XCircle } from "lucide-react";
import axios from "axios";

import API from "../../components/configuration/API";
import { useWholesaleAuthStore } from "../../components/ZustandShare/WholesaleAuthZuts";

function WholesaleVerify() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  
  const [message, setMessage] = useState(
    "Verifying your wholesale login link..."
  );

  const started = useRef(false);
  const token = searchParams.get("token");

  const checkSession = useWholesaleAuthStore(
    (state) => state.checkSession
  );

  useEffect(() => {
    const verifyLogin = async () => {
      // Prevent duplicate verification requests
      if (started.current) return;
      started.current = true;

      // Check whether the URL contains a token
      if (!token) {
        setMessage("Invalid login link. No token was provided.");
        setError(true);
        setLoading(false);
        return;
      }

      try {
        // Send the magic-link token to the backend
        const { data } = await API.post(
          "/machluxe-wholesale-verify-login",
          { token }
        );

        if (!data.success) {
          throw new Error(data.message || "Verification failed.");
        }

        // Ask the backend to confirm the new login session
        const authenticated = await checkSession(true);

        if (!authenticated) {
          throw new Error("Your wholesale session could not be verified.");
        }

        // Login successful
        setMessage("Login successful. Redirecting to your dashboard...");

        navigate("/whole-sale-dashboard", { replace: true });

      } catch (error: unknown) {
        const errorMessage =
          axios.isAxiosError(error) &&
          typeof error.response?.data?.message === "string"
            ? error.response.data.message
            : error instanceof Error
              ? error.message
              : "Login verification failed. Please try again.";

        setMessage(errorMessage);
        setError(true);

      } finally {
        setLoading(false);
      }
    };

    verifyLogin();
  }, [token, navigate, checkSession]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center px-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-xl shadow-xl border border-gray-100 p-8 text-center"
      >
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 ${
            error
              ? "bg-red-50 text-red-500"
              : "bg-[#FFF1E4] text-[#fd7e02]"
          }`}
        >
          {error ? <XCircle size={30} /> : <ShieldCheck size={30} />}
        </div>

        <h1 className="text-xl font-bold text-[#111111]">
          MachLuxe Wholesale
        </h1>

        <p className="text-sm text-gray-500 leading-6 mt-3">
          {message}
        </p>

        {loading && (
          <div className="mt-6 flex justify-center">
            <div className="w-6 h-6 border-2 border-gray-200 border-t-[#fd7e02] rounded-full animate-spin" />
          </div>
        )}

        {error && (
          <button
            onClick={() => navigate("/whole-sale")}
            className="mt-6 w-full bg-[#111111] text-white py-3 rounded-lg text-sm font-semibold hover:bg-[#fd7e02] hover:text-black transition-colors"
          >
            Request New Login Link
          </button>
        )}
      </motion.div>
    </div>
  );
}

export default WholesaleVerify;

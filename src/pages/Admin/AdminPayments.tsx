
import { useEffect, useState } from "react";
import type { GridColDef } from "@mui/x-data-grid";
import { Chip } from "@mui/material";

import DataTable from "../../utils/DataGridTable";
import API from "../../components/configuration/API";
import logo from "../../../src/assets/logo.png";

function AdminPayments() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch payments
  const FetchPayments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/machluxe-payments");

      setPayments(response.data.data || []);
    } catch (error: any) {
      console.error("PAYMENTS ERROR:", error);

      setError(
        error.response?.data?.message || "Unable to fetch payments"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    FetchPayments();
  }, []);

  // Format currency
  const FormatAmount = (amount: string | number) => {
    return new Intl.NumberFormat("en-GH", {
      style: "currency",
      currency: "GHS",
    }).format(Number(amount));
  };

  // Format date
  const FormatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-GH", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Payment status styling
  const PaymentStatus = (status: string) => {
    const styles: Record<string, string> = {
      PAID: "success",
      PENDING: "warning",
      FAILED: "error",
      REFUNDED: "default",
    };

    return (
      <Chip
        label={status}
        color={styles[status] as any || "default"}
        size="small"
        sx={{
          fontSize: "11px",
          fontWeight: 600,
          borderRadius: "6px",
        }}
      />
    );
  };

  // Table columns
  const columns: GridColDef[] = [
    {
      field: "paymentReference",
      headerName: "Payment Ref.",
      flex: 1,
      minWidth: 140,
      valueGetter: (_value, row) =>
        row.paymentReference || "N/A",
    },
    {
      field: "orderNumber",
      headerName: "Order Number",
      flex: 1,
      minWidth: 160,
    },
    {
      field: "customerName",
      headerName: "Customer",
      flex: 1,
      minWidth: 160,
    },
    {
      field: "customerPhone",
      headerName: "Phone",
      flex: 1,
      minWidth: 130,
    },
    {
      field: "paymentMethod",
      headerName: "Method",
      flex: 1,
      minWidth: 150,
      valueGetter: (_value, row) =>
        row.paymentMethod === "CASH_ON_DELIVERY"
          ? "Cash on Delivery"
          : "Online Payment",
    },
    {
      field: "amount",
      headerName: "Amount",
      flex: 1,
      minWidth: 130,
      valueFormatter: (value) => FormatAmount(value),
    },
    {
      field: "paymentStatus",
      headerName: "Payment Status",
      flex: 1,
      minWidth: 140,
      renderCell: (params) =>
        PaymentStatus(params.value),
    },
    {
      field: "orderStatus",
      headerName: "Order Status",
      flex: 1,
      minWidth: 130,
      valueGetter: (_value, row) =>
        row.orderStatus?.replaceAll("_", " ") || "N/A",
    },
    {
      field: "createdAt",
      headerName: "Date",
      flex: 1,
      minWidth: 130,
      valueFormatter: (value) =>
        FormatDate(value),
    },
  ];

  // Prepare rows for DataTable
  const rows = payments.map((payment) => ({
    id: payment.id,
    paymentReference: payment.paymentReference,
    orderNumber: payment.order?.orderNumber || "N/A",
    customerName: payment.order?.customerName || "N/A",
    customerPhone: payment.order?.customerPhone || "N/A",
    paymentMethod: payment.paymentMethod,
    amount: payment.amount,
    paymentStatus: payment.paymentStatus,
    orderStatus: payment.order?.orderStatus,
    createdAt: payment.createdAt,
  }));

  return (
    <div className="w-full space-y-5">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Payments
          </h2>
          <p className="text-xs text-gray-500">
            View and manage customer payments
          </p>
        </div>

        <button
          onClick={FetchPayments}
          disabled={loading}
          className="rounded-md bg-[#14213D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-50"
        >
          Refresh
        </button>
      </div>

      {/* Summary */}
      {!loading && !error && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500">
              Total Payments
            </p>
            <h3 className="mt-1 text-xl font-bold text-gray-900">
              {payments.length}
            </h3>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500">
              Successful Payments
            </p>
            <h3 className="mt-1 text-xl font-bold text-green-600">
              {payments.filter(
                (payment) => payment.paymentStatus === "PAID"
              ).length}
            </h3>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500">
              Pending Payments
            </p>
            <h3 className="mt-1 text-xl font-bold text-amber-600">
              {payments.filter(
                (payment) => payment.paymentStatus === "PENDING"
              ).length}
            </h3>
          </div>
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center gap-3">
          <img
            src={logo}
            alt="MachLuxe"
            className="h-14 w-14 animate-pulse object-contain"
          />
          <p className="text-xs font-medium text-gray-500">
            Loading payments...
          </p>
        </div>
      ) : error ? (
        <div className="rounded-lg border border-red-100 bg-red-50 p-5 text-center">
          <p className="text-sm font-medium text-red-600">
            {error}
          </p>
          <button
            onClick={FetchPayments}
            className="mt-3 text-xs font-semibold text-red-700 underline"
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="rounded-lg border border-gray-100 bg-white p-3">
          <DataTable
            rows={rows}
            columns={columns}
            loading={loading}
          />
        </div>
      )}
    </div>
  );
}

export default AdminPayments;

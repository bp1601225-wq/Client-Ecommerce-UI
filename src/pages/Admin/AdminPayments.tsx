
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

  const FetchPayments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/machluxe-payments");
      setPayments(response.data.data || []);
    } catch (error: any) {
      console.error("PAYMENTS ERROR:", error);
      setError(error.response?.data?.message || "Unable to fetch payments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    FetchPayments();
  }, []);

  const FormatAmount = (amount: string | number) =>
    new Intl.NumberFormat("en-GH", {
      style: "currency",
      currency: "GHS",
    }).format(Number(amount));

  const FormatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-GH", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const PaymentStatus = (status: string) => {
    const styles: Record<string, any> = {
      PAID: "success",
      PENDING: "warning",
      FAILED: "error",
      REFUNDED: "default",
    };

    return (
      <Chip
        label={status}
        color={styles[status] || "default"}
        size="small"
        sx={{
          fontSize: "11px",
          fontWeight: 600,
          borderRadius: "6px",
        }}
      />
    );
  };

  const columns: GridColDef[] = [
    {
      field: "paymentReference",
      headerName: "Payment Ref.",
      flex: 1,
      minWidth: 140,
      valueGetter: (_value, row) => row.paymentReference || "N/A",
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
      renderCell: (params) => PaymentStatus(params.value),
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
      valueFormatter: (value) => FormatDate(value),
    },
  ];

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

  const summary = [
    {
      title: "Total Payments",
      value: payments.length,
      color: "border-blue-500",
      text: "text-blue-600",
    },
    {
      title: "Successful Payments",
      value: payments.filter((p) => p.paymentStatus === "PAID").length,
      color: "border-emerald-500",
      text: "text-emerald-600",
    },
    {
      title: "Pending Payments",
      value: payments.filter((p) => p.paymentStatus === "PENDING").length,
      color: "border-amber-500",
      text: "text-amber-600",
    },
  ];

  return (
    <div className="w-full space-y-6 p-2">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            Payments
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            View and monitor customer payment transactions
          </p>
        </div>

        <button
          onClick={FetchPayments}
          disabled={loading}
          className="rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-700 disabled:opacity-50"
        >
          Refresh
        </button>
      </div>

      {/* SUMMARY */}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {summary.map((item) => (
            <div
              key={item.title}
              className={`rounded-xl border-l-2 ${item.color} bg-white p-5`}
            >
              <p className="text-xs font-medium text-slate-500">
                {item.title}
              </p>

              <h3 className={`mt-2 text-2xl font-semibold tracking-tight ${item.text}`}>
                {item.value}
              </h3>
            </div>
          ))}
        </div>
      )}

      {/* CONTENT */}
      {loading ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center gap-3">
          <img
            src={logo}
            alt="MachLuxe"
            className="h-14 w-14 animate-pulse object-contain"
          />
          <p className="text-xs font-medium text-slate-500">
            Loading payments...
          </p>
        </div>
      ) : error ? (
        <div className="rounded-xl border-l-2 border-red-500 bg-white p-5">
          <p className="text-sm font-medium text-red-600">{error}</p>

          <button
            onClick={FetchPayments}
            className="mt-3 text-xs font-semibold text-red-700 hover:underline"
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-xl overflow-hidden">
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

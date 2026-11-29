
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  DataGrid,
  type GridColDef,
  type GridRowParams,
} from "@mui/x-data-grid";
import {
  Users,
  ShoppingBag,
  Wallet,
  Package,
  Eye,
  AlertCircle,
} from "lucide-react";
import {
  useOrderStore,
  type OrderType,
} from "../../components/ZustandShare/OrdersZuts";
import RetailerDetailsModal from "./RetailerDetailsModal";

const AdminWholesaleCustomers = () => {
  const { Orders: orders, GetOrders } = useOrderStore();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<OrderType | null>(null);

  useEffect(() => {
    const FetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        await GetOrders("WHOLESALE");
      } catch (error: any) {
        console.error("Error fetching wholesale orders:", error);

        setError(
          error.response?.data?.message ||
            "Unable to fetch wholesale orders. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    FetchOrders();
  }, [GetOrders]);

  const rows = useMemo(
    () =>
      orders.map((order) => ({
        ...order,
        id: order.id,
      })),
    [orders]
  );

  const stats = useMemo(() => {
    const uniqueCustomers = new Set(
      orders.map((order) => order.customerPhone)
    );

    const totalRevenue = orders.reduce(
      (sum, order) => sum + Number(order.totalAmount),
      0
    );

    const totalItems = orders.reduce(
      (sum, order) =>
        sum +
        order.items.reduce(
          (itemSum, item) => itemSum + item.quantity,
          0
        ),
      0
    );

    return [
      {
        label: "Wholesale Customers",
        value: uniqueCustomers.size,
        icon: Users,
      },
      {
        label: "Total Orders",
        value: orders.length,
        icon: ShoppingBag,
      },
      {
        label: "Total Revenue",
        value: totalRevenue,
        icon: Wallet,
      },
      {
        label: "Pairs Ordered",
        value: totalItems,
        icon: Package,
      },
    ];
  }, [orders]);

  const columns: GridColDef[] = [
    {
      field: "orderNumber",
      headerName: "ORDER NUMBER",
      flex: 1.2,
      minWidth: 170,
    },
    {
      field: "customerName",
      headerName: "BUSINESS / CUSTOMER",
      flex: 1,
      minWidth: 160,
    },
    {
      field: "customerPhone",
      headerName: "PHONE NUMBER",
      flex: 1,
      minWidth: 150,
    },
    {
      field: "totalAmount",
      headerName: "TOTAL AMOUNT",
      flex: 0.9,
      minWidth: 130,
      renderCell: (params) => (
        <span className="font-semibold text-gray-900">
          GH₵ {Number(params.value).toLocaleString()}
        </span>
      ),
    },
    {
      field: "paymentMethod",
      headerName: "PAYMENT",
      flex: 1,
      minWidth: 150,
      renderCell: (params) => (
        <span className="text-xs font-medium text-gray-600">
          {params.value === "CASH_ON_DELIVERY"
            ? "Cash on Delivery"
            : "Online Payment"}
        </span>
      ),
    },
    {
      field: "orderStatus",
      headerName: "STATUS",
      flex: 0.8,
      minWidth: 120,
      renderCell: (params) => (
        <span
          className={`rounded-full px-3 py-1 text-[10px] font-bold ${
            params.value === "PENDING"
              ? "bg-amber-50 text-amber-700"
              : params.value === "COMPLETED"
                ? "bg-green-50 text-green-700"
                : params.value === "CANCELLED"
                  ? "bg-red-50 text-red-600"
                  : "bg-gray-100 text-gray-600"
          }`}
        >
          {String(params.value).replaceAll("_", " ")}
        </span>
      ),
    },
    {
      field: "createdAt",
      headerName: "ORDER DATE",
      flex: 0.9,
      minWidth: 130,
      renderCell: (params) => (
        <span className="text-xs text-gray-500">
          {new Date(params.value).toLocaleDateString()}
        </span>
      ),
    },
    {
      field: "action",
      headerName: "",
      width: 65,
      sortable: false,
      filterable: false,
      renderCell: () => (
        <div className="flex h-full items-center justify-center">
          <Eye size={17} className="text-amber-600" />
        </div>
      ),
    },
  ];

  const onRowClick = (params: GridRowParams) => {
    setSelectedOrder(params.row as OrderType);
  };


return (
  <div className="min-h-screen  p-4 sm:p-6 lg:p-8">
    <div className="mx-auto max-w-7xl space-y-6">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
      >
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="h-1.5 w-5 rounded-full bg-amber-500" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-slate-500">
              MachLuxe Administration
            </p>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Wholesale Customers
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage customer information and monitor wholesale orders.
          </p>
        </div>

        <div className="flex w-fit items-center gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Users size={18} />
          </div>
          <div>
            <p className="text-lg font-bold leading-tight text-slate-900">
              {stats[0].value}
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-slate-500">
              Total Customers
            </p>
          </div>
        </div>
      </motion.div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          const accents = [
            {
              border: "border-l-blue-500",
              icon: "bg-blue-50 text-blue-600",
            },
            {
              border: "border-l-emerald-500",
              icon: "bg-emerald-50 text-emerald-600",
            },
            {
              border: "border-l-orange-500",
              icon: "bg-orange-50 text-orange-600",
            },
            {
              border: "border-l-violet-500",
              icon: "bg-violet-50 text-violet-600",
            },
          ];

          const accent = accents[index % accents.length];

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07 }}
              className={`rounded-xl border-slate-200/80 border-l-2 ${accent.border} bg-white p-4 transition-colors `}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-slate-500">
                  {stat.label}
                </p>

                <div className={`rounded-lg p-2 ${accent.icon}`}>
                  <Icon size={17} />
                </div>
              </div>

              <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                {stat.value}
              </h3>
            </motion.div>
          );
        })}
      </div>

      {/* Orders Table */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
        className="overflow-hidden rounded-xl border border-slate-200/80 bg-white"
      >
        <div className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                <Users size={16} />
              </div>
              <h2 className="text-sm font-bold text-slate-900">
                Wholesale Customer Orders
              </h2>
            </div>

            <p className="mt-1.5 text-xs text-slate-500">
              All wholesale orders received by MachLuxe.
            </p>
          </div>

          <span className="flex w-fit items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {orders.length} Orders
          </span>
        </div>

        <div className="h-px bg-slate-100" />

        {error && (
          <div className="m-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            <AlertCircle size={17} />
            {error}
          </div>
        )}

        <div className="w-full">
          <DataGrid
            rows={rows}
            columns={columns}
            loading={loading}
            onRowClick={onRowClick}
            disableRowSelectionOnClick
            disableColumnMenu={false}
            rowHeight={48}
            columnHeaderHeight={43}
            pageSizeOptions={[5, 10, 25]}
            showToolbar
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 10,
                  page: 0,
                },
              },
            }}
            sx={{
              border: "none",
              fontSize: "12px",
              color: "#292524",
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#171717",
              },
              "& .MuiDataGrid-columnHeader": {
                backgroundColor: "#171717",
                color: "#F59E0B",
                fontSize: "10.5px",
                fontWeight: 700,
                letterSpacing: "0.025em",
                outline: "none !important",
              },
              "& .MuiDataGrid-columnHeaderTitle": {
                fontWeight: 700,
              },
              "& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within":
                {
                  outline: "none",
                },
              "& .MuiDataGrid-sortIcon": {
                color: "#F59E0B",
              },
              "& .MuiDataGrid-row": {
                borderBottom: "1px solid #F1F1F1",
                transition: "background-color 0.15s ease",
                cursor: "pointer",
              },
              "& .MuiDataGrid-row:hover": {
                backgroundColor: "#FFFBEB",
              },
              "& .MuiDataGrid-row.Mui-selected": {
                backgroundColor: "#FEF3C7",
              },
              "& .MuiDataGrid-cell": {
                fontSize: "12px",
                color: "#44403C",
                borderBottom: "none",
                outline: "none !important",
                whiteSpace: "nowrap",
              },
              "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within":
                {
                  outline: "none",
                },
              "& .MuiDataGrid-footerContainer": {
                minHeight: "48px",
                borderTop: "1px solid #E5E5E5",
                backgroundColor: "#fff",
              },
              "& .MuiTablePagination-root": {
                fontSize: "11px",
                color: "#78716C",
              },
              "& .MuiTablePagination-toolbar": {
                minHeight: "48px",
              },
              "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
                {
                  fontSize: "11px",
                },
              "& .MuiTablePagination-actions button": {
                color: "#78716C",
              },
              "& .MuiTablePagination-actions button:hover": {
                backgroundColor: "#FFFBEB",
                color: "#D97706",
              },
              "& .MuiDataGrid-overlay": {
                backgroundColor: "#fff",
                color: "#78716C",
                fontSize: "12px",
              },
              "& .MuiDataGrid-loadingOverlay": {
                backgroundColor: "rgba(255,255,255,0.75)",
              },
              "& .MuiDataGrid-virtualScroller": {
                scrollbarWidth: "thin",
                scrollbarColor: "#D6D3D1 transparent",
              },
              "& .MuiDataGrid-virtualScroller::-webkit-scrollbar": {
                width: "6px",
                height: "6px",
              },
              "& .MuiDataGrid-virtualScroller::-webkit-scrollbar-thumb": {
                backgroundColor: "#D6D3D1",
                borderRadius: "10px",
              },
              "& .MuiDataGrid-columnSeparator": {
                color: "#44403C",
                opacity: 0.4,
              },
              "& .MuiDataGrid-menuIconButton": {
                color: "#F59E0B",
              },
            }}
          />
        </div>
      </motion.section>
    </div>

    <RetailerDetailsModal
      selectedOrder={selectedOrder}
      setSelectedOrder={setSelectedOrder}
    />
  </div>
);

};

export default AdminWholesaleCustomers;

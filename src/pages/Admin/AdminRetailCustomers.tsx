
import { useEffect, useMemo, useState } from "react";
import { motion,  } from "framer-motion";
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
import { useOrderStore, type OrderType } from "../../components/ZustandShare/OrdersZuts";
import RetailerDetailsModal from "./RetailerDetailsModal";

// interface OrderRow extends OrderType {
//   id: string;
// }


const RetailCustomers = () => {
  const { Orders: orders, GetOrders } = useOrderStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<OrderType | null>(null);

  // FETCH RETAIL ORDERS
  useEffect(() => {
    const FetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        await GetOrders("RETAIL");
      } catch (error: any) {
        console.error("Error fetching retail orders:", error);

        setError(
          error.response?.data?.message ||
            "Unable to fetch retail orders. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    FetchOrders();
  }, [GetOrders]);

  // DATAGRID ROWS
  const rows = useMemo(
    () =>
      orders.map((order) => ({
        ...order,
        id: order.id,
      })),
    [orders]
  );

  // STATISTICS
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
        label: "Total Customers",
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
        label: "Items Ordered",
        value: totalItems,
        icon: Package,
      },
    ];
  }, [orders]);

  // DATAGRID COLUMNS
  const columns: GridColDef[] = [
    {
      field: "orderNumber",
      headerName: "ORDER NUMBER",
      flex: 1.2,
      minWidth: 170,
    },
    {
      field: "customerName",
      headerName: "CUSTOMER",
      flex: 1,
      minWidth: 150,
    },
        {
      field: "type",
      headerName: "type",
      flex: 1,
      minWidth: 150,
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
          {params.value}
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
      minWidth: 120,
      renderCell: (params) => (
        <span className="text-xs text-gray-500">
          {params.value}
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

  // ROW CLICK
  const onRowClick = (params: GridRowParams) => {
    setSelectedOrder(params.row as OrderType);
  };

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
        >
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-amber-600">
              MachLuxe Administration
            </p>

            <h1 className="text-2xl font-bold text-black sm:text-3xl">
              Retail Customers
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              View customer information and manage retail orders.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-lg border border-gray-200 px-4 py-2.5">
            <Users size={17} className="text-amber-600" />
            <span className="text-sm font-semibold text-gray-800">
              {stats[0].value} Customers
            </span>
          </div>
        </motion.div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
         
         
         
         
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="rounded-xl border border-gray-200 bg-white p-5 transition hover:border-amber-400"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-500">
                    {stat.label}
                  </p>

                  <div className="rounded-lg bg-amber-50 p-2.5 text-amber-600">
                    <Icon size={20} />
                  </div>
                </div>

                <h3 className="mt-4 text-2xl font-bold text-black">
                  {stat.value}
                </h3>
              </motion.div>
            );
          })}
        </div>

        {/* ORDERS TABLE */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="overflow-hidden rounded-xl border border-gray-200 bg-white"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-gray-200 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-gray-900">
                Customer Orders
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                All retail orders received by MachLuxe.
              </p>
            </div>

            <span className="w-fit rounded-md bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700">
              {orders.length} Orders
            </span>
          </div>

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
                  borderBottom: "1px solid #292524",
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

      {/* ORDER DETAILS MODAL */}
 <RetailerDetailsModal
  selectedOrder={selectedOrder}
  setSelectedOrder={setSelectedOrder}
/>
    </div>
  );
};

export default RetailCustomers;

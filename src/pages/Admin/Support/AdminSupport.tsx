
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  DataGrid,
  type GridColDef,
  type GridRowParams,
} from "@mui/x-data-grid";
import {
  Ticket,
  TicketCheck,
  Clock,
  MessageSquare,
  Eye,
  AlertCircle,
} from "lucide-react";
import type { TicketType } from "../../../GlobalTypes";
import { useTicketStore } from "../../../components/ZustandShare/TicketZuts";
import TicketDetailsPanel from "./TicketDetails";

const AdminSupport = () => {
  const {
    Tickets: tickets,
    GetTickets,
  } = useTicketStore();

  const [openPanel, setIsOpenPanel] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const selectedTicket =
    tickets.find((ticket) => ticket.id === selectedTicketId) ?? null;

  // Fetch tickets
  useEffect(() => {
    const FetchTickets = async () => {
      try {
        setLoading(true);
        setError("");

        await GetTickets();
      } catch (error: any) {
        console.error("Error fetching tickets:", error);

        setError(
          error.response?.data?.message ||
            "Unable to fetch tickets. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    FetchTickets();
  }, [GetTickets]);

  // Table rows
  const rows = useMemo(
    () =>
      tickets.map((ticket) => ({
        ...ticket,
        id: ticket.id,
      })),
    [tickets]
  );

  // Statistics
  const stats = useMemo(() => {
    const openTickets = tickets.filter(
      (ticket) => ticket.status === "OPEN"
    ).length;

    const inProgressTickets = tickets.filter(
      (ticket) => ticket.status === "IN_PROGRESS"
    ).length;

    const resolvedTickets = tickets.filter(
      (ticket) => ticket.status === "RESOLVED"
    ).length;

    return [
      {
        label: "Total Tickets",
        value: tickets.length,
        icon: Ticket,
      },
      {
        label: "Open Tickets",
        value: openTickets,
        icon: Clock,
      },
      {
        label: "In Progress",
        value: inProgressTickets,
        icon: MessageSquare,
      },
      {
        label: "Resolved Tickets",
        value: resolvedTickets,
        icon: TicketCheck,
      },
    ];
  }, [tickets]);

  // Table columns
  const columns: GridColDef[] = [
    {
      field: "fullName",
      headerName: "CUSTOMER NAME",
      flex: 1,
      minWidth: 160,
    },
    {
      field: "email",
      headerName: "EMAIL ADDRESS",
      flex: 1.2,
      minWidth: 190,
    },
    {
      field: "subject",
      headerName: "SUBJECT",
      flex: 1.2,
      minWidth: 180,
    },
    {
      field: "status",
      headerName: "STATUS",
      flex: 0.9,
      minWidth: 130,
      renderCell: (params) => (
        <span
          className={`rounded-full px-3 py-1 text-[10px] font-bold ${
            params.value === "OPEN"
              ? "bg-amber-50 text-amber-700"
              : params.value === "IN_PROGRESS"
                ? "bg-blue-50 text-blue-700"
                : params.value === "RESOLVED"
                  ? "bg-green-50 text-green-700"
                  : params.value === "CLOSED"
                    ? "bg-gray-100 text-gray-600"
                    : "bg-red-50 text-red-600"
          }`}
        >
          {String(params.value).replaceAll("_", " ")}
        </span>
      ),
    },
    {
      field: "createdAt",
      headerName: "DATE SUBMITTED",
      flex: 0.9,
      minWidth: 140,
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

  // Open ticket panel
  const onRowClick = (params: GridRowParams) => {
    setSelectedTicketId(String(params.id));
    setIsOpenPanel(true);
  };

  // Close panel
  const ClosePanel = () => {
    setIsOpenPanel(false);
    setSelectedTicketId(null);
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Header */}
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
              Customer Tickets
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              View and manage customer enquiries and support requests.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-lg border border-gray-200 px-4 py-2.5">
            <Ticket size={17} className="text-amber-600" />
            <span className="text-sm font-semibold text-gray-800">
              {tickets.length} Tickets
            </span>
          </div>
        </motion.div>

        {/* Statistics */}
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

        {/* Tickets Table */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="overflow-hidden rounded-xl border border-gray-200 bg-white"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-gray-200 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-gray-900">
                All Customer Tickets
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Customer enquiries and support requests received by MachLuxe.
              </p>
            </div>

            <span className="w-fit rounded-md bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700">
              {tickets.length} Tickets
            </span>
          </div>

          {error && (
            <div className="m-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
              <AlertCircle size={17} />
              {error}
            </div>
          )}

          <DataGrid
            rows={rows}
            columns={columns}
            loading={loading}
            onRowClick={onRowClick}
            disableRowSelectionOnClick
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
              },

              "& .MuiDataGrid-columnHeaderTitle": {
                fontWeight: 700,
              },

              "& .MuiDataGrid-sortIcon": {
                color: "#F59E0B",
              },

              "& .MuiDataGrid-row": {
                borderBottom: "1px solid #F1F1F1",
                cursor: "pointer",
              },

              "& .MuiDataGrid-row:hover": {
                backgroundColor: "#FFFBEB",
              },

              "& .MuiDataGrid-cell": {
                fontSize: "12px",
                color: "#44403C",
                borderBottom: "none",
                whiteSpace: "nowrap",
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

              "& .MuiDataGrid-overlay": {
                backgroundColor: "#fff",
                color: "#78716C",
                fontSize: "12px",
              },
            }}
          />
        </motion.section>
      </div>

      {/* Ticket Details Right Panel */}


      <TicketDetailsPanel
        open={openPanel}
        onClose={ClosePanel}
        selectedTicket={selectedTicket}
      />
    </div>
  );
};

export default AdminSupport;

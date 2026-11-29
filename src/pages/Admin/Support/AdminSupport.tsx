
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
            Customer Tickets
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage customer enquiries and support requests.
          </p>
        </div>

        <div className="flex w-fit items-center gap-3 rounded-xl   bg-white px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
            <Ticket size={18} />
          </div>
          <div>
            <p className="text-lg font-bold leading-tight text-slate-900">
              {tickets.length}
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-slate-500">
              Total Tickets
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
              className={`rounded-xl  border-l-4 ${accent.border} bg-white p-4 transition-colors hover:border-slate-300`}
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

      {/* Tickets Table */}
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
                <Ticket size={16} />
              </div>
              <h2 className="text-sm font-bold text-slate-900">
                All Customer Tickets
              </h2>
            </div>

            <p className="mt-1.5 text-xs text-slate-500">
              Customer enquiries and support requests received by MachLuxe.
            </p>
          </div>

          <span className="flex w-fit items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
            {tickets.length} Tickets
          </span>
        </div>

        <div className="h-px bg-slate-100" />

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

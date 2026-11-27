
import { useState } from "react";
import {
  User,
  Mail,
  Calendar,
  RefreshCw,
  MessageSquare,
  Ticket,
} from "lucide-react";
import { useTicketStore } from "../../../components/ZustandShare/TicketZuts";
import RightPanel from "../../../components/Panel/RightPanel";
import type { TicketType } from "../../../GlobalTypes";

type TicketDetailsPanelProps = {
  open: boolean;
  onClose: () => void;
  selectedTicket: TicketType | null;
};

const TicketDetailsPanel = ({
  open,
  onClose,
  selectedTicket,
}: TicketDetailsPanelProps) => {
  const { UpdateTicket } = useTicketStore();
  const [updating, setUpdating] = useState(false);

  const HandleStatusUpdate = async (
    status: TicketType["status"]
  ) => {
    if (!selectedTicket || updating || selectedTicket.status === status) return;

    try {
      setUpdating(true);
      await UpdateTicket(selectedTicket.id, { status });
    } catch (error) {
      console.error("Unable to update ticket status:", error);
    } finally {
      setUpdating(false);
    }
  };

  const statuses = [
    { value: "OPEN", label: "Open" },
    { value: "IN_PROGRESS", label: "In Progress" },
    { value: "RESOLVED", label: "Resolved" },
    { value: "CLOSED", label: "Closed" },
  ] satisfies {
    value: TicketType["status"];
    label: string;
  }[];

  return (
    <RightPanel open={open} onClose={onClose}>
      {selectedTicket && (
        <div className="flex h-full flex-col bg-white">

          {/* Simple Black Header */}
          <div className="flex items-center justify-between bg-black px-5 py-4 text-white">
            <div className="flex items-center gap-2.5">
              <Ticket size={19} className="text-amber-500" />
              <h2 className="text-base font-bold">Ticket Details</h2>
            </div>

            <span className="text-xs font-medium text-amber-500">
              #{selectedTicket.id.slice(-6).toUpperCase()}
            </span>
          </div>

          {/* Details */}
          <div className="flex-1 space-y-5 overflow-y-auto p-5">

            {/* Customer */}
            <section>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-black">
                Customer Information
              </h3>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <User size={16} className="text-amber-600" />
                  <div>
                    <p className="text-[11px] text-gray-400">Full Name</p>
                    <p className="text-sm font-semibold text-gray-800">
                      {selectedTicket.fullName ||
                        selectedTicket.customerName ||
                        "Guest Customer"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-amber-600" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-gray-400">Email Address</p>
                    <p className="break-all text-sm font-medium text-gray-700">
                      {selectedTicket.email ||
                        selectedTicket.customerEmail ||
                        "Not provided"}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* Enquiry */}
            <section>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-black">
                Enquiry Details
              </h3>

              <div className="mb-3">
                <p className="text-[11px] text-gray-400">Subject / Type</p>
                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {selectedTicket.subject ||
                    selectedTicket.type?.replace(/_/g, " ") ||
                    "General Enquiry"}
                </p>
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2">
                  <MessageSquare size={14} className="text-amber-600" />
                  <p className="text-xs font-semibold text-black">
                    Customer Message
                  </p>
                </div>

                <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                  <p className="whitespace-pre-wrap text-sm leading-6 text-gray-700">
                    {selectedTicket.message ||
                      selectedTicket.description ||
                      selectedTicket.title ||
                      "No message provided."}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 text-gray-400">
                <Calendar size={14} />
                <p className="text-xs">
                  {selectedTicket.createdAt
                    ? new Date(selectedTicket.createdAt).toLocaleString()
                    : "Date unavailable"}
                </p>
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* Status */}
            <section>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-black">
                Update Ticket Status
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
                {statuses.map((status) => {
                  const isActive = selectedTicket.status === status.value;

                  return (
                    <button
                      key={status.value}
                      type="button"
                      disabled={updating || isActive}
                      onClick={() => HandleStatusUpdate(status.value)}
                      className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${
                        isActive
                          ? "border-black bg-black text-amber-500"
                          : "border-gray-200 bg-white text-gray-600 hover:border-amber-500 hover:text-black"
                      } disabled:cursor-not-allowed`}
                    >
                      {status.label}
                      {isActive && " ✓"}
                    </button>
                  );
                })}
              </div>

              {updating && (
                <p className="mt-3 flex items-center gap-2 text-xs text-amber-600">
                  <RefreshCw size={13} className="animate-spin" />
                  Updating status...
                </p>
              )}
            </section>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-100 p-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-amber-500 transition hover:bg-gray-800"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </RightPanel>
  );
};

export default TicketDetailsPanel;

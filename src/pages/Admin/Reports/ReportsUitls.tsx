import {
  LinearProgress,
} from "@mui/material";
import type { LucideIcon } from "lucide-react";

export const formatMoney = (value: number | string | null | undefined) =>
  `GH₵ ${Number(value || 0).toLocaleString("en-GH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const getPercentage = (value: number, total: number) =>
  total > 0 ? Math.min((value / total) * 100, 100) : 0;

export const isPaidStatus = (status: string) =>
  ["PAID", "SUCCESS", "SUCCESSFUL", "COMPLETED"].includes(
    status.toUpperCase()
  );

export const statusColor = (status: string) => {
  switch (status.toUpperCase()) {
    case "DELIVERED":
    case "PAID":
    case "SUCCESS":
    case "SUCCESSFUL":
      return "bg-green-50 text-green-700";

    case "CANCELLED":
    case "FAILED":
      return "bg-red-50 text-red-600";

    case "PENDING":
      return "bg-amber-50 text-amber-700";

    default:
      return "bg-neutral-100 text-neutral-600";
  }
};

export const SectionHeader = ({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) => (
  <div className="flex items-center gap-3 border-b border-neutral-100 px-5 py-4">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-900 text-[#FD7E02]">
      <Icon size={17} strokeWidth={2} />
    </div>

    <div className="min-w-0">
      <h3 className="text-[13px] font-bold text-neutral-900">{title}</h3>
      <p className="mt-0.5 text-[11px] text-neutral-400">{description}</p>
    </div>
  </div>
);

export const ProgressLine = ({
  value,
  color = "#251709",
}: {
  value: number;
  color?: string;
}) => (
  <LinearProgress
    variant="determinate"
    value={value}
    sx={{
      height: 7,
      borderRadius: 10,
      backgroundColor: "#F1F1F1",
      "& .MuiLinearProgress-bar": {
        borderRadius: 10,
        backgroundColor: color,
      },
    }}
  />
);



